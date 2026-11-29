/* Milestone 4 verification: 3D Hats on Shelly & Kiko HatAnchors,
   grounded Coral Cove keepsakes with tile clearance, WorldState persistence,
   legacy ID mapping, and Wardrobe Studio modal.
   Run from game/: node tools/check/milestone4_test.js */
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
      if (sel === '.cc-studio-card') return el._card || (el._card = makeMockEl('div'));
      return null;
    },
    querySelectorAll() { return []; },
    closest() { return null; }
  };
  return el;
}

const doc = {
  body: makeMockEl('body'),
  head: makeMockEl('head'),
  createElement(tag) { return makeMockEl(tag); },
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
    summary: () => ({ mastered: 6, total: 20, due: 2 }),
    lookup: () => null
  },
  S: { muted: true, myWords: [] },
  R3: { q: 2 },
  reefBoard: () => ({ shells: 50, pearls: 0 }),
  reefBoardSave() {},
  reef3dSurfaceY: () => 0,
  console,
  setTimeout,
  clearTimeout
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
vm.createContext(sandbox);

['src/js/world-state.js', 'src/js/reef3d/world-signs.js', 'src/js/reef3d/cove-customizer.js'].forEach((rel) => {
  vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), sandbox, { filename: rel });
});

const CC = sandbox.CoveCustomizer;
const WS = sandbox.WorldState;

assert(CC && Array.isArray(CC.HATS) && CC.HATS.length === 6, 'Expected 6 hats');
assert(Array.isArray(CC.DECOR_ITEMS) && CC.DECOR_ITEMS.length === 6, 'Expected 6 decor items');
assert.strictEqual(CC.normalizeHatId('captainCap'), 'captain_cap', 'Legacy hat alias should map cleanly');
assert.strictEqual(CC.normalizeHatId('nacreShell'), 'pearl_crown', 'Legacy nacreShell should map cleanly');

WS.resetForProfile('wendy-m4');
const shellyHatSlot = new THREE.Group();
shellyHatSlot.userData = { size: 0.34 };
const kikoHatSlot = new THREE.Group();
kikoHatSlot.userData = { size: 0.30 };

const spaces = [
  { x: -6.0, y: 0, z: -4.2 }, // deliberately close to first shore anchor to test clearance push!
  { x: 0, y: 0, z: 0 },
  { x: 3.0, y: 0, z: 1.5 }
];

const mockView = {
  scene: new THREE.Scene(),
  wrap: doc.body,
  region: null,
  spaces,
  guide: { userData: { parts: { hat: shellyHatSlot } } },
  crab: { userData: { parts: { hat: kikoHatSlot } } }
};

// 1. Test all 6 hats mount cleanly onto both Shelly and Kiko
CC.HATS.forEach((h) => {
  WS.equipCosmetic('shellyHat', h.id);
  WS.equipCosmetic('kikoHat', h.id);
  CC.applyHats(mockView);
  assert.strictEqual(shellyHatSlot.children.length, 1, `Shelly hat ${h.id} should mount`);
  assert.strictEqual(kikoHatSlot.children.length, 1, `Kiko hat ${h.id} should mount`);
});

// 2. Test all 6 decor keepsakes ground cleanly with >= 2.2u tile clearance
CC.DECOR_ITEMS.forEach((d, idx) => {
  const anchor = CC.resolveClearAnchor(idx, spaces);
  for (const sp of spaces) {
    const dist = Math.hypot(anchor.x - sp.x, anchor.z - sp.z);
    assert(dist >= 2.19, `Decor anchor ${idx} too close to tile (${dist.toFixed(2)}u)`);
  }
  WS.placeDecor({ id: d.id, x: anchor.x, z: anchor.z, rot: anchor.rot });
});
CC.syncDecor(mockView);
assert(mockView._ccDecorGroup && mockView._ccDecorGroup.children.length === 6, 'All 6 decor items should be placed');
mockView._ccDecorGroup.children.forEach((child, idx) => {
  const box = new THREE.Box3().setFromObject(child);
  assert(box.min.y >= -0.05, `Decor ${idx} should rest solidly at y >= 0 (got ${box.min.y})`);
});

// 3. Test openStudio renders 6 items with WorldWords tap chips and disposes cleanly
const studio = CC.openStudio(mockView, 'shelly');
assert(studio, 'openStudio should return modal');
assert(studio.querySelector('.cc-studio-card').innerHTML.includes('ww-tok'), 'Studio should render WorldWords tap chips');
CC.dispose(mockView);
assert.strictEqual(mockView._ccDecorGroup, null, 'dispose should clear decor group');

console.log('milestone4_test: PASS (6 hats on Shelly+Kiko, 6 grounded keepsakes with tile clearance, Studio UI)');
