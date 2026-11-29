/* Checkpoint B verification (Wave 2: Milestones 5-7):
   - Dynamic Weather & Tides (WorldState + JamboreeVisuals + WeatherChatter)
   - Reef Daily Newspaper + Coral Cove Bulletin Sign
   - Echo Caves Connected-Speech Dojo
   - Overheard Banter & Speech Levels (4-5 heart casual unlock + register diagnosis)
   Run from game/: node tools/check/checkpoint_b_test.js */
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
    querySelector() { return makeMockEl('div'); },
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
    summary: () => ({ mastered: 8, total: 30, due: 4 }),
    due: () => [{ key: '바다', en: 'sea' }],
    lookup: () => null,
    record() {}
  },
  Speech: { speak() {} },
  Sound: { bloop() {}, tap() {}, sessionStart() {}, isEnabled: () => true },
  S: { muted: true, myWords: [{ ko: '커피', en: 'coffee' }] },
  R3: { q: 2 },
  reefCalm: () => false,
  console,
  setTimeout,
  clearTimeout
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
vm.createContext(sandbox);

[
  'src/js/world-state.js',
  'src/js/weather-chatter.js',
  'src/js/newspaper.js',
  'src/js/connected-speech.js',
  'src/js/speech-levels.js',
  'src/js/reef3d/jamboree-visuals.js',
  'src/js/reef3d/world-signs.js'
].forEach((rel) => {
  vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), sandbox, { filename: rel });
});

const WS = sandbox.WorldState;
const WC = sandbox.WeatherChatter;
const RN = sandbox.ReefNewspaper;
const CS = sandbox.ConnectedSpeechDojo;
const SL = sandbox.SpeechLevels;
const JV = sandbox.JamboreeVisuals;
const WSigns = sandbox.WorldSigns;

WS.resetForProfile('wendy-cb');

// 1. Weather persistence & JamboreeVisuals all 5 presets
['morning', 'sunset', 'rain', 'starlight', 'aurora'].forEach((w) => {
  assert.strictEqual(WS.setLighthouseWeather(w), w, `WorldState should persist weather ${w}`);
  ['low', 'mid', 'high'].forEach((t) => {
    const ch = WC.getChatter(w, t);
    assert(ch && ch.ko && ch.en && ch.w, `WeatherChatter should return entry for ${w}/${t}`);
    assert.strictEqual(ch.ko.trim().split(/\s+/).length, ch.w.split(';').length, `1:1 gloss mismatch in ${w}/${t}`);
  });
});

const mockScene = new THREE.Scene();
mockScene.fog = new THREE.FogExp2(0xdff0e6, 0.01);
mockScene.background = new THREE.Color(0xdff0e6);
const mockView = { scene: mockScene, wrap: doc.body, region: null, spaces: [{ x: 0, y: 0, z: 0 }, { x: 2, y: 0, z: 0 }, { x: 4, y: 0, z: 0 }] };
JV.attach(mockView);
['morning', 'sunset', 'rain', 'starlight', 'aurora'].forEach((w) => {
  JV.setWeather(mockView, w);
});
JV.dispose(mockView);

// 2. Reef Daily Newspaper + cove-bulletin sign
const issue = RN.generate();
assert(issue && Array.isArray(issue.sentences) && issue.sentences.length >= 4, 'Newspaper should generate 4+ sentences');
const rnModal = RN.open();
assert(rnModal, 'ReefNewspaper.open should return modal');
RN.close();

WSigns.attach(mockView);
const bulletin = Array.from(sandbox.WORLD_SIGN_DEFS || []).find((d) => d.id === 'cove-bulletin');
assert(bulletin && bulletin.region === 'cove' && bulletin.matchTarget === 'bulletin', 'cove-bulletin sign should exist');
WSigns.dispose(mockView);

// 3. Connected-Speech Dojo
const drill = CS.buildDrill();
assert(Array.isArray(drill) && drill.length >= 8, 'ConnectedSpeechDojo should build drills');
const csModal = CS.open();
assert(csModal, 'ConnectedSpeechDojo.open should return modal');
CS.close();

// 4. Speech Levels & Banter
WS.addFriendshipXP('friend-seal', 250); // >= 4 hearts
assert.strictEqual(SL.canUseBanmal('friend-seal', WS.get()).allowed, true, '4+ heart peer should unlock banmal');
assert.strictEqual(SL.canUseBanmal('hotel-whale', WS.get()).allowed, false, 'Non-peer hotel-whale should require polite speech');
const diag = SL.diagnoseRegister('안녕!', 'polite');
assert(diag && diag.slip && diag.messageEn, 'diagnoseRegister should flag casual slip to non-peer');
const slModal = SL.openBanter(0);
assert(slModal, 'SpeechLevels.openBanter should return modal');
SL.closeBanter();

console.log('checkpoint_b_test: PASS (M5 weather/tides, M6 newspaper/bulletin/dojo, M7 banter/speech-levels)');
