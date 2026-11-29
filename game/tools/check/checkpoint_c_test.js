/* Checkpoint C verification (Wave 3: Milestones 8-10):
   - LanternFestival 5-chapter questline + 3D mastered-word lantern finale & disposal
   - VoiceCast & ReefRadio playlist + modal
   - ContentImporter local Korean text analysis & story persistence
   - CulturePacks Jeju & Seoul immersion packs
   - sw.js OFFLINE_PACK_FILES includes assets/audio/cast/manifest.json
   Run from game/: node tools/check/checkpoint_c_test.js */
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
      if (sel === '.lf-card') return el._lfCard || (el._lfCard = makeMockEl('div'));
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
      el.height = 256;
      el.getContext = () => ({
        fillRect() {}, strokeRect() {}, fillText() {},
        fillStyle: '', strokeStyle: '', font: '', textAlign: '', textBaseline: ''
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
    summary: () => ({ mastered: 8, total: 30, due: 4 }),
    due: () => [{ key: '바다', en: 'sea' }, { key: '등불', en: 'lantern' }],
    lookup: () => null,
    record() {}
  },
  Speech: { speak() {}, stop() {} },
  Sound: { bloop() {}, tap() {}, sessionStart() {}, isEnabled: () => true },
  S: { muted: true, profile: { id: 'wendy-cc' }, myWords: [{ ko: '산호', en: 'coral' }] },
  R3: { q: 2 },
  reefBoard: () => ({ shells: 20, pearls: 0 }),
  reefBoardSave() {},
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
  'src/js/culture-packs.js',
  'src/js/reef3d/world-signs.js',
  'src/js/lantern-festival-data.js',
  'src/js/lantern-festival.js',
  'src/js/reef-radio.js',
  'src/js/content-importer.js',
  'src/js/reef3d/jamboree-gameplay.js'
].forEach((rel) => {
  vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), sandbox, { filename: rel });
});

const LF = sandbox.LanternFestival;
const RR = sandbox.ReefRadio;
const VC = sandbox.VoiceCast;
const CI = sandbox.ContentImporter;
const CP = sandbox.CulturePacks;
const JP = sandbox.JamboreePlay;

// 1. LanternFestival 5-chapter UI + 3D lantern finale
const mockScene = new THREE.Scene();
const mockGuide = new THREE.Group();
const mockView = { scene: mockScene, guide: mockGuide, wrap: doc.body, spaces: [{ x: 0, y: 0, z: 0 }] };

const lfModal = LF.open(mockView, 'story');
assert(lfModal, 'LanternFestival.open should return modal');
assert(lfModal.querySelector('.lf-card').innerHTML.includes('ww-tok'), 'LanternFestival should render WorldWords tap chips');
const badAns = LF.answerTurn(0, 'a', 2);
assert.strictEqual(badAns.ok, false, 'Oops choice in Chapter 1 should return ok: false');
const goodAns = LF.answerTurn(0, 'a', 0);
assert.strictEqual(goodAns.ok, true, 'Best choice in Chapter 1 should advance');
LF.close();

JP.triggerLanternFestival(mockView);
assert(mockView._jp && mockView._jp.lanterns.length === 12, 'Lantern finale should spawn 12 lanterns');
JP.dispose(mockView);
assert.strictEqual(mockView._jp, null, 'JP.dispose should clean up lantern finale');

// 2. VoiceCast & ReefRadio
assert(VC && typeof VC.speakAs === 'function', 'VoiceCast.speakAs should exist');
VC.speakAs('mira', '안녕하세요');
const pl = RR.buildPlaylist();
assert(Array.isArray(pl) && pl.length >= 1, 'ReefRadio.buildPlaylist should build items');
assert(RR.open(), 'ReefRadio.open should return modal');
RR.close();

// 3. ContentImporter
const analysis = CI.analyze('바다가 정말 예뻐요. 친구와 같이 걸어요.');
assert(analysis && analysis.sentences && analysis.sentences.length === 2, 'ContentImporter.analyze should split sentences');
assert(CI.open(), 'ContentImporter.open should open modal');
CI.close();

// 4. CulturePacks Jeju & Seoul immersion packs
const packs = Array.from(CP.listImmersionPacks());
assert(packs.includes('jeju') && packs.includes('seoul'), 'CulturePacks should expose jeju and seoul');
assert(CP.getImmersionPack('jeju').greetings.length >= 2 && CP.getImmersionPack('jeju').festivalCustoms.length >= 2, 'Jeju immersion pack should have greetings and customs');
assert(CP.getImmersionPack('seoul').greetings.length >= 2 && CP.getImmersionPack('seoul').festivalCustoms.length >= 2, 'Seoul immersion pack should have greetings and customs');

// 5. sw.js OFFLINE_PACK_FILES includes cast manifest
const swSrc = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
assert(swSrc.includes('assets/audio/cast/manifest.json'), 'sw.js OFFLINE_PACK_FILES should include cast manifest.json');

console.log('checkpoint_c_test: PASS (M8 LanternFestival+3D lanterns, M9 VoiceCast+ReefRadio, M10 Importer+Jeju/Seoul, sw.js)');
