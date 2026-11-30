'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

const ROOT = path.resolve(__dirname, '..', '..');
const owPath = path.join(ROOT, 'src', 'js', 'reef3d', 'open-world.js');
const seaPath = path.join(ROOT, 'src', 'js', 'reef3d', 'seamap.js');

function makeThreeMock() {
  let geoCount = 0;
  let matCount = 0;
  class Color {
    constructor(v) { this.isColor = true; this.r = 0.5; this.g = 0.6; this.b = 0.7; if (v) this.set(v); }
    set(hex) {
      if (typeof hex === 'string' && hex.startsWith('#') && hex.length === 7) {
        this.r = parseInt(hex.slice(1, 3), 16) / 255;
        this.g = parseInt(hex.slice(3, 5), 16) / 255;
        this.b = parseInt(hex.slice(5, 7), 16) / 255;
      }
      return this;
    }
    setRGB(r, g, b) { this.r = r; this.g = g; this.b = b; return this; }
    copy(c) { this.r = c.r; this.g = c.g; this.b = c.b; return this; }
    clone() { return new Color().copy(this); }
    lerp(c, a) {
      this.r += (c.r - this.r) * a;
      this.g += (c.g - this.g) * a;
      this.b += (c.b - this.b) * a;
      return this;
    }
  }
  class BufferAttribute {
    constructor(arr, itemSize) { this.array = arr; this.itemSize = itemSize; this.count = arr.length / itemSize; }
    setXY() {}
  }
  class BufferGeometry {
    constructor() {
      this.id = ++geoCount;
      this.disposed = false;
      this.attributes = {
        position: new BufferAttribute(new Float32Array(12), 3),
        uv: new BufferAttribute(new Float32Array(8), 2)
      };
    }
    clone() { return new BufferGeometry(); }
    toNonIndexed() { return new BufferGeometry(); }
    setAttribute(k, a) { this.attributes[k] = a; }
    deleteAttribute(k) { delete this.attributes[k]; }
    computeVertexNormals() {}
    rotateX() { return this; }
    rotateY() { return this; }
    rotateZ() { return this; }
    scale() { return this; }
    translate() { return this; }
    dispose() { this.disposed = true; }
  }
  class Material {
    constructor(opts) { this.id = ++matCount; this.opts = opts || {}; this.disposed = false; }
    dispose() { this.disposed = true; }
  }
  class Object3D {
    constructor() {
      this.children = [];
      this.parent = null;
      this.visible = true;
      this.name = '';
      this.position = {
        x: 0, y: 0, z: 0,
        set(x, y, z) { this.x = x; this.y = y; this.z = z; }
      };
      this.rotation = { x: 0, y: 0, z: 0 };
      this.scale = { x: 1, y: 1, z: 1, setScalar(s) { this.x = this.y = this.z = s; } };
      this.userData = {};
    }
    add(c) {
      if (!c) return;
      c.parent = this;
      this.children.push(c);
    }
    remove(c) {
      const i = this.children.indexOf(c);
      if (i >= 0) { this.children.splice(i, 1); c.parent = null; }
    }
    traverse(fn) {
      fn(this);
      this.children.forEach(ch => ch.traverse(fn));
    }
  }
  class Group extends Object3D { constructor() { super(); this.isGroup = true; } }
  class Mesh extends Object3D {
    constructor(geo, mat) { super(); this.isMesh = true; this.geometry = geo; this.material = mat; }
  }
  class CanvasTexture {
    constructor() { this.offset = { set() {} }; this.repeat = { set() {} }; this.disposed = false; }
    dispose() { this.disposed = true; }
  }
  return {
    Color,
    BufferAttribute,
    BufferGeometry,
    PlaneGeometry: BufferGeometry,
    CylinderGeometry: BufferGeometry,
    ConeGeometry: BufferGeometry,
    BoxGeometry: BufferGeometry,
    SphereGeometry: BufferGeometry,
    RingGeometry: BufferGeometry,
    TorusGeometry: BufferGeometry,
    MeshLambertMaterial: Material,
    MeshBasicMaterial: Material,
    CanvasTexture,
    Group,
    Mesh,
    DoubleSide: 2,
    AdditiveBlending: 2,
    RepeatWrapping: 1000,
    BufferGeometryUtils: {
      mergeBufferGeometries(list) { return list.length ? new BufferGeometry() : null; }
    }
  };
}

function makeSandbox() {
  const THREE = makeThreeMock();
  const doc = {
    body: {
      children: [],
      appendChild(el) { this.children.push(el); return el; }
    },
    createElement(tag) {
      return {
        tagName: tag.toUpperCase(),
        className: '',
        innerHTML: '',
        textContent: '',
        hidden: false,
        setAttribute() {},
        addEventListener() {},
        querySelector() { return null; },
        getContext() {
          return {
            fillRect() {}, strokeRect() {}, beginPath() {}, moveTo() {}, lineTo() {},
            stroke() {}, ellipse() {}, fill() {}, fillText() {}
          };
        },
        remove() {
          const i = doc.body.children.indexOf(this);
          if (i >= 0) doc.body.children.splice(i, 1);
        }
      };
    }
  };
  const sandbox = {
    console, Math, Number, String, Object, Array, Date, JSON,
    THREE,
    document: doc,
    window: null,
    addEventListener() {},
    removeEventListener() {}
  };
  sandbox.window = sandbox;
  return { sandbox, THREE, doc };
}

