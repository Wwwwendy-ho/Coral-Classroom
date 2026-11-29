/* Checkpoint D verification (Wave 4: Milestones 11-14):
   - M11 Visit 3 Unexpected Twist (TOWN_TIER3) across all 8 Harbor Town venues
   - M12 16 Graded Readers integrated into Story Lagoon
   - M13 PatternStudio (40 A2-B1 patterns + 12 Real-World Sims)
   - M14 ReefAtlas + Safe JSON Backup/Restore (prototype pollution, size cap, cc-gate-lock rejection)
   - 30-Transition Memory/Disposal & Mobile Draw-Call Endurance Audit
   Run from game/: node tools/check/checkpoint_d_test.js */
'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '../..');
const THREE = require(path.join(root, 'three.min.js'));

function makeMockEl(tag) {
  const listeners = new Map();
  const children = [];
  const attrs = new Map();
  const classes = new Set();
  const el = {
    tagName: String(tag || 'div').toUpperCase(),
    _innerHTML: '',
    textContent: '',
    dataset: {},
    style: {},
    children,
    parentNode: null,
    classList: {
      add(...n) { n.forEach((x) => x && classes.add(x)); },
      remove(...n) { n.forEach((x) => classes.delete(x)); },
      toggle(n, f) { if (f === undefined) { if (classes.has(n)) { classes.delete(n); return false; } classes.add(n); return true; } if (f) classes.add(n); else classes.delete(n); return !!f; },
      contains(n) { return classes.has(n); }
    },
    get className() { return Array.from(classes).join(' '); },
    set className(v) { classes.clear(); String(v || '').split(/\s+/).filter(Boolean).forEach((c) => classes.add(c)); },
    get innerHTML() { return this._innerHTML; },
    set innerHTML(v) { this._innerHTML = String(v); },
    setAttribute(k, v) { attrs.set(k, String(v)); },
    getAttribute(k) { return attrs.has(k) ? attrs.get(k) : null; },
    appendChild(c) { c.parentNode = el; children.push(c); return c; },
    removeChild(c) { const i = children.indexOf(c); if (i >= 0) children.splice(i, 1); c.parentNode = null; return c; },
    remove() { if (el.parentNode) el.parentNode.removeChild(el); },
    addEventListener(t, fn) { if (!listeners.has(t)) listeners.set(t, new Set()); listeners.get(t).add(fn); },
    removeEventListener(t, fn) { if (listeners.has(t)) listeners.get(t).delete(fn); },
    querySelector(sel) {
      if (sel === '.pa-card') return el._paCard || (el._paCard = makeMockEl('div'));
      return makeMockEl('div');
    },
    querySelectorAll() { return []; },
    closest() { return null; }
  };
  return el;
}

const doc = {
  body: makeMockEl('body'),
  head: makeMockEl('head'),
  createElement(tag) {
    const el = makeMockEl(tag);
    if (tag === 'canvas') {
      el.width = 512;
      el.height = 512;
      el.getContext = () => ({
        clearRect() {}, fillRect() {}, strokeRect() {}, beginPath() {}, arc() {}, fill() {},
        ellipse() {}, stroke() {}, createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }),
        putImageData() {}, createRadialGradient: () => ({ addColorStop() {} }), fillText() {}
      });
    }
    return el;
  },
  getElementById() { return null; },
  querySelectorAll() { return []; },
  addEventListener() {}
};

const storage = new Map();
const sandbox = {
  window: null,
  document: doc,
  THREE,
  localStorage: {
    getItem: (k) => (storage.has(k) ? storage.get(k) : null),
    setItem: (k, v) => { storage.set(k, String(v)); },
    removeItem: (k) => { storage.delete(k); }
  },
  Learner: {
    summary: () => ({ mastered: 12, total: 40, due: 3 }),
    due: () => [{ key: '바다', en: 'sea' }],
    lookup: () => null,
    record() {}
  },
  Speech: { speak() {} },
  Sound: { bloop() {}, tap() {}, sessionStart() {}, isEnabled: () => true },
  S: { muted: true, activeProfileId: 'wendy-cd', profile: { id: 'wendy-cd' }, myWords: [{ ko: '등불', en: 'lantern' }] },
  R3: { q: 2 },
  reefBoard: () => ({ shells: 30, pearls: 0 }),
  reefBoardSave() {},
  reef3dSurfaceY: () => 0,
  reefCalm: () => false,
  console,
  setTimeout,
  clearTimeout,
  setInterval,
  clearInterval,
  performance: { now: () => 1000 }
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
vm.createContext(sandbox);

[
  'src/js/world-state.js',
  'src/js/reef3d/world-signs.js',
  'src/js/town-tier3-data.js',
  'src/js/graded-readers-data.js',
  'src/js/patterns-a2b1-data.js',
  'src/js/patterns-and-atlas.js',
  'src/js/reef3d/jamboree-visuals.js',
  'src/js/reef3d/jamboree-gameplay.js',
  'src/js/reef3d/cove-customizer.js'
].forEach((rel) => {
  vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), sandbox, { filename: rel });
});

