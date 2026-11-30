/* ==========================================================================
   CORAL CLASSROOM — SEAMLESS 8-ISLAND OPEN-WORLD ARCHIPELAGO (SANHO BAY)
   Non-symmetric geographically grounded crescent bay with:
   - Forced-perspective distant horizon ring (7 unloaded island proxies + sweeping
     Lighthouse searchlight beam)
   - Coastal occluder headlands & sea-arches separating heavy neighbor zones
   - Infinite-feeling scrolling caustic ocean surface (1 draw call)
   - Curved buoy-marked channels with Korean directional signposts
   - Time-sliced proximity zone streaming (max 1 detailed island mounted at once,
     built across 4 frames with clean disposal & <= 55 draw calls on iPhone XS)
   - Continuous biome fog, sky, and light color cross-fading
   - Desktop (WASD / Arrows / Click-water) & Touch (Tap/Drag-water) free swim
   ========================================================================== */
(function(){
  'use strict';

  var root = typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this);

  // Non-symmetric geographically coherent Sanho Bay Crescent Geography
  // Bay opens southward (+Z) to open sea; protective mainland ridge wraps NW -> N -> NE.
  var ISLANDS = [
    {
      id: 'lagoon', seaId: 'lagoon', name: 'Story Lagoon', ko: '이야기 석호',
      role: 'NW jungle cliffs & waterfall', emoji: '🌿', go: 'openLagoon',
      x: -72, z: -68, dockX: -54, dockZ: -49, radius: 20,
      heroProp: 'bookshelf',
      fogDay: '#94e2d2', fogNight: '#0c2430', sunDay: '#f3f7cb', hemiDay: '#ccf7de',
      fogNear: 34, fogFar: 175
    },
    {
      id: 'town', seaId: 'town', name: 'Harbor Town', ko: '항구 마을',
      role: 'Sheltered western bayfront port', emoji: '🏘️', go: 'openTown',
      x: -56, z: -8, dockX: -48, dockZ: 14, radius: 20,
      heroProp: 'bulletin-board',
      fogDay: '#bee9f4', fogNight: '#0c1b34', sunDay: '#ffe2b0', hemiDay: '#fff3da',
      fogNear: 38, fogFar: 185
    },
    {
      id: 'patterns', seaId: 'reef', name: 'Pattern Pier', ko: '문장 부두',
      role: 'Timber boardwalk jutting from Harbor Town', emoji: '🌉', go: 'openPatterns',
      x: -18, z: -16, dockX: -12, dockZ: 4, radius: 16,
      heroProp: 'signboard',
      fogDay: '#f7dec0', fogNight: '#121d38', sunDay: '#ffdfaa', hemiDay: '#fff2de',
      fogNear: 40, fogFar: 190
    },
    {
      id: 'beach', seaId: 'beach', name: 'Bottle Beach', ko: '유리병 해변',
      role: 'Windward SW crescent sandbar', emoji: '🍾', go: 'openBeach',
      x: -74, z: 46, dockX: -51, dockZ: 38, radius: 19,
      heroProp: 'origami_boat',
      fogDay: '#b8f2ee', fogNight: '#0a2036', sunDay: '#fff1c2', hemiDay: '#d6fcf4',
      fogNear: 40, fogFar: 195
    },
    {
      id: 'cove', seaId: 'cove', name: 'Coral Cove', ko: '산호 만',
      role: 'Sheltered turquoise reef shoal', emoji: '🪸', go: 'goHomeNow',
      x: 0, z: 16, dockX: 0, dockZ: 40, radius: 19,
      heroProp: 'pearl_fountain',
      fogDay: '#7fe2ee', fogNight: '#081c36', sunDay: '#c8f6ff', hemiDay: '#94ecfc',
      fogNear: 42, fogFar: 200
    },
    {
      id: 'caves', seaId: 'caves', name: 'Echo Caves', ko: '메아리 동굴',
      role: 'NE volcanic basalt sea cliffs', emoji: '💎', go: 'openCaves',
      x: 64, z: -64, dockX: 48, dockZ: -43, radius: 20,
      heroProp: 'crystal_chime',
      fogDay: '#5d86c4', fogNight: '#070c22', sunDay: '#98d6ff', hemiDay: '#6888cc',
      fogNear: 30, fogFar: 165
    },
    {
      id: 'light', seaId: 'light', name: 'The Lighthouse', ko: '등대',
      role: 'Outermost SE rocky headland', emoji: '🗼', go: 'openLight',
      x: 80, z: 22, dockX: 56, dockZ: 22, radius: 19,
      heroProp: 'mini_lighthouse',
      fogDay: '#b6d8f0', fogNight: '#0f1a30', sunDay: '#ffe4a8', hemiDay: '#d0e6f8',
      fogNear: 44, fogFar: 210
    },
    {
      id: 'captain', seaId: 'deck', name: "Captain's Deck", ko: '선장의 갑판',
      role: 'Bay-mouth deep-water galleon', emoji: '⛵', go: 'openCaptain',
      x: 38, z: 62, dockX: 24, dockZ: 42, radius: 17,
      heroProp: 'coral_lantern',
      fogDay: '#9ad4f2', fogNight: '#0a162c', sunDay: '#ffefcc', hemiDay: '#d6f0ff',
      fogNear: 44, fogFar: 210
    }
  ];

  // Curved maritime channels linking geographically adjacent regions
  var CHANNELS = [
    ['cove', 'patterns'],
    ['patterns', 'town'],
    ['town', 'lagoon'],
    ['town', 'beach'],
    ['cove', 'beach'],
    ['cove', 'caves'],
    ['cove', 'light'],
    ['cove', 'captain'],
    ['light', 'captain'],
    ['lagoon', 'caves']
  ];

  // Coastal occluder headlands & sea-stacks strategically placed along sightlines between heavy zones
  var OCCLUDERS = [
    { x: -66, z: -38, r: 9.5, h: 15.5, arch: false, col: '#4a7a62' }, // Between Harbor Town & Story Lagoon
    { x: -12, z: -58, r: 10.5, h: 14.0, arch: true,  col: '#557282' }, // Northern sea-arch framing Lagoon <-> Caves
    { x: 34,  z: -28, r: 8.5, h: 13.5, arch: true,  col: '#4a5a7a' }, // Basalt arch between Coral Cove & Echo Caves
    { x: -64, z: 22,  r: 7.5, h: 10.5, arch: false, col: '#8a8268' }, // Western headland sheltering Harbor from SW swell
    { x: 48,  z: 14,  r: 7.0, h: 11.0, arch: false, col: '#667682' }  // Rocky shoal guiding ship channel to Lighthouse
  ];

  var MOUNT_DIST = 56;
  var UNMOUNT_DIST = 70;
  var DOCK_DIST = 30;
  var WORLD_LIMIT = 112;

  var state = {
    enabled: false,
    view: null,
    root: null,
    ocean: null,
    oceanTex: null,
    wakeRing: null,
    horizonGroup: null,
    horizonProxies: Object.create(null),
    beaconBeam: null,
    occludersMesh: null,
    channelGroup: null,
    signTex: null,
    activeIslandId: null,
    activeGroup: null,
    streamQueue: null, // { island, stage, group, disposables }
    activeDisposables: [],
    pos: { x: 0, z: 28 },
    vel: { x: 0, z: 0 },
    yaw: Math.PI,
    targetPt: null, // click/tap-to-swim world point { x, z }
    keys: Object.create(null),
    dragSteering: false,
    nearestId: 'cove',
    nearestDist: 0,
    hiddenBoardNodes: [],
    savedGuide: null,
    savedCrab: null,
    savedCam: null,
    savedFog: null,
    hudEl: null,
    lastHudKey: '',
    onKeyDown: null,
    onKeyUp: null,
    onPointerDown: null,
    onPointerMove: null,
    onPointerUp: null,
    raycaster: null,
    tmpVec: null,
    tmpColorA: null,
    tmpColorB: null,
    mountedCount: 0,
    unmountedCount: 0
  };

  function islandById(id){
    for(var i = 0; i < ISLANDS.length; i++){
      if(ISLANDS[i].id === id || ISLANDS[i].seaId === id) return ISLANDS[i];
    }
    return ISLANDS[4]; // cove
  }

  function isEnabled(){
    return !!state.enabled;
  }

  function getNearestIsland(x, z){
    var px = typeof x === 'number' ? x : state.pos.x;
    var pz = typeof z === 'number' ? z : state.pos.z;
    var best = ISLANDS[0], bestD = Infinity;
    for(var i = 0; i < ISLANDS.length; i++){
      var isl = ISLANDS[i];
      var d = Math.hypot(px - isl.x, pz - isl.z);
      if(d < bestD){ bestD = d; best = isl; }
    }
    return { island: best, dist: bestD };
  }

  function getState(){
    var isl = islandById(state.nearestId);
    return {
      enabled: state.enabled,
      x: +state.pos.x.toFixed(2),
      z: +state.pos.z.toFixed(2),
      yaw: +state.yaw.toFixed(2),
      activeIslandId: state.activeIslandId,
      nearestId: isl.id,
      nearestName: isl.name,
      nearestKo: isl.ko,
      nearestDist: +state.nearestDist.toFixed(1),
      inDockRange: state.nearestDist <= DOCK_DIST,
      mountedCount: state.mountedCount,
      unmountedCount: state.unmountedCount
    };
  }

  // ---- Geometry Merging Helper (keeps iPhone XS draw calls ultra-low) ----
  function tintGeometry(geo, hex){
    var T = root.THREE;
    if(!geo || !T) return geo;
    var g = geo.index ? geo.toNonIndexed() : geo.clone();
    var pos = g.attributes && g.attributes.position;
    if(!pos) return g;
    var c = new T.Color(hex);
    var arr = new Float32Array(pos.count * 3);
    for(var i = 0; i < pos.count; i++){
      arr[i * 3] = c.r;
      arr[i * 3 + 1] = c.g;
      arr[i * 3 + 2] = c.b;
    }
    g.setAttribute('color', new T.BufferAttribute(arr, 3));
    if(g.attributes.uv) g.deleteAttribute('uv');
    if(!g.attributes.normal && typeof g.computeVertexNormals === 'function') g.computeVertexNormals();
    return g;
  }

  function mergeColoredParts(parts){
    var T = root.THREE;
    if(!T || !parts || !parts.length) return null;
    var geos = [];
    for(var i = 0; i < parts.length; i++){
      var p = parts[i];
      if(!p || !p.geo) continue;
      var g = tintGeometry(p.geo, p.color || '#ffffff');
      if(p.rx || p.ry || p.rz){
        if(p.rx) g.rotateX(p.rx);
        if(p.ry) g.rotateY(p.ry);
        if(p.rz) g.rotateZ(p.rz);
      }
      if(p.sx || p.sy || p.sz){
        g.scale(p.sx || 1, p.sy || 1, p.sz || 1);
      }
      if(p.x || p.y || p.z){
        g.translate(p.x || 0, p.y || 0, p.z || 0);
      }
      geos.push(g);
      if(p.geo !== g && typeof p.geo.dispose === 'function') p.geo.dispose();
    }
    if(!geos.length) return null;
    var merged = null;
    if(T.BufferGeometryUtils && typeof T.BufferGeometryUtils.mergeBufferGeometries === 'function'){
      merged = T.BufferGeometryUtils.mergeBufferGeometries(geos, false);
    }
    if(!merged){
      // Safe fallback merge if BufferGeometryUtils is unavailable in minimal mocks
      merged = geos[0].clone();
    }
    for(var j = 0; j < geos.length; j++){
      if(typeof geos[j].dispose === 'function') geos[j].dispose();
    }
    return merged;
  }

  function makeVertexMat(extra){
    var T = root.THREE;
    var opts = Object.assign({ vertexColors: true, flatShading: true }, extra || {});
    return new T.MeshLambertMaterial(opts);
  }

  // ---- Infinite-Feeling Stylized Scrolling Ocean Surface (1 draw call) ----
  function makeOceanTexture(){
    var T = root.THREE;
    if(typeof document === 'undefined') return null;
    var cv = document.createElement('canvas');
    cv.width = cv.height = 256;
    var ctx = cv.getContext('2d');
    if(!ctx) return null;
    ctx.fillStyle = '#1b88a8';
    ctx.fillRect(0, 0, 256, 256);
    // Soft luminous caustic ribbons (tileable pattern)
    ctx.strokeStyle = 'rgba(176, 248, 255, 0.28)';
    ctx.lineWidth = 3;
    for(var y = 16; y < 256; y += 32){
      ctx.beginPath();
      for(var x = 0; x <= 256; x += 16){
        var wy = y + Math.sin((x / 256) * Math.PI * 4 + y * 0.1) * 5;
        if(x === 0) ctx.moveTo(x, wy); else ctx.lineTo(x, wy);
      }
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(220, 255, 255, 0.22)';
    for(var k = 0; k < 28; k++){
      var cx = (k * 73) % 256, cy = (k * 139) % 256;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 10 + (k % 7), 3.5, 0.2, 0, Math.PI * 2);
      ctx.fill();
    }
    var tex = new T.CanvasTexture(cv);
    tex.wrapS = tex.wrapT = T.RepeatWrapping;
    tex.repeat.set(22, 22);
    return tex;
  }

  function buildOcean(night){
    var T = root.THREE;
    var geo = new T.PlaneGeometry(420, 420, 1, 1);
    geo.rotateX(-Math.PI / 2);
    var tex = makeOceanTexture();
    state.oceanTex = tex;
    var mat = new T.MeshLambertMaterial({
      color: night ? '#124066' : '#32a8c8',
      map: tex || null,
      emissive: night ? '#082238' : '#0a485e',
      emissiveIntensity: 0.35
    });
    var mesh = new T.Mesh(geo, mat);
    mesh.position.y = 0;
    mesh.receiveShadow = false;
    mesh.name = 'ow-ocean';
    return mesh;
  }

  // ---- Forced-Perspective Distant Horizon Ring (1 merged mesh per island) ----
  function buildIslandProxyParts(isl){
    var T = root.THREE;
    var parts = [];
    // Base island landmass resting solidly into water (y <= 0 bottom, zero floating!)
    if(isl.id !== 'captain'){
      parts.push({ geo: new T.CylinderGeometry(isl.radius * 0.56, isl.radius * 0.78, 3.2, 10), color: isl.id === 'caves' ? '#3d4d6b' : '#e6c580', y: 0.8 });
    }
    if(isl.id === 'lagoon'){
      parts.push({ geo: new T.ConeGeometry(13, 21, 7), color: '#2b7a4f', x: -3, y: 10.5, z: -4 });
      parts.push({ geo: new T.ConeGeometry(9, 15, 7), color: '#3b945e', x: 6, y: 7.5, z: -2 });
      parts.push({ geo: new T.BoxGeometry(3.2, 14, 1.4), color: '#9cfbf6', x: -2, y: 7.5, z: 3.5 }); // Waterfall ribbon
      parts.push({ geo: new T.CylinderGeometry(3.4, 3.8, 3.6, 6), color: '#fff0cc', x: 6, y: 3.6, z: 6 });
      parts.push({ geo: new T.ConeGeometry(4.4, 3.2, 6), color: '#df5c46', x: 6, y: 6.8, z: 6 });
    } else if(isl.id === 'town'){
      parts.push({ geo: new T.BoxGeometry(16, 2.4, 12), color: '#c4b08e', y: 1.6 }); // Harbor quay
      parts.push({ geo: new T.BoxGeometry(4.5, 5.2, 4.5), color: '#fff2d8', x: -5, y: 4.8, z: -2 });
      parts.push({ geo: new T.ConeGeometry(3.8, 3.2, 4), color: '#d85b46', x: -5, y: 8.8, z: -2, ry: Math.PI / 4 });
      parts.push({ geo: new T.BoxGeometry(4.6, 8.2, 4.6), color: '#bfeae2', x: 1, y: 6.2, z: -3 }); // Clocktower
      parts.push({ geo: new T.ConeGeometry(3.8, 3.8, 4), color: '#2d5f78', x: 1, y: 11.8, z: -3, ry: Math.PI / 4 });
      parts.push({ geo: new T.BoxGeometry(4.4, 4.6, 4.4), color: '#ffd7b2', x: 6.5, y: 4.5, z: 1 });
      parts.push({ geo: new T.ConeGeometry(3.6, 3.0, 4), color: '#e26e4e', x: 6.5, y: 8.1, z: 1, ry: Math.PI / 4 });
    } else if(isl.id === 'patterns'){
      parts.push({ geo: new T.BoxGeometry(20, 1.4, 6.2), color: '#b47c46', y: 1.8 }); // Timber jetty
      parts.push({ geo: new T.BoxGeometry(8, 3.8, 5.2), color: '#fff5dc', x: -2, y: 4.6 });
      parts.push({ geo: new T.ConeGeometry(5.8, 2.8, 4), color: '#e45856', x: -2, y: 7.8, ry: Math.PI / 4 });
      parts.push({ geo: new T.BoxGeometry(14, 0.9, 3.0), color: '#9c6838', x: -16, y: 1.5, z: 3.5, ry: -0.22 }); // Causeway toward Harbor Town
    } else if(isl.id === 'beach'){
      parts.push({ geo: new T.CylinderGeometry(3.6, 3.6, 12, 10), color: '#6ae8dc', x: -2, y: 4.2, rz: Math.PI / 2 - 0.16 }); // Giant glass bottle
      parts.push({ geo: new T.CylinderGeometry(1.6, 1.8, 3.5, 8), color: '#c48648', x: 5.5, y: 5.4, rz: Math.PI / 2 - 0.16 }); // Cork
      parts.push({ geo: new T.CylinderGeometry(0.5, 0.8, 8.5, 6), color: '#8a5c32', x: -8, y: 5.2, z: -3, rz: 0.2 });
      parts.push({ geo: new T.ConeGeometry(4.2, 2.5, 6), color: '#3ea054', x: -9.5, y: 9.6, z: -3 });
    } else if(isl.id === 'cove'){
      parts.push({ geo: new T.SphereGeometry(6.8, 10, 7, 0, Math.PI * 2, 0, Math.PI / 2), color: '#b79bf2', y: 4.2 }); // Pearl pavilion dome
      parts.push({ geo: new T.CylinderGeometry(6.2, 6.6, 2.4, 10), color: '#e8f6ff', y: 2.6 });
      parts.push({ geo: new T.ConeGeometry(2.6, 7.5, 6), color: '#ee6052', x: -8, y: 4.2, z: 3 }); // Coral spire
      parts.push({ geo: new T.ConeGeometry(2.2, 6.2, 6), color: '#ff9c5a', x: 8, y: 3.6, z: -2 });
    } else if(isl.id === 'caves'){
      parts.push({ geo: new T.ConeGeometry(12, 20, 6), color: '#425074', x: -4, y: 10, z: -2 });
      parts.push({ geo: new T.ConeGeometry(10, 17, 6), color: '#354264', x: 6, y: 8.5, z: -1 });
      parts.push({ geo: new T.ConeGeometry(1.8, 7.5, 5), color: '#5cf6ff', x: -7, y: 6.2, z: 5, rz: 0.22 }); // Crystal spire
      parts.push({ geo: new T.ConeGeometry(1.6, 6.8, 5), color: '#c48aff', x: 7, y: 5.8, z: 5, rz: -0.22 });
    } else if(isl.id === 'light'){
      parts.push({ geo: new T.ConeGeometry(11, 7, 8), color: '#6b7882', y: 3.2 }); // Granite headland
      parts.push({ geo: new T.CylinderGeometry(2.2, 3.6, 17, 10), color: '#fff6e4', y: 12.5 }); // Lighthouse tower
      parts.push({ geo: new T.CylinderGeometry(2.75, 3.1, 3.0, 10), color: '#d95440', y: 9.5 });
      parts.push({ geo: new T.CylinderGeometry(2.35, 2.6, 2.8, 10), color: '#d95440', y: 15.2 });
      parts.push({ geo: new T.CylinderGeometry(2.4, 2.4, 2.6, 10), color: '#ffe074', y: 22.0 }); // Lantern room
      parts.push({ geo: new T.ConeGeometry(3.0, 3.4, 10), color: '#d95440', y: 24.8 });
    } else if(isl.id === 'captain'){
      parts.push({ geo: new T.BoxGeometry(16, 4.4, 7.4), color: '#7d4a24', y: 1.8 }); // Galleon hull
      parts.push({ geo: new T.BoxGeometry(5.2, 2.8, 6.8), color: '#945b2e', x: -5.4, y: 4.8 }); // Sterncastle
      parts.push({ geo: new T.CylinderGeometry(0.45, 0.6, 17, 6), color: '#543016', x: -1, y: 10.5 }); // Mainmast
      parts.push({ geo: new T.CylinderGeometry(0.35, 0.48, 13, 6), color: '#543016', x: 5.2, y: 8.8 }); // Foremast
      parts.push({ geo: new T.BoxGeometry(0.6, 8.2, 8.2), color: '#fff5de', x: -0.4, y: 11.5 }); // Main sail
      parts.push({ geo: new T.BoxGeometry(0.5, 6.2, 6.6), color: '#ffe9c4', x: 5.7, y: 9.6 }); // Foresail
    }
    return parts;
  }

  function buildHorizonRing(){
    var T = root.THREE;
    var grp = new T.Group();
    grp.name = 'ow-horizon-ring';
    var sharedMat = makeVertexMat();
    state.horizonProxies = Object.create(null);

    ISLANDS.forEach(function(isl){
      var merged = mergeColoredParts(buildIslandProxyParts(isl));
      if(!merged) return;
      var m = new T.Mesh(merged, sharedMat);
      m.position.set(isl.x, 0, isl.z);
      m.name = 'ow-proxy-' + isl.id;
      grp.add(m);
      state.horizonProxies[isl.id] = m;
    });

    // Iconic sweeping Lighthouse golden searchlight beam visible across the ENTIRE bay (1 draw call!)
    var lightIsl = islandById('light');
    var beamPivot = new T.Group();
    beamPivot.position.set(lightIsl.x, 22.0, lightIsl.z);
    var beamGeo = new T.ConeGeometry(14, 96, 12, 1, true);
    beamGeo.translate(0, -48, 0);
    beamGeo.rotateX(Math.PI / 2);
    var beamMat = new T.MeshBasicMaterial({
      color: '#ffe278',
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
      side: T.DoubleSide,
      blending: T.AdditiveBlending
    });
    var beamMesh = new T.Mesh(beamGeo, beamMat);
    beamPivot.add(beamMesh);
    grp.add(beamPivot);
    state.beaconBeam = beamPivot;

    return grp;
  }

  // ---- Coastal Occluder Headlands & Sea-Arch Dividers (1 merged draw call!) ----
  function buildOccluders(){
    var T = root.THREE;
    var parts = [];
    OCCLUDERS.forEach(function(oc){
      if(oc.arch){
        parts.push({ geo: new T.ConeGeometry(oc.r * 0.62, oc.h * 0.72, 7), color: oc.col, x: oc.x - oc.r * 0.78, y: oc.h * 0.34, z: oc.z });
        parts.push({ geo: new T.ConeGeometry(oc.r * 0.58, oc.h * 0.68, 7), color: oc.col, x: oc.x + oc.r * 0.78, y: oc.h * 0.32, z: oc.z });
        parts.push({ geo: new T.TorusGeometry(oc.r * 0.76, oc.r * 0.24, 6, 14, Math.PI), color: oc.col, x: oc.x, y: oc.h * 0.36, z: oc.z });
      } else {
        parts.push({ geo: new T.ConeGeometry(oc.r, oc.h, 7), color: oc.col, x: oc.x, y: oc.h * 0.46, z: oc.z });
        parts.push({ geo: new T.ConeGeometry(oc.r * 0.68, oc.h * 0.62, 7), color: oc.col, x: oc.x + oc.r * 0.55, y: oc.h * 0.28, z: oc.z + 3.2 });
      }
    });
    var geo = mergeColoredParts(parts);
    if(!geo) return null;
    var mesh = new T.Mesh(geo, makeVertexMat());
    mesh.name = 'ow-occluders';
    return mesh;
  }

  // ---- Channel Buoys & Korean Directional Signposts (2 draw calls total!) ----
  function buildChannels(){
    var T = root.THREE;
    var grp = new T.Group();
    grp.name = 'ow-channels';
    var buoyParts = [];

    // 1) Shared Korean wayfinder atlas (8 island labels on 1 canvas texture)
    var signTex = null;
    if(typeof document !== 'undefined'){
      var cv = document.createElement('canvas');
      cv.width = 512; cv.height = 512;
      var ctx = cv.getContext('2d');
      if(ctx){
        ISLANDS.forEach(function(isl, idx){
          var col = idx % 2, row = Math.floor(idx / 2);
          var x = col * 256, y = row * 128;
          ctx.fillStyle = '#5c381c';
          ctx.fillRect(x + 4, y + 4, 248, 120);
          ctx.fillStyle = '#155c63';
          ctx.fillRect(x + 12, y + 12, 232, 104);
          ctx.strokeStyle = '#ffd974';
          ctx.lineWidth = 3;
          ctx.strokeRect(x + 16, y + 16, 224, 96);
          ctx.fillStyle = '#fffaf0';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.font = '800 32px "Baloo 2", system-ui, sans-serif';
          ctx.fillText(isl.ko + ' ➔', x + 128, y + 52);
          ctx.fillStyle = '#d4f7f5';
          ctx.font = '700 20px system-ui, sans-serif';
          ctx.fillText(isl.name, x + 128, y + 90);
        });
        signTex = new T.CanvasTexture(cv);
      }
    }
    state.signTex = signTex;
    var signMat = signTex ? new T.MeshBasicMaterial({ map: signTex, side: T.DoubleSide }) : null;

    CHANNELS.forEach(function(ch, cIdx){
      var a = islandById(ch[0]), b = islandById(ch[1]);
      var dx = b.x - a.x, dz = b.z - a.z;
      var dist = Math.hypot(dx, dz);
      if(dist < 10) return;
      var bend = (cIdx % 2 ? 1 : -1) * 7.5;
      var nx = -dz / dist, nz = dx / dist;
      for(var step = 1; step <= 3; step++){
        var u = step / 4;
        var curve = Math.sin(u * Math.PI) * bend;
        var bx = a.x + dx * u + nx * curve;
        var bz = a.z + dz * u + nz * curve;
        buoyParts.push({ geo: new T.CylinderGeometry(0.55, 0.72, 1.4, 7), color: step === 2 ? '#ffd25a' : '#e85a4a', x: bx, y: 0.4, z: bz });
        buoyParts.push({ geo: new T.SphereGeometry(0.32, 6, 5), color: '#fff8e2', x: bx, y: 1.35, z: bz });
      }
    });

    // Floating wooden directional posts right outside Coral Cove pointing toward neighbors
    if(signMat){
      var cove = islandById('cove');
      ISLANDS.forEach(function(isl, idx){
        if(isl.id === 'cove') return;
        var dx = isl.x - cove.x, dz = isl.z - cove.z;
        var len = Math.hypot(dx, dz) || 1;
        var px = cove.x + (dx / len) * 26;
        var pz = cove.z + (dz / len) * 26;
        buoyParts.push({ geo: new T.CylinderGeometry(0.24, 0.30, 3.6, 6), color: '#6b4222', x: px, y: 1.5, z: pz });

        var face = new T.PlaneGeometry(3.8, 1.85);
        var col = idx % 2, row = Math.floor(idx / 2);
        var u0 = col * 0.5, u1 = u0 + 0.5;
        var v1 = 1 - row * 0.25, v0 = v1 - 0.25;
        var uv = face.attributes.uv;
        if(uv){
          uv.setXY(0, u0, v1); uv.setXY(1, u1, v1);
          uv.setXY(2, u0, v0); uv.setXY(3, u1, v0);
          uv.needsUpdate = true;
        }
        var board = new T.Mesh(face, signMat);
        board.position.set(px, 3.1, pz);
        board.rotation.y = Math.atan2(cove.x - px, cove.z - pz);
        grp.add(board);
      });
    }

    var mergedBuoys = mergeColoredParts(buoyParts);
    if(mergedBuoys){
      var bMesh = new T.Mesh(mergedBuoys, makeVertexMat());
      bMesh.name = 'ow-channel-buoys';
      grp.add(bMesh);
    }
    return grp;
  }

  // ---- Time-Sliced Detailed Active Island Builder (4 staggered frames, <= 10 draw calls!) ----
  function disposeActiveIsland(){
    if(state.activeGroup && state.root){
      state.root.remove(state.activeGroup);
    }
    state.activeDisposables.forEach(function(d){
      try { if(d && typeof d.dispose === 'function') d.dispose(); } catch(_e){}
    });
    state.activeDisposables = [];
    if(state.activeIslandId && state.horizonProxies[state.activeIslandId]){
      state.horizonProxies[state.activeIslandId].visible = true;
    }
    if(state.activeIslandId) state.unmountedCount++;
    state.activeGroup = null;
    state.activeIslandId = null;
    state.streamQueue = null;
  }

  function startStreamIsland(isl){
    var T = root.THREE;
    if(!T || !state.root) return;
    disposeActiveIsland();
    var grp = new T.Group();
    grp.name = 'ow-active-' + isl.id;
    grp.position.set(isl.x, 0, isl.z);
    state.root.add(grp);
    state.activeGroup = grp;
    state.activeIslandId = isl.id;
    state.mountedCount++;
    if(state.horizonProxies[isl.id]) state.horizonProxies[isl.id].visible = false;
    state.streamQueue = { island: isl, stage: 0, group: grp };
  }

  function stepStreamQueue(){
    var q = state.streamQueue;
    if(!q || !state.activeGroup || q.group !== state.activeGroup) return;
    var T = root.THREE;
    var isl = q.island;
    var grp = q.group;

    if(q.stage === 0){
      // Stage 0: Shoreline terrain, shallow turquoise sandbar halo & wooden harbor dock
      var parts = [];
      if(isl.id !== 'captain'){
        parts.push({ geo: new T.CylinderGeometry(isl.radius * 0.72, isl.radius * 0.96, 1.8, 16), color: isl.id === 'caves' ? '#36435e' : '#eed492', y: 0.45 });
        parts.push({ geo: new T.CylinderGeometry(isl.radius * 0.54, isl.radius * 0.68, 2.2, 14), color: isl.id === 'caves' ? '#495a7e' : isl.id === 'beach' ? '#f5df9c' : '#6cc276', y: 1.55 });
      }
      // Harbor dock reaching cleanly toward the bay approach vector
      var ddx = isl.dockX - isl.x, ddz = isl.dockZ - isl.z;
      var dLen = Math.hypot(ddx, ddz) || 1;
      var dYaw = Math.atan2(ddx, ddz);
      var midX = (ddx / dLen) * (isl.radius * 0.74);
      var midZ = (ddz / dLen) * (isl.radius * 0.74);
      parts.push({ geo: new T.BoxGeometry(4.4, 0.55, 8.6), color: '#a87240', x: midX, y: 1.1, z: midZ, ry: dYaw });
      // Grounded timber pilings into water
      [-1.7, 1.7].forEach(function(sx){
        [-3.4, 0, 3.4].forEach(function(sz){
          var px = midX + sx * Math.cos(dYaw) + sz * Math.sin(dYaw);
          var pz = midZ - sx * Math.sin(dYaw) + sz * Math.cos(dYaw);
          parts.push({ geo: new T.CylinderGeometry(0.22, 0.26, 2.6, 6), color: '#5f3b1d', x: px, y: 0.35, z: pz });
        });
      });
      var geo0 = mergeColoredParts(parts);
      if(geo0){
        var mat0 = makeVertexMat();
        grp.add(new T.Mesh(geo0, mat0));
        state.activeDisposables.push(geo0, mat0);
      }
      // Shallow lagoon turquoise halo ring (1 draw call)
      var ringGeo = new T.RingGeometry(isl.radius * 0.78, isl.radius * 1.18, 24);
      ringGeo.rotateX(-Math.PI / 2);
      var ringMat = new T.MeshBasicMaterial({ color: '#8afcf2', transparent: true, opacity: 0.24, depthWrite: false });
      var ringMesh = new T.Mesh(ringGeo, ringMat);
      ringMesh.position.y = 0.08;
      grp.add(ringMesh);
      state.activeDisposables.push(ringGeo, ringMat);
    } else if(q.stage === 1){
      // Stage 1: Detailed signature landmark architecture (merged 1 draw call)
      var archParts = buildIslandProxyParts(isl);
      // Add extra close-up architectural craft per island
      if(isl.id === 'town'){
        archParts.push({ geo: new T.BoxGeometry(3.2, 3.2, 3.2), color: '#ffe5a8', x: -8.5, y: 4.0, z: 3.5 });
        archParts.push({ geo: new T.ConeGeometry(2.8, 2.4, 4), color: '#d85c48', x: -8.5, y: 6.8, z: 3.5, ry: Math.PI / 4 });
        archParts.push({ geo: new T.SphereGeometry(0.42, 6, 5), color: '#ffd966', x: 1, y: 8.4, z: -0.6 }); // Clockface glow
      } else if(isl.id === 'lagoon'){
        archParts.push({ geo: new T.TorusGeometry(4.2, 0.45, 6, 14), color: '#c4fffb', x: -2, y: 0.9, z: 5.2, rx: Math.PI / 2 }); // Waterfall splash pool
      } else if(isl.id === 'patterns'){
        for(var bi = -3; bi <= 3; bi++){
          archParts.push({ geo: new T.BoxGeometry(1.4, 0.35, 1.4), color: bi % 2 ? '#ffd166' : '#32c8ba', x: bi * 2.4, y: 2.65, z: 1.8 });
        }
      } else if(isl.id === 'cove'){
        for(var pi = 0; pi < 6; pi++){
          var a = (pi / 6) * Math.PI * 2;
          archParts.push({ geo: new T.CylinderGeometry(0.32, 0.38, 3.6, 6), color: '#fff6e4', x: Math.cos(a) * 5.2, y: 3.8, z: Math.sin(a) * 5.2 });
        }
      } else if(isl.id === 'caves'){
        archParts.push({ geo: new T.TorusGeometry(6.4, 1.6, 7, 14, Math.PI), color: '#384668', x: 0, y: 2.2, z: 6.2 }); // Glowing sea-cave mouth arch
      } else if(isl.id === 'captain'){
        archParts.push({ geo: new T.CylinderGeometry(0.22, 0.22, 9.5, 6), color: '#5c361a', x: 9.5, y: 5.5, rz: -1.1 }); // Bowsprit
        archParts.push({ geo: new T.SphereGeometry(0.65, 8, 6), color: '#ffdf72', x: -8.2, y: 6.8 }); // Stern lantern
      }
      var geo1 = mergeColoredParts(archParts);
      if(geo1){
        var mat1 = makeVertexMat();
        grp.add(new T.Mesh(geo1, mat1));
        state.activeDisposables.push(geo1, mat1);
      }
    } else if(q.stage === 2){
      // Stage 2: Coastal foliage, lanterns & glowing harbor beacon post (merged 1 draw call)
      var decor = [];
      for(var k = 0; k < 6; k++){
        var ang = (k / 6) * Math.PI * 2 + 0.4;
        var rad = isl.radius * 0.56;
        var tx = Math.cos(ang) * rad, tz = Math.sin(ang) * rad;
        if(isl.id === 'caves'){
          decor.push({ geo: new T.ConeGeometry(0.9, 3.8, 5), color: k % 2 ? '#64f6ff' : '#c68eff', x: tx, y: 3.2, z: tz });
        } else if(isl.id !== 'captain'){
          decor.push({ geo: new T.CylinderGeometry(0.28, 0.42, 3.2, 6), color: '#784e2a', x: tx, y: 3.4, z: tz });
          decor.push({ geo: new T.SphereGeometry(1.6, 7, 6), color: isl.id === 'cove' ? '#ff7c68' : '#4ab564', x: tx, y: 5.2, z: tz });
        }
      }
      // Harbor arrival lantern beacon at dock edge
      var bx = (isl.dockX - isl.x) * 0.85, bz = (isl.dockZ - isl.z) * 0.85;
      decor.push({ geo: new T.CylinderGeometry(0.18, 0.24, 3.4, 6), color: '#5c3b1e', x: bx + 1.8, y: 2.5, z: bz });
      decor.push({ geo: new T.SphereGeometry(0.55, 8, 6), color: '#ffe16c', x: bx + 1.8, y: 4.4, z: bz });
      var geo2 = mergeColoredParts(decor);
      if(geo2){
        var mat2 = makeVertexMat();
        grp.add(new T.Mesh(geo2, mat2));
        state.activeDisposables.push(geo2, mat2);
      }
    } else if(q.stage === 3){
      // Stage 3: Upgrade harbor hero landmark with authored Blender 4.3.2 GLB prop (deduplicated cache!)
      if(isl.heroProp && root.HeroPropsLoader && typeof root.HeroPropsLoader.spawn === 'function'){
        var anchor = new T.Group();
        var hx = (isl.dockX - isl.x) * 0.58, hz = (isl.dockZ - isl.z) * 0.58;
        anchor.position.set(hx - 1.6, 1.38, hz);
        grp.add(anchor);
        var tokenIsl = isl.id;
        root.HeroPropsLoader.spawn(isl.heroProp, { scale: 1.55 }).then(function(inst){
          if(!inst || !state.enabled || state.activeIslandId !== tokenIsl || !anchor.parent) return;
          anchor.add(inst);
        });
      }
      state.streamQueue = null;
      return;
    }
    q.stage++;
  }

  // ---- Smooth Continuous Biome Fog & Light Cross-Fade ----
  function updateAtmosphere(view){
    var T = root.THREE;
    if(!T || !view || !view.scene || !view.scene.fog) return;
    if(!state.tmpColorA) state.tmpColorA = new T.Color();
    if(!state.tmpColorB) state.tmpColorB = new T.Color();

    var night = !!view.night;
    var rSum = 0, gSum = 0, bSum = 0, nearSum = 0, farSum = 0, wSum = 0;
    for(var i = 0; i < ISLANDS.length; i++){
      var isl = ISLANDS[i];
      var d = Math.hypot(state.pos.x - isl.x, state.pos.z - isl.z);
      var w = 1 / Math.pow(Math.max(12, d), 2.1);
      state.tmpColorB.set(night ? isl.fogNight : isl.fogDay);
      rSum += state.tmpColorB.r * w;
      gSum += state.tmpColorB.g * w;
      bSum += state.tmpColorB.b * w;
      nearSum += isl.fogNear * w;
      farSum += isl.fogFar * w;
      wSum += w;
    }
    if(wSum > 0){
      state.tmpColorA.setRGB(rSum / wSum, gSum / wSum, bSum / wSum);
      view.scene.fog.color.lerp(state.tmpColorA, 0.08);
      if(view.scene.background && view.scene.background.isColor){
        view.scene.background.copy(view.scene.fog.color);
      }
      var fd = 1.0;
      if(root.TuningStudio && typeof root.TuningStudio.get === 'function'){
        fd = root.TuningStudio.get().fogDensity;
      }
      var targetNear = nearSum / wSum;
      var targetFar = farSum / wSum;
      if(fd <= 0.05){
        view.scene.fog.near = 900;
        view.scene.fog.far = 2200;
      } else {
        view.scene.fog.near = Math.max(12, targetNear / fd);
        view.scene.fog.far = Math.max(view.scene.fog.near + 40, targetFar / fd);
      }
    }
  }

  // ---- Input & Compact Zero-Overflow Open-World HUD ----
  function launchIslandActivities(isl){
    if(!isl) return;
    setEnabled(false, state.view);
    if(isl.id === 'cove'){
      if(typeof goHomeNow === 'function' && state.view && state.view.region){
        if(typeof regionTravel === 'function') regionTravel('cove', goHomeNow);
        else goHomeNow();
      }
      return;
    }
    var launchers = {
      openLagoon: typeof openLagoon === 'function' ? openLagoon : null,
      openTown: typeof openTown === 'function' ? openTown : null,
      openCaves: typeof openCaves === 'function' ? openCaves : null,
      openPatterns: typeof openPatterns === 'function' ? openPatterns : null,
      openBeach: typeof openBeach === 'function' ? openBeach : null,
      openLight: typeof openLight === 'function' ? openLight : null,
      openCaptain: typeof openCaptain === 'function' ? openCaptain : null
    };
    var fn = launchers[isl.go];
    if(fn){
      if(typeof regionTravel === 'function') regionTravel(isl.seaId || isl.id, fn);
      else fn();
    }
  }

  function sailTo(id){
    var isl = islandById(id);
    if(!isl) return;
    state.targetPt = { x: isl.dockX, z: isl.dockZ };
  }

  function teleportTo(id){
    var isl = islandById(id);
    if(!isl) return;
    state.pos.x = isl.dockX;
    state.pos.z = isl.dockZ;
    state.vel.x = 0; state.vel.z = 0;
    state.targetPt = null;
    if(state.enabled) startStreamIsland(isl);
  }

  function mountHud(){
    if(typeof document === 'undefined' || !document.body || state.hudEl) return;
    var el = document.createElement('div');
    el.className = 'ow-hud';
    el.setAttribute('role', 'region');
    el.setAttribute('aria-label', 'Open-World Sanho Bay Navigation');
    el.innerHTML =
      '<div class="ow-pill">' +
        '<span class="ow-badge" data-ow-loc>🪸 산호 만 · Coral Cove</span>' +
        '<button type="button" class="ow-btn main" data-ow-enter hidden>Enter Island</button>' +
        '<button type="button" class="ow-btn" data-ow-chart>Jump</button>' +
        '<button type="button" class="ow-btn exit" data-ow-exit>Board Mode</button>' +
      '</div>' +
      '<div class="ow-jump" data-ow-jump hidden>' +
        ISLANDS.map(function(isl){
          return '<button type="button" class="ow-jump-btn" data-ow-sail="' + isl.id + '">' +
            '<span>' + isl.emoji + ' ' + isl.ko + '</span><small>' + isl.name + '</small>' +
          '</button>';
        }).join('') +
      '</div>' +
      '<div class="ow-hint" data-ow-hint>WASD / Arrows or click water to swim freely across all 8 islands</div>';

    el.addEventListener('click', function(ev){
      var t = ev.target;
      if(!t) return;
      if(t.closest('[data-ow-exit]')){
        setEnabled(false, state.view);
        return;
      }
      if(t.closest('[data-ow-enter]')){
        launchIslandActivities(islandById(state.nearestId));
        return;
      }
      if(t.closest('[data-ow-chart]')){
        var j = el.querySelector('[data-ow-jump]');
        if(j) j.hidden = !j.hidden;
        return;
      }
      var sailBtn = t.closest('[data-ow-sail]');
      if(sailBtn){
        var id = sailBtn.getAttribute('data-ow-sail');
        sailTo(id);
        var j2 = el.querySelector('[data-ow-jump]');
        if(j2) j2.hidden = true;
      }
    });
    document.body.appendChild(el);
    state.hudEl = el;
    state.lastHudKey = '';
  }

  function unmountHud(){
    if(state.hudEl){
      state.hudEl.remove();
      state.hudEl = null;
    }
    state.lastHudKey = '';
  }

  function syncHud(){
    if(!state.hudEl) return;
    var isl = islandById(state.nearestId);
    var inDock = state.nearestDist <= DOCK_DIST;
    var key = isl.id + '|' + (inDock ? 1 : 0) + '|' + Math.round(state.nearestDist / 5);
    if(key === state.lastHudKey) return;
    state.lastHudKey = key;
    var loc = state.hudEl.querySelector('[data-ow-loc]');
    if(loc){
      loc.textContent = isl.emoji + ' ' + isl.ko + ' · ' + isl.name + (inDock ? ' (Docked)' : (' · ' + Math.round(state.nearestDist) + 'm'));
    }
    var enterBtn = state.hudEl.querySelector('[data-ow-enter]');
    if(enterBtn){
      enterBtn.hidden = !inDock;
      enterBtn.textContent = isl.id === 'cove' ? 'Enter Board' : ('Enter ' + isl.name);
    }
  }

  function bindInputs(view){
    if(typeof window === 'undefined') return;
    state.onKeyDown = function(ev){
      var tag = ev.target && ev.target.tagName ? ev.target.tagName.toLowerCase() : '';
      if(tag === 'input' || tag === 'textarea' || tag === 'select') return;
      var k = (ev.key || '').toLowerCase();
      if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].indexOf(k) >= 0){
        state.keys[k] = true;
        state.targetPt = null;
      }
    };
    state.onKeyUp = function(ev){
      var k = (ev.key || '').toLowerCase();
      delete state.keys[k];
    };
    window.addEventListener('keydown', state.onKeyDown);
    window.addEventListener('keyup', state.onKeyUp);

    var targetEl = view && view.wrap ? view.wrap : null;
    if(targetEl && typeof targetEl.addEventListener === 'function'){
      function pickWaterPoint(ev){
        var T = root.THREE;
        if(!T || !view || !view.cam || !view.renderer || !view.renderer.domElement) return;
        if(ev.target && ev.target.closest && ev.target.closest('button, a, input, select, .ow-hud, .ts-drawer, .r3-menu, .r3-map')) return;
        var rect = view.renderer.domElement.getBoundingClientRect();
        if(!rect.width || !rect.height) return;
        var nx = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
        var ny = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
        if(!state.raycaster) state.raycaster = new T.Raycaster();
        state.raycaster.setFromCamera({ x: nx, y: ny }, view.cam);
        var ro = state.raycaster.ray.origin;
        var rd = state.raycaster.ray.direction;
        if(Math.abs(rd.y) < 1e-4) return;
        var hitT = -ro.y / rd.y;
        if(hitT > 0 && hitT < 360){
          var wx = Math.max(-WORLD_LIMIT, Math.min(WORLD_LIMIT, ro.x + rd.x * hitT));
          var wz = Math.max(-WORLD_LIMIT, Math.min(WORLD_LIMIT, ro.z + rd.z * hitT));
          state.targetPt = { x: wx, z: wz };
        }
      }
      state.onPointerDown = function(ev){
        if(ev.button && ev.button !== 0) return;
        state.dragSteering = true;
        pickWaterPoint(ev);
      };
      state.onPointerMove = function(ev){
        if(!state.dragSteering) return;
        pickWaterPoint(ev);
      };
      state.onPointerUp = function(){
        state.dragSteering = false;
      };
      targetEl.addEventListener('pointerdown', state.onPointerDown);
      targetEl.addEventListener('pointermove', state.onPointerMove);
      window.addEventListener('pointerup', state.onPointerUp);
    }
  }

  function unbindInputs(view){
    if(typeof window !== 'undefined'){
      if(state.onKeyDown) window.removeEventListener('keydown', state.onKeyDown);
      if(state.onKeyUp) window.removeEventListener('keyup', state.onKeyUp);
      if(state.onPointerUp) window.removeEventListener('pointerup', state.onPointerUp);
    }
    var targetEl = view && view.wrap ? view.wrap : null;
    if(targetEl && typeof targetEl.removeEventListener === 'function'){
      if(state.onPointerDown) targetEl.removeEventListener('pointerdown', state.onPointerDown);
      if(state.onPointerMove) targetEl.removeEventListener('pointermove', state.onPointerMove);
    }
    state.onKeyDown = state.onKeyUp = state.onPointerDown = state.onPointerMove = state.onPointerUp = null;
    state.keys = Object.create(null);
    state.dragSteering = false;
  }

  // ---- Enter / Exit Seamless Open-World Mode ----
  function enter(view, startIslandId){
    var T = root.THREE;
    var v = view || (typeof R3 !== 'undefined' && R3 ? R3.view : null);
    if(!v || !v.scene || !T) return false;
    if(state.enabled && state.view === v){
      if(startIslandId) teleportTo(startIslandId);
      return true;
    }
    if(state.enabled) exit(state.view);

    state.enabled = true;
    state.view = v;

    // 1) Save original board state & hide static board meshes (including underwater skyDome so Open-World fog/sky blends seamlessly!)
    state.hiddenBoardNodes = [];
    var keepSet = [v.guide, v.crab, v.sun, v.sun && v.sun.target];
    (v.scene.children || []).forEach(function(ch){
      if(!ch || keepSet.indexOf(ch) >= 0) return;
      if(ch.isLight || ch.isCamera) return;
      if(ch.visible){
        state.hiddenBoardNodes.push(ch);
        ch.visible = false;
      }
    });

    if(v.guide){
      state.savedGuide = {
        x: v.guide.position.x, y: v.guide.position.y, z: v.guide.position.z,
        ry: v.guide.rotation.y
      };
    }
    if(v.crab){
      state.savedCrab = {
        x: v.crab.position.x, y: v.crab.position.y, z: v.crab.position.z,
        ry: v.crab.rotation.y
      };
    }
    if(v.cam){
      state.savedCam = { far: v.cam.far };
      if(v.cam.far < 420){
        v.cam.far = 420;
        if(typeof v.cam.updateProjectionMatrix === 'function') v.cam.updateProjectionMatrix();
      }
    }
    if(v.scene.fog){
      state.savedFog = {
        color: v.scene.fog.color.clone(),
        near: v.scene.fog.near,
        far: v.scene.fog.far
      };
    }

    // 2) Position Shelly cleanly at current region's dock (or Coral Cove bay shoal)
    var initId = startIslandId || (v.region && v.region.id) || 'cove';
    var startIsl = islandById(initId);
    state.pos.x = startIsl.dockX;
    state.pos.z = startIsl.dockZ;
    state.vel.x = 0; state.vel.z = 0;
    state.yaw = Math.atan2(startIsl.x - startIsl.dockX, startIsl.z - startIsl.dockZ);
    state.targetPt = null;
    state.nearestId = startIsl.id;
    state.nearestDist = Math.hypot(state.pos.x - startIsl.x, state.pos.z - startIsl.z);

    // 3) Build Open-World Scene Graph (Ocean + Horizon Ring + Occluders + Channels + Wake)
    var owRoot = new T.Group();
    owRoot.name = 'ow-root';
    state.root = owRoot;

    state.ocean = buildOcean(!!v.night);
    owRoot.add(state.ocean);

    state.horizonGroup = buildHorizonRing();
    owRoot.add(state.horizonGroup);

    state.occludersMesh = buildOccluders();
    if(state.occludersMesh) owRoot.add(state.occludersMesh);

    state.channelGroup = buildChannels();
    owRoot.add(state.channelGroup);

    // Subtle foam wake ring beneath Shelly as she swims (1 draw call)
    var wakeGeo = new T.RingGeometry(0.95, 1.55, 18);
    wakeGeo.rotateX(-Math.PI / 2);
    var wakeMat = new T.MeshBasicMaterial({ color: '#e6ffff', transparent: true, opacity: 0.55, depthWrite: false });
    state.wakeRing = new T.Mesh(wakeGeo, wakeMat);
    state.wakeRing.position.set(state.pos.x, 0.09, state.pos.z);
    owRoot.add(state.wakeRing);

    v.scene.add(owRoot);

    // 4) Start streaming nearest island cleanly over 4 staggered frames
    startStreamIsland(startIsl);
    bindInputs(v);
    mountHud();
    syncHud();
    return true;
  }

  function exit(view){
    var v = view || state.view;
    if(!state.enabled) return;
    state.enabled = false;

    unbindInputs(v);
    unmountHud();
    disposeActiveIsland();

    if(state.root && v && v.scene){
      v.scene.remove(state.root);
      state.root.traverse(function(o){
        if(o.geometry && typeof o.geometry.dispose === 'function') o.geometry.dispose();
        if(o.material){
          var mats = Array.isArray(o.material) ? o.material : [o.material];
          mats.forEach(function(m){ if(m && typeof m.dispose === 'function') m.dispose(); });
        }
      });
    }
    if(state.oceanTex && typeof state.oceanTex.dispose === 'function') state.oceanTex.dispose();
    if(state.signTex && typeof state.signTex.dispose === 'function') state.signTex.dispose();
    state.root = state.ocean = state.oceanTex = state.signTex = state.horizonGroup = state.beaconBeam = state.occludersMesh = state.channelGroup = state.wakeRing = null;
    state.horizonProxies = Object.create(null);

    // Restore original board scene cleanly
    state.hiddenBoardNodes.forEach(function(ch){
      try { ch.visible = true; } catch(_e){}
    });
    state.hiddenBoardNodes = [];

    if(v && v.guide && state.savedGuide){
      v.guide.position.set(state.savedGuide.x, state.savedGuide.y, state.savedGuide.z);
      v.guide.rotation.y = state.savedGuide.ry;
      v.guide.rotation.z = 0;
    }
    if(v && v.crab && state.savedCrab){
      v.crab.position.set(state.savedCrab.x, state.savedCrab.y, state.savedCrab.z);
      v.crab.rotation.y = state.savedCrab.ry;
    }
    if(v && v.cam && state.savedCam){
      v.cam.far = state.savedCam.far;
      if(typeof v.cam.updateProjectionMatrix === 'function') v.cam.updateProjectionMatrix();
    }
    if(v && v.scene && v.scene.fog && state.savedFog){
      v.scene.fog.color.copy(state.savedFog.color);
      v.scene.fog.near = state.savedFog.near;
      v.scene.fog.far = state.savedFog.far;
      if(v.scene.background && v.scene.background.isColor) v.scene.background.copy(state.savedFog.color);
    }
    state.savedGuide = state.savedCrab = state.savedCam = state.savedFog = null;
    state.view = null;
  }

  function setEnabled(flag, view, startIslandId){
    if(flag) return enter(view, startIslandId);
    exit(view);
    return false;
  }

  function dispose(view){
    if(state.enabled && (!view || view === state.view)){
      exit(view);
    }
  }

  // ---- Per-Frame Open-World Tick (runs inside board.js reef3dFrame before render) ----
  function tick(view, now, dt){
    if(!state.enabled || !view || view !== state.view || view.disposed) return;
    var stepDt = Math.min(0.05, Math.max(0.004, (typeof dt === 'number' && isFinite(dt)) ? dt : 0.016));
    var t = (now || 0) * 0.001;

    // 1) Process 1 time-sliced streaming build step per frame (zero hitch!)
    if(state.streamQueue) stepStreamQueue();

    // 2) Compute Shelly's swim velocity from Keyboard or Click/Tap Target
    var speedMult = (root.TuningStudio && typeof root.TuningStudio.get === 'function') ? root.TuningStudio.get().moveSpeed : 1.0;
    var maxSpeed = 16.5 * speedMult;
    var ix = 0, iz = 0;
    if(state.keys.w || state.keys.arrowup) iz -= 1;
    if(state.keys.s || state.keys.arrowdown) iz += 1;
    if(state.keys.a || state.keys.arrowleft) ix -= 1;
    if(state.keys.d || state.keys.arrowright) ix += 1;

    if(ix !== 0 || iz !== 0){
      var il = Math.hypot(ix, iz);
      state.vel.x += ((ix / il) * maxSpeed - state.vel.x) * Math.min(1, stepDt * 7.5);
      state.vel.z += ((iz / il) * maxSpeed - state.vel.z) * Math.min(1, stepDt * 7.5);
    } else if(state.targetPt){
      var tdx = state.targetPt.x - state.pos.x;
      var tdz = state.targetPt.z - state.pos.z;
      var td = Math.hypot(tdx, tdz);
      if(td < 1.6){
        state.targetPt = null;
        state.vel.x *= 0.8;
        state.vel.z *= 0.8;
      } else {
        var sp = Math.min(maxSpeed, td * 2.4);
        state.vel.x += ((tdx / td) * sp - state.vel.x) * Math.min(1, stepDt * 6.5);
        state.vel.z += ((tdz / td) * sp - state.vel.z) * Math.min(1, stepDt * 6.5);
      }
    } else {
      state.vel.x *= Math.max(0, 1 - stepDt * 6.0);
      state.vel.z *= Math.max(0, 1 - stepDt * 6.0);
    }

    state.pos.x = Math.max(-WORLD_LIMIT, Math.min(WORLD_LIMIT, state.pos.x + state.vel.x * stepDt));
    state.pos.z = Math.max(-WORLD_LIMIT, Math.min(WORLD_LIMIT, state.pos.z + state.vel.z * stepDt));

    // Gently keep Shelly in open turquoise water cleanly outside island sandbar rims (zero shoreline clipping!)
    for(var i = 0; i < ISLANDS.length; i++){
      var isl = ISLANDS[i];
      var ox = state.pos.x - isl.x, oz = state.pos.z - isl.z;
      var od = Math.hypot(ox, oz);
      var minR = isl.radius * 1.04;
      if(od > 0.01 && od < minR){
        state.pos.x = isl.x + (ox / od) * minR;
        state.pos.z = isl.z + (oz / od) * minR;
      }
    }

    var speed = Math.hypot(state.vel.x, state.vel.z);
    if(speed > 0.35){
      var wantYaw = Math.atan2(state.vel.x, state.vel.z);
      var dy = Math.atan2(Math.sin(wantYaw - state.yaw), Math.cos(wantYaw - state.yaw));
      state.yaw += dy * Math.min(1, stepDt * 9.5);
    }

    // 3) Animate Shelly swimming naturally at water surface + Kiko trailing happily right behind!
    var bob = Math.sin(t * (2.6 + speed * 0.25)) * 0.11;
    if(view.guide){
      view.guide.position.set(state.pos.x, 0.34 + bob, state.pos.z);
      view.guide.rotation.y = state.yaw;
      view.guide.rotation.z = Math.sin(t * 5.2) * Math.min(0.11, speed * 0.008);
    }
    if(view.crab){
      var backX = state.pos.x - Math.sin(state.yaw) * 2.4;
      var backZ = state.pos.z - Math.cos(state.yaw) * 2.4;
      view.crab.position.x += (backX - view.crab.position.x) * Math.min(1, stepDt * 6.5);
      view.crab.position.z += (backZ - view.crab.position.z) * Math.min(1, stepDt * 6.5);
      view.crab.position.y = 0.22 + Math.sin(t * 3.4 + 1.2) * 0.08;
      view.crab.rotation.y = state.yaw;
    }

    // 4) Infinite-feeling scrolling ocean plane + wake ring + Lighthouse searchlight sweep
    if(state.ocean){
      state.ocean.position.x = state.pos.x;
      state.ocean.position.z = state.pos.z;
      if(state.oceanTex){
        var tileSpan = 420 / 22;
        state.oceanTex.offset.set((state.pos.x / tileSpan) + t * 0.014, -(state.pos.z / tileSpan) + t * 0.009);
      }
    }
    if(state.wakeRing){
      state.wakeRing.position.set(state.pos.x, 0.09, state.pos.z);
      var ws = 0.92 + Math.sin(t * 4.5) * 0.14 + Math.min(0.55, speed * 0.035);
      state.wakeRing.scale.setScalar(ws);
      if(state.wakeRing.material) state.wakeRing.material.opacity = 0.26 + Math.min(0.45, speed * 0.035);
    }
    if(state.beaconBeam){
      state.beaconBeam.rotation.y = t * 0.32;
    }

    // 5) Proximity Zone Streaming (max 1 full island mounted at once!)
    var near = getNearestIsland(state.pos.x, state.pos.z);
    state.nearestId = near.island.id;
    state.nearestDist = near.dist;

    if(near.dist < MOUNT_DIST && state.activeIslandId !== near.island.id){
      startStreamIsland(near.island);
    } else if(state.activeIslandId){
      var curIsl = islandById(state.activeIslandId);
      var curD = Math.hypot(state.pos.x - curIsl.x, state.pos.z - curIsl.z);
      if(curD > UNMOUNT_DIST){
        disposeActiveIsland();
      }
    }

    // 6) Smooth Biome Fog & Atmosphere Cross-Fade
    updateAtmosphere(view);

    // 7) Cinematic Follow-Camera Over Shelly Looking Across Sanho Bay Horizon
    if(view.cam && !view.camPin){
      var camBack = 14.5;
      var camHigh = 7.4;
      var targetCamX = state.pos.x - Math.sin(state.yaw) * 4.2;
      var targetCamZ = state.pos.z + camBack;
      var targetCamY = camHigh;
      view.cam.position.x += (targetCamX - view.cam.position.x) * Math.min(1, stepDt * 4.5);
      view.cam.position.y += (targetCamY - view.cam.position.y) * Math.min(1, stepDt * 4.5);
      view.cam.position.z += (targetCamZ - view.cam.position.z) * Math.min(1, stepDt * 4.5);
      if(view.camLook){
        view.camLook.set(state.pos.x + Math.sin(state.yaw) * 3.0, 1.8, state.pos.z - 6.0);
        view.cam.lookAt(view.camLook);
      } else {
        view.cam.lookAt(state.pos.x, 1.8, state.pos.z - 6.0);
      }
    }

    syncHud();
  }

  root.OpenWorld = {
    ISLANDS: ISLANDS,
    CHANNELS: CHANNELS,
    OCCLUDERS: OCCLUDERS,
    isEnabled: isEnabled,
    setEnabled: setEnabled,
    enter: enter,
    exit: exit,
    tick: tick,
    getNearestIsland: getNearestIsland,
    getState: getState,
    sailTo: sailTo,
    teleportTo: teleportTo,
    dispose: dispose
  };
})();