function run() {
  const { sandbox, THREE } = makeSandbox();
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(owPath, 'utf8'), sandbox, { filename: 'open-world.js' });

  const OW = sandbox.window.OpenWorld;
  assert(OW, 'OpenWorld must be exposed on window');
  assert.strictEqual(OW.ISLANDS.length, 8, 'Must define all 8 Coral Classroom islands');

  // 1) Verify non-symmetric Sanho Bay geography & zero island core overlap
  const byId = Object.fromEntries(OW.ISLANDS.map(i => [i.id, i]));
  assert(byId.lagoon.x < 0 && byId.lagoon.z < 0, 'Story Lagoon is NW');
  assert(byId.caves.x > 0 && byId.caves.z < 0, 'Echo Caves is NE');
  assert(byId.beach.x < 0 && byId.beach.z > 0, 'Bottle Beach is SW');
  assert(byId.light.x > 0 && byId.light.z > 0, 'Lighthouse is SE headland');
  assert(byId.captain.z > byId.cove.z, 'Captain Deck is south bay mouth');
  const distTownPier = Math.hypot(byId.town.x - byId.patterns.x, byId.town.z - byId.patterns.z);
  assert(distTownPier < 45, 'Pattern Pier juts directly out near Harbor Town');

  for (let i = 0; i < OW.ISLANDS.length; i++) {
    for (let j = i + 1; j < OW.ISLANDS.length; j++) {
      const a = OW.ISLANDS[i], b = OW.ISLANDS[j];
      const d = Math.hypot(a.x - b.x, a.z - b.z);
      assert(d >= (a.radius + b.radius) * 0.9, `Islands ${a.id} and ${b.id} must not overlap (d=${d.toFixed(1)})`);
    }
  }

  // 2) Verify Sea Chart coordinates reflect crescent bay too
  const seaSrc = fs.readFileSync(seaPath, 'utf8');
  assert(seaSrc.includes('Sanho Bay Crescent Geography'), 'seamap.js must be aligned with Sanho Bay geography');
  assert(seaSrc.includes('data-sea-openworld'), 'seamap.js must expose Free Swim Open-World launch button');

  // 3) Enter Open World & run 16-island streaming endurance loop (all 8 islands x2)
  const boardMesh = new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshLambertMaterial());
  const guide = new THREE.Group();
  guide.position.set(1, 2, 3);
  const crab = new THREE.Group();
  crab.position.set(4, 0, 5);
  const scene = new THREE.Group();
  scene.fog = { color: new THREE.Color('#80e0f0'), near: 30, far: 112 };
  scene.background = new THREE.Color('#80e0f0');
  scene.add(boardMesh);
  scene.add(guide);
  scene.add(crab);

  const view = {
    disposed: false,
    night: false,
    scene,
    guide,
    crab,
    cam: {
      far: 200,
      position: { x: 0, y: 10, z: 20 },
      lookAt() {},
      updateProjectionMatrix() {}
    },
    camLook: { x: 0, y: 1, z: 0, set(x, y, z) { this.x = x; this.y = y; this.z = z; } }
  };

  assert.strictEqual(OW.enter(view, 'cove'), true, 'enter() returns true');
  assert.strictEqual(OW.isEnabled(), true);
  assert.strictEqual(boardMesh.visible, false, 'board mesh hidden while OpenWorld is active');

  let now = 1000;
  let maxVisibleMeshes = 0;
  for (let loop = 0; loop < 2; loop++) {
    for (const isl of OW.ISLANDS) {
      OW.teleportTo(isl.id);
      // Step 6 frames so all 4 time-sliced build stages finish cleanly
      for (let f = 0; f < 6; f++) {
        now += 16;
        OW.tick(view, now, 0.016);
      }
      const st = OW.getState();
      assert.strictEqual(st.activeIslandId, isl.id, `Active streamed island should be ${isl.id}`);
      assert.strictEqual(st.inDockRange, true, `Should be in dock range of ${isl.id}`);
      assert(isFinite(scene.fog.color.r) && isFinite(scene.fog.color.g) && isFinite(scene.fog.color.b), 'Fog color finite');
      assert(isFinite(scene.fog.near) && isFinite(scene.fog.far) && scene.fog.far > scene.fog.near, 'Fog range valid');

      let visMeshes = 0;
      let activeGroups = 0;
      scene.traverse(o => {
        if (o.isMesh && o.visible) visMeshes++;
        if (o.name && o.name.startsWith('ow-active-')) activeGroups++;
      });
      assert.strictEqual(activeGroups, 1, 'At most 1 detailed active island mounted at once');
      if (visMeshes > maxVisibleMeshes) maxVisibleMeshes = visMeshes;
    }
  }

  assert(maxVisibleMeshes <= 30, `OpenWorld visible mesh count must stay well under mobile budget (got ${maxVisibleMeshes})`);

  // 4) Exit Open World & verify 0 leaked scene children and full board restoration
  OW.exit(view);
  assert.strictEqual(OW.isEnabled(), false);
  assert.strictEqual(boardMesh.visible, true, 'board mesh restored on exit');
  assert.strictEqual(scene.children.length, 3, '0 leaked children in scene after exit');
  assert.strictEqual(guide.position.x, 1, 'Shelly position restored');
  assert.strictEqual(view.cam.far, 200, 'Camera far plane restored');
  assert.strictEqual(scene.fog.far, 112, 'Fog far restored');

  console.log(`open_world_test: PASS (8 islands x2 endurance, maxVisibleMeshes=${maxVisibleMeshes}, 0 leaks)`);
}

run();