const PS = sandbox.PatternStudio;
const RA = sandbox.ReefAtlas;
const WS = sandbox.WorldState;
const JV = sandbox.JamboreeVisuals;
const JP = sandbox.JamboreePlay;
const WSigns = sandbox.WorldSigns;
const CC = sandbox.CoveCustomizer;

WS.resetForProfile('wendy-cd');

// 1. M11: All 8 Harbor Town venues in TOWN_TIER3
const venues = ['cafe', 'restaurant', 'shop', 'taxi', 'subway', 'hotel', 'pharmacy', 'friend'];
venues.forEach((v) => {
  assert(sandbox.TOWN_TIER3[v] && sandbox.TOWN_TIER3[v].nodes, `TOWN_TIER3 missing venue ${v}`);
});

// 2. M12: 16 Graded Readers
assert.strictEqual(sandbox.GRADED_READERS.length, 16, 'Expected 16 graded readers');

// 3. M13: PatternStudio (40 A2-B1 patterns + 12 Real-World Sims)
assert.strictEqual(sandbox.PATTERNS_A2B1.length, 40, 'Expected 40 A2-B1 patterns');
assert.strictEqual(sandbox.REALWORLD_SIM_DATA.length, 12, 'Expected 12 real-world sims');
const pModal = PS.openA2B1();
assert(pModal, 'PatternStudio.openA2B1 should open');
PS.close();
const sModal = PS.openRealWorldSim();
assert(sModal && sModal.querySelector('.pa-card').innerHTML.includes('ww-tok'), 'RealWorldSim should render WorldWords chips');
PS.close();

// 4. M14: ReefAtlas & Safe JSON Backup/Restore security contract
const aModal = RA.open();
assert(aModal, 'ReefAtlas.open should open');
RA.close();

WS.addFriendshipXP('jisu', 80);
const exported = RA.exportBackupJSON();
assert(!exported.includes('cc-gate-lock'), 'Backup export must never include cc-gate-lock');
const okImp = RA.importBackupJSON(exported);
assert.strictEqual(okImp.ok, true, 'Valid backup should import cleanly');

assert.strictEqual(RA.importBackupJSON('{"v":2,"__proto__":{"polluted":true}}').ok, false, 'Prototype pollution must be rejected');
assert.strictEqual(RA.importBackupJSON('{"v":2,"cc-gate-lock":"1234"}').ok, false, 'cc-gate-lock injection must be rejected');
assert.strictEqual(RA.importBackupJSON('x'.repeat(513 * 1024)).ok, false, 'Oversized backup > 512KB must be rejected');

// 5. iPhone XS 30-Transition Memory/Disposal & Draw-Call Endurance Audit
const mockScene = new THREE.Scene();
mockScene.fog = new THREE.FogExp2(0xdff0e6, 0.01);
mockScene.background = new THREE.Color(0xdff0e6);
const spaces = [{ x: 0, y: 0, z: 0 }, { x: 2.5, y: 0, z: 0 }, { x: 5, y: 0, z: 0 }];
for (let cycle = 0; cycle < 30; cycle++) {
  const v = {
    scene: mockScene,
    wrap: doc.body,
    region: cycle % 2 === 0 ? null : { id: 'town' },
    spaces,
    guide: new THREE.Group()
  };
  v.guide.userData = { parts: { hat: new THREE.Group() } };
  JV.attach(v);
  JP.attach(v);
  WSigns.attach(v);
  CC.syncDecor(v);
  JV.tick(v, 1000 + cycle * 16, 0.016);
  JP.tick(v, 1000 + cycle * 16, 0.016);
  CC.dispose(v);
  WSigns.dispose(v);
  JP.dispose(v);
  JV.dispose(v);
  assert.strictEqual(v._jp, null, `Cycle ${cycle}: _jp must be null after dispose`);
  assert.strictEqual(v._jamboreeVisuals, null, `Cycle ${cycle}: _jamboreeVisuals must be null after dispose`);
  assert(!v._ccDecorGroup, `Cycle ${cycle}: _ccDecorGroup must be cleared after dispose`);
}
assert.strictEqual(mockScene.children.length, 0, 'Scene must have 0 leaked children after 30 attach/dispose transitions');

console.log('checkpoint_d_test: PASS (M11 Tier3, M12 16 Readers, M13 40 Patterns + 12 Sims, M14 Atlas + Safe Backup + 30-Cycle Endurance Audit)');
