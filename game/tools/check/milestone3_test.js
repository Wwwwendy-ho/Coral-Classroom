/* Milestone 3 verification: Cross-island Korean errands, 3-heart stories,
   WorldWords integration, and 3D parcel + heart burst lifecycle.
   Run from game/: node tools/check/milestone3_test.js */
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
      if (sel === '.rf-card') return el._card || (el._card = makeMockEl('div'));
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

const recorded = [];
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
    record(ko, ch, grade, meta) { recorded.push({ ko, ch, grade, meta }); },
    lookup() { return null; }
  },
  Speech: { speak() {} },
  Sound: { bloop() {}, tap() {}, sessionStart() {}, isEnabled: () => true },
  S: { muted: true, myWords: [] },
  R3: { q: 2 },
  reefBoard: () => ({ shells: 20, pearls: 0 }),
  reefBoardSave() {},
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

['src/js/world-state.js', 'src/js/reef3d/world-signs.js', 'src/js/errands-and-hearts.js', 'src/js/reef3d/jamboree-gameplay.js'].forEach((rel) => {
  vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), sandbox, { filename: rel });
});

const RF = sandbox.ReefFriends;
const WS = sandbox.WorldState;
const JP = sandbox.JamboreePlay;

assert(RF && Array.isArray(RF.ERRANDS) && RF.ERRANDS.length === 10, 'Expected 10 errands');
assert(Array.isArray(RF.HEART_STORIES) && RF.HEART_STORIES.length === 6, 'Expected 6 heart stories');
assert(Array.isArray(RF.RESIDENTS) && RF.RESIDENTS.length === 12, 'Expected 12 residents');

const validResidents = new Set(Array.from(WS.RESIDENT_IDS));

// 1. Verify every errand's 1:1 glosses, 3 minimal-pair choices, valid residents, and chunks
RF.ERRANDS.forEach((er) => {
  assert(validResidents.has(er.fromId), `Invalid fromId ${er.fromId} in ${er.id}`);
  assert(validResidents.has(er.toId), `Invalid toId ${er.toId} in ${er.id}`);
  assert.strictEqual(er.requestKo.trim().split(/\s+/).length, er.requestGloss.split(';').length, `1:1 gloss mismatch in requestKo of ${er.id}`);
  assert.strictEqual(er.deliveryPromptKo.trim().split(/\s+/).length, er.deliveryPromptGloss.split(';').length, `1:1 gloss mismatch in deliveryPromptKo of ${er.id}`);
  assert.strictEqual(er.choices.length, 3, `Expected 3 choices in ${er.id}`);
  assert.strictEqual(er.choices.filter((c) => c.ok).length, 1, `Expected 1 ok choice in ${er.id}`);
  er.choices.forEach((c) => {
    assert.strictEqual(c.ko.trim().split(/\s+/).length, c.gloss.split(';').length, `1:1 gloss mismatch in choice of ${er.id}`);
    if (!c.ok) assert(c.oops && c.oops.length > 6, `Missing oops hint in ${er.id}`);
  });
  assert(Array.isArray(er.chunks) && er.chunks.length >= 3, `Missing chunks in ${er.id}`);
});

// 2. Verify every 3-heart story turn's 1:1 glosses and minimal-pair choices
RF.HEART_STORIES.forEach((st) => {
  assert(validResidents.has(st.residentId), `Invalid residentId ${st.residentId}`);
  assert.strictEqual(st.turns.length, 3, `Expected 3 turns in story ${st.residentId}`);
  st.turns.forEach((t, ti) => {
    assert.strictEqual(t.speakerKo.trim().split(/\s+/).length, t.speakerGloss.split(';').length, `1:1 gloss mismatch in ${st.residentId} turn ${ti}`);
    assert.strictEqual(t.choices.length, 3, `Expected 3 choices in ${st.residentId} turn ${ti}`);
    assert.strictEqual(t.choices.filter((c) => c.ok).length, 1, `Expected 1 ok choice in ${st.residentId} turn ${ti}`);
    t.choices.forEach((c) => {
      assert.strictEqual(c.ko.trim().split(/\s+/).length, c.gloss.split(';').length, `1:1 gloss mismatch in choice of ${st.residentId} turn ${ti}`);
    });
  });
});

// 3. Test full startErrand -> deliverErrand -> 5-heart keepsake unlock + 3D parcel/heartBurst lifecycle
const mockScene = new THREE.Scene();
const mockGuide = new THREE.Group();
const mockView = { scene: mockScene, guide: mockGuide, wrap: doc.body, spaces: [{ x: 0, y: 0, z: 0 }] };

WS.resetForProfile('wendy-m3');
const er0 = RF.ERRANDS[0];
RF.startErrand(er0.id, mockView);
assert.strictEqual(WS.get().errands.activeId, er0.id);
assert(mockGuide.children.length > 0, 'Expected 3D parcel attached to guide');

const wrongRes = RF.deliverErrand(er0.id, 1, mockView);
assert.strictEqual(wrongRes.ok, false);
assert(recorded.some((r) => r.grade === 'again'), 'Wrong errand choice should record FSRS again');

// Boost friendship near 5-heart threshold (350 XP) so completion unlocks 5-heart keepsake & hat
WS.addFriendshipXP(er0.fromId, 330);
const okRes = RF.deliverErrand(er0.id, 0, mockView);
assert.strictEqual(okRes.ok, true);
assert.strictEqual(WS.get().errands.activeId, null);
assert(Array.from(WS.get().errands.completed).includes(er0.id), 'Errand should be marked completed');
assert.strictEqual(WS.getFriendship(er0.fromId).hearts, 5);
assert(Array.from(WS.get().cosmetics.unlocked).length >= 1, '5-heart should unlock hatRewardId');
assert(Array.from(WS.get().trophies).length >= 1, '5-heart should unlock keepsakeId');
assert.strictEqual(mockGuide.children.length, 0, '3D parcel should be removed after delivery');

const beforeBurst = mockView._jp ? mockView._jp.particles.length : 0;
JP.heartBurst(mockView);
assert(mockView._jp && mockView._jp.particles.length === beforeBurst + 12, 'heartBurst should spawn 12 particles');
JP.dispose(mockView);
assert.strictEqual(mockView._jp, null, 'JP.dispose should clean up context');

// 4. Test openDrawer renders WorldWords tokens and closes cleanly
RF.startErrand(RF.ERRANDS[1].id, mockView);
const modal = RF.openDrawer(mockView, 'errands');
assert(modal, 'openDrawer should return modal element');
assert(modal.querySelector('.rf-card').innerHTML.includes('ww-tok'), 'Drawer should render WorldWords tap tokens');
RF.closeDrawer();

console.log('milestone3_test: PASS (10 errands, 6 heart stories, 5-heart unlocks, 3D parcel & heartBurst)');
