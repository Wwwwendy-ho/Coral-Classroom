// Run from game/: node tools/check/contracts_audit_test.js
'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const GAME_DIR = path.resolve(__dirname, '../..');
const SRC_JS_DIR = path.join(GAME_DIR, 'src/js');

function walkJs(dir) {
  const out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) out.push(...walkJs(p));
    else if (ent.isFile() && ent.name.endsWith('.js')) out.push(p);
  }
  return out;
}

const jsFiles = walkJs(SRC_JS_DIR);

// 1. Icon Registry Contract: static ccIcon('name') calls must exist in CC_ICONS
const dataSrc = fs.readFileSync(path.join(SRC_JS_DIR, 'data.js'), 'utf8');
const ccStart = dataSrc.indexOf('var CC_ICONS = {');
assert(ccStart >= 0, 'CC_ICONS block exists in data.js');
const ccEnd = dataSrc.indexOf('};', ccStart);
const ccBlock = dataSrc.slice(ccStart, ccEnd + 2);
const iconCtx = {};
vm.runInNewContext(ccBlock, iconCtx);
const iconKeys = new Set(Object.keys(iconCtx.CC_ICONS || {}));
assert(iconKeys.size >= 40, 'CC_ICONS parsed successfully');

const iconErrors = [];
for (const file of jsFiles) {
  const src = fs.readFileSync(file, 'utf8');
  const re = /\bccIcon\(\s*['"]([a-zA-Z0-9_-]+)['"]/g;
  let m;
  while ((m = re.exec(src))) {
    if (!iconKeys.has(m[1])) {
      iconErrors.push(`${path.relative(GAME_DIR, file)}: unknown ccIcon('${m[1]}')`);
    }
  }
}
assert.deepEqual(iconErrors, [], 'All static ccIcon() calls must exist in CC_ICONS:\n' + iconErrors.join('\n'));

// 2. WorldState Schema Contract: WorldState.get().<prop> must exist in createDefaultState()
const wsSrc = fs.readFileSync(path.join(SRC_JS_DIR, 'world-state.js'), 'utf8');
const wsCtx = { window: {} };
vm.runInNewContext(wsSrc, wsCtx);
const defaultState = wsCtx.window.WorldState.get();
const wsKeys = new Set(Object.keys(defaultState));

const wsErrors = [];
for (const file of jsFiles) {
  const src = fs.readFileSync(file, 'utf8');
  const re = /\bWorldState\.get\(\)\.([a-zA-Z0-9_]+)/g;
  let m;
  while ((m = re.exec(src))) {
    if (!wsKeys.has(m[1])) {
      wsErrors.push(`${path.relative(GAME_DIR, file)}: unknown WorldState.get().${m[1]}`);
    }
  }
}
assert.deepEqual(wsErrors, [], 'All WorldState.get().<prop> accesses must exist in createDefaultState():\n' + wsErrors.join('\n'));

// 3. Build & Service Worker Asset Contract
const pageHtml = fs.readFileSync(path.join(GAME_DIR, 'src/page.html'), 'utf8');
const incRe = /^<!-- include: (\S+) -->$/gm;
let incMatch;
let incCount = 0;
while ((incMatch = incRe.exec(pageHtml))) {
  incCount++;
  const incPath = path.join(GAME_DIR, 'src', incMatch[1]);
  assert(fs.existsSync(incPath), `page.html include missing: src/${incMatch[1]}`);
}
assert(incCount >= 20, 'page.html includes verified');

const swSrc = fs.readFileSync(path.join(GAME_DIR, 'sw.js'), 'utf8');
const swSandbox = { self: { addEventListener() {} } };
vm.runInNewContext(swSrc, swSandbox);
const swLists = [...(swSandbox.CORE_FILES || []), ...(swSandbox.OFFLINE_PACK_FILES || [])];
assert(swLists.length >= 20, 'sw.js file lists parsed');
for (const entry of swLists) {
  if (entry === './') continue;
  const rel = entry.split('?')[0];
  assert(fs.existsSync(path.join(GAME_DIR, rel)), `sw.js asset missing on disk: ${rel}`);
}

// 4. Blender Hero Prop GLB Contract (M=1 P=1 MAT=1, < 250 KB, grounded minY == 0)
const propsDir = path.join(GAME_DIR, 'assets/models/props');
assert(fs.existsSync(propsDir), 'assets/models/props directory exists');
const glbs = fs.readdirSync(propsDir).filter(f => f.endsWith('.glb'));
assert.equal(glbs.length, 15, `Expected 15 hero prop GLBs, found ${glbs.length}`);

for (const f of glbs) {
  const full = path.join(propsDir, f);
  const buf = fs.readFileSync(full);
  assert(buf.length < 250 * 1024, `${f} exceeds 250 KB (${(buf.length / 1024).toFixed(1)} KB)`);
  assert.equal(buf.readUInt32LE(0), 0x46546c67, `${f}: invalid glTF magic`);
  assert.equal(buf.readUInt32LE(4), 2, `${f}: expected glTF v2`);
  const jsonLen = buf.readUInt32LE(12);
  assert.equal(buf.readUInt32LE(16), 0x4e4f534a, `${f}: expected JSON chunk`);
  const gltf = JSON.parse(buf.slice(20, 20 + jsonLen).toString('utf8'));
  assert.equal((gltf.meshes || []).length, 1, `${f}: M must be 1`);
  assert.equal((gltf.meshes[0].primitives || []).length, 1, `${f}: P must be 1`);
  assert.equal((gltf.materials || []).length, 1, `${f}: MAT must be 1`);
  const posIdx = gltf.meshes[0].primitives[0].attributes.POSITION;
  const posAcc = gltf.accessors[posIdx];
  assert(posAcc && Array.isArray(posAcc.min), `${f}: POSITION accessor min missing`);
  assert(Math.abs(posAcc.min[1]) <= 0.02, `${f}: minY=${posAcc.min[1]} is not grounded at 0`);
}

// 5. Loader Syntax & Export Contract
const loaderSrc = fs.readFileSync(path.join(SRC_JS_DIR, 'reef3d/hero-props-loader.js'), 'utf8');
const loaderCtx = { window: {} };
vm.runInNewContext(loaderSrc, loaderCtx);
const loader = loaderCtx.window.HeroPropsLoader;
assert(loader && loader.REGISTRY, 'HeroPropsLoader.REGISTRY exported');
const regKeys = Object.keys(loader.REGISTRY);
assert.equal(regKeys.length, 15, 'HeroPropsLoader registers all 15 props');
for (const k of regKeys) {
  const rel = loader.resolveUrl(k);
  assert(rel && fs.existsSync(path.join(GAME_DIR, rel)), `HeroPropsLoader missing file for ${k}: ${rel}`);
}

console.log(
  `PASS: contracts_audit_test.js — ${iconKeys.size} icons, ${wsKeys.size} WorldState keys, ` +
  `${incCount} includes, ${swLists.length} sw.js assets, ${glbs.length} Blender GLBs (M=1 P=1 MAT=1, <250KB, minY=0).`
);
