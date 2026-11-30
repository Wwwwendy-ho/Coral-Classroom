'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

const ROOT = path.resolve(__dirname, '..', '..');
const srcPath = path.join(ROOT, 'src', 'js', 'reef3d', 'tuning-studio.js');
const signsPath = path.join(ROOT, 'src', 'js', 'reef3d', 'world-signs.js');
const boardPath = path.join(ROOT, 'src', 'js', 'reef3d', 'board.js');

function makeSandbox() {
  const store = new Map();
  const localStorage = {
    getItem(k) { return store.has(k) ? store.get(k) : null; },
    setItem(k, v) { store.set(String(k), String(v)); },
    removeItem(k) { store.delete(k); }
  };
  const prefs = {};
  const listeners = {};
  const created = [];
  const doc = {
    readyState: 'complete',
    body: {
      children: [],
      appendChild(el) { this.children.push(el); return el; }
    },
    createElement(tag) {
      const el = {
        tagName: tag.toUpperCase(),
        className: '',
        attrs: {},
        innerHTML: '',
        textContent: '',
        classList: {
          set: new Set(),
          toggle(c, f) { if (f) this.set.add(c); else this.set.delete(c); }
        },
        setAttribute(k, v) { this.attrs[k] = String(v); },
        getAttribute(k) { return this.attrs[k]; },
        addEventListener(ev, fn) { (listeners[ev] = listeners[ev] || []).push(fn); },
        querySelector() { return null; },
        querySelectorAll() { return []; },
        remove() {
          const i = doc.body.children.indexOf(this);
          if (i >= 0) doc.body.children.splice(i, 1);
        }
      };
      created.push(el);
      return el;
    },
    querySelector() { return null; }
  };
  const sandbox = {
    console,
    Math,
    JSON,
    Number,
    String,
    Object,
    Array,
    Date,
    setTimeout,
    clearTimeout,
    performance: { now: () => 1000 },
    localStorage,
    document: doc,
    prefs,
    setPref(k, v) { prefs[k] = v; },
    window: null
  };
  sandbox.window = sandbox;
  sandbox.R3 = { q: 0, view: null };
  return { sandbox, store, prefs, doc };
}

function run() {
  const { sandbox, store, prefs } = makeSandbox();
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(srcPath, 'utf8'), sandbox, { filename: 'tuning-studio.js' });
  vm.runInContext(fs.readFileSync(signsPath, 'utf8'), sandbox, { filename: 'world-signs.js' });

  const TS = sandbox.window.TuningStudio;
  assert(TS, 'TuningStudio should be exposed on window');

  // 1) Defaults & clamping
  const d0 = TS.get();
  assert.strictEqual(d0.postFx, 'auto');
  assert.strictEqual(d0.fov, 42);
  assert.strictEqual(d0.signStage, 'auto');

  TS.set({ bloom: 99, fov: 12, camDist: -5, postFx: 'bogus', signStage: '2', speechRate: 0.75 });
  const d1 = TS.get();
  assert.strictEqual(d1.bloom, 1.8, 'bloom clamped to 1.8');
  assert.strictEqual(d1.fov, 30, 'fov clamped to 30');
  assert.strictEqual(d1.camDist, 0.6, 'camDist clamped to 0.6');
  assert.strictEqual(d1.postFx, 'auto', 'invalid enum falls back to default');
  assert.strictEqual(d1.signStage, '2', 'valid signStage accepted');
  assert.strictEqual(prefs['cc-voice-speed'], '0.75', 'speechRate syncs cc-voice-speed pref');
  assert(store.get('cc-tuning-v1'), 'persisted to localStorage');

  // 2) WorldSigns stage override
  const WS = sandbox.window.WorldSigns;
  assert.strictEqual(WS.stageFor({ keywords: ['never-seen'], matchTarget: 'none' }), 2, 'WorldSigns respects TuningStudio signStage override');

  // 3) applyFrame mutates camera, lights, fog, and post uniforms cleanly
  const sun = { isDirectionalLight: true, intensity: 0.88, userData: {} };
  const hemi = { isHemisphereLight: true, intensity: 0.80, userData: {} };
  let projUpdated = 0;
  let lookedAt = null;
  const view = {
    disposed: false,
    night: false,
    fps: 60,
    scene: {
      fog: { near: 30, far: 112 },
      traverse(fn) { fn(sun); fn(hemi); }
    },
    cam: {
      fov: 42,
      position: {
        x: 0, y: 10, z: 16,
        sub() {},
        set(x, y, z) { this.x = x; this.y = y; this.z = z; }
      },
      lookAt(p) { lookedAt = { x: p.x, y: p.y, z: p.z }; },
      updateProjectionMatrix() { projUpdated++; }
    },
    camLook: { x: 0, y: 1, z: 0 },
    guide: { position: { x: 0, y: 0, z: 0 } },
    post: {
      on: false,
      tilt: 0,
      band: 0.45,
      lookCalled: 0,
      look() { this.lookCalled++; },
      U: {
        bloomK: { value: 0.38 },
        tiltK: { value: 0 },
        sat: { value: 1.08 },
        contrast: { value: 1.02 },
        vig: { value: 0.22 }
      }
    },
    renderer: { info: { render: { calls: 48, triangles: 120000 } } }
  };
  sandbox.R3.view = view;

  TS.set({
    postFx: 'on',
    bloom: 1.2,
    tiltShift: 0.5,
    saturation: 1.35,
    sunIntensity: 1.5,
    ambientIntensity: 0.5,
    fogDensity: 2.0,
    camDist: 1.5,
    camHeight: 2.0,
    fov: 55
  });
  TS.applyFrame(view, 2000, 0.016);

  assert.strictEqual(view.post.on, true, 'postFx=on forces view.post.on');
  assert.strictEqual(view.post.U.bloomK.value, 1.2, 'bloom applied');
  assert(view.post.tilt > 0.5, 'tiltShift applied');
  assert.strictEqual(view.post.U.sat.value, 1.35, 'saturation applied');
  assert(Math.abs(sun.intensity - 0.88 * 1.5) < 1e-6, 'sunIntensity applied');
  assert(Math.abs(hemi.intensity - 0.80 * 0.5) < 1e-6, 'ambientIntensity applied');
  assert(Math.abs(view.scene.fog.near - 15) < 1e-6, 'fogDensity scales fog near');
  assert(Math.abs(view.scene.fog.far - 56) < 1e-6, 'fogDensity scales fog far');
  assert.strictEqual(view.cam.fov, 55, 'fov applied');
  assert(projUpdated >= 1, 'updateProjectionMatrix called');
  assert(Math.abs(view.cam.position.z - 24) < 1e-6, 'camDist scales distance');
  assert(Math.abs(view.cam.position.y - (1 + 9 * 1.5 + 2.0)) < 1e-6, 'camHeight offsets y');
  assert(lookedAt && lookedAt.y === 1, 'camera looks at target');

  // 4) Reset restores defaults & base scene parameters cleanly
  TS.reset();
  assert.strictEqual(TS.get().fov, 42);
  assert(Math.abs(sun.intensity - 0.88) < 1e-6, 'reset restores sun intensity');
  assert(Math.abs(view.scene.fog.far - 112) < 1e-6, 'reset restores fog far');
  assert(view.post.lookCalled >= 1, 'reset restores post look');
  assert.strictEqual(TS.isOpen(), false);
  TS.open('world');
  assert.strictEqual(TS.isOpen(), true);
  TS.close();
  assert.strictEqual(TS.isOpen(), false);

  // 5) Verify board.js wires TuningStudio.applyFrame before post.render
  const boardSrc = fs.readFileSync(boardPath, 'utf8');
  const idxApply = boardSrc.indexOf('TuningStudio.applyFrame(view, now, dt)');
  const idxRender = boardSrc.indexOf('view.post.render(view.scene, view.cam)');
  assert(idxApply > 0 && idxRender > idxApply, 'board.js must call TuningStudio.applyFrame before view.post.render');

  console.log('tuning_studio_test: PASS');
}

run();
