/* ============================================================================
   cove-customizer.js — Coral Cove Wardrobe (3D Hats for Shelly/Lumi & Kiko),
   Placeable Grounded Shore Keepsakes, and Mastery Festival Glow.
   Exposes window.CoveCustomizer inside the app IIFE (and in Node).
   ============================================================================ */
(function(){
  'use strict';

  var root = typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this);

  var HATS = [
    { id: 'straw_hat', name: 'Straw Hat', ko: '밀짚모자', gloss: '밀짚모자=straw hat=밀짚모자', emoji: '👒', cost: 0, defaultUnlocked: true },
    { id: 'captain_cap', name: 'Captain Cap', ko: '선장 모자', gloss: '선장=captain=선장;모자=hat=모자', emoji: '🧢', cost: 0, defaultUnlocked: true },
    { id: 'flower_lei', name: 'Flower Crown', ko: '꽃 화관', gloss: '꽃=flower=꽃;화관=crown=화관', emoji: '🌸', cost: 0, defaultUnlocked: true },
    { id: 'bistro_beret', name: 'Bistro Beret', ko: '베레모', gloss: '베레모=beret=베레모', emoji: '🎨', cost: 12, defaultUnlocked: false },
    { id: 'pearl_crown', name: 'Pearl Tiara', ko: '진주 왕관', gloss: '진주=pearl=진주;왕관=crown=왕관', emoji: '👑', cost: 18, defaultUnlocked: false },
    { id: 'star_beret', name: 'Starlight Cap', ko: '별빛 모자', gloss: '별빛=starlight=별빛;모자=hat=모자', emoji: '⭐', cost: 20, defaultUnlocked: false }
  ];

  var LEGACY_HAT_MAP = {
    captainCap: 'captain_cap',
    bistroBeret: 'bistro_beret',
    flowerCrown: 'flower_lei',
    nacreShell: 'pearl_crown'
  };

  var DECOR_ITEMS = [
    { id: 'teacup_statue', name: 'Café Teacup', ko: '찻잔 조각상', gloss: '찻잔=teacup=찻잔;조각상=statue=조각상', emoji: '☕', cost: 0, defaultUnlocked: true },
    { id: 'mini_lighthouse', name: 'Mini Lighthouse', ko: '미니 등대', gloss: '미니=mini=미니;등대=lighthouse=등대', emoji: '🗼', cost: 0, defaultUnlocked: true },
    { id: 'origami_boat', name: 'Paper Sailboat', ko: '종이배', gloss: '종이배=paper boat=종이배', emoji: '⛵', cost: 0, defaultUnlocked: true },
    { id: 'crystal_chime', name: 'Crystal Chime', ko: '수정 풍경', gloss: '수정=crystal=수정;풍경=wind chime=풍경', emoji: '💎', cost: 14, defaultUnlocked: false },
    { id: 'coral_lantern', name: 'Reef Lantern', ko: '산호 등불', gloss: '산호=coral=산호;등불=lantern=등불', emoji: '🏮', cost: 16, defaultUnlocked: false },
    { id: 'pearl_fountain', name: 'Pearl Fountain', ko: '진주 분수', gloss: '진주=pearl=진주;분수=fountain=분수', emoji: '⛲', cost: 20, defaultUnlocked: false }
  ];

  var SHORE_ANCHORS = [
    { x: -6.2, z: -4.4, rot: 0.4 },
    { x: 5.8, z: -4.6, rot: -0.5 },
    { x: -7.4, z: 1.8, rot: 0.9 },
    { x: 6.9, z: 2.2, rot: -0.8 },
    { x: -4.6, z: 6.4, rot: 0.2 },
    { x: 4.8, z: 6.2, rot: -0.3 }
  ];

  var activeStudio = null;

  function normalizeHatId(id){
    if(!id) return null;
    return LEGACY_HAT_MAP[id] || id;
  }

  function escHtml(s){
    return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function renderKo(ko, gloss){
    if(root.WorldWords && typeof root.WorldWords.render === 'function'){
      return root.WorldWords.render(ko, gloss || '');
    }
    return '<span>' + escHtml(ko) + '</span>';
  }

  function mat(color, opts){
    var T = root.THREE;
    if(!T) return null;
    if(typeof R3 !== 'undefined' && R3 && R3.q >= 2){
      var o = Object.assign({ color: color }, opts || {});
      delete o.roughness; delete o.metalness;
      return new T.MeshLambertMaterial(o);
    }
    return new T.MeshStandardMaterial(Object.assign({ color: color, roughness: 0.45, metalness: 0.08 }, opts || {}));
  }

  function addPart(parent, geo, m, x, y, z, rx, ry, rz){
    var T = root.THREE;
    var mesh = new T.Mesh(geo, m);
    mesh.position.set(x || 0, y || 0, z || 0);
    if(rx || ry || rz) mesh.rotation.set(rx || 0, ry || 0, rz || 0);
    parent.add(mesh);
    return mesh;
  }

  function disposeGroup(grp){
    if(!grp) return;
    grp.traverse(function(o){
      for(var q = o; q; q = q.parent){
        if(q.userData && q.userData.isHeroPropGlb) return;
      }
      if(o.geometry && typeof o.geometry.dispose === 'function') o.geometry.dispose();
      if(o.material){
        (Array.isArray(o.material) ? o.material : [o.material]).forEach(function(m){
          if(m && typeof m.dispose === 'function') m.dispose();
        });
      }
    });
  }

  function mergeGroupByMaterial(grp){
    var T = root.THREE;
    var U = T && T.BufferGeometryUtils;
    if(!U || typeof U.mergeBufferGeometries !== 'function') return grp;
    grp.updateMatrixWorld(true);
    var inv = new T.Matrix4().copy(grp.matrixWorld).invert();
    var buckets = {};
    var order = [];
    var victims = [];
    grp.traverse(function(m){
      if(!m.isMesh || !m.geometry) return;
      var g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
      g.applyMatrix4(new T.Matrix4().multiplyMatrices(inv, m.matrixWorld));
      Object.keys(g.attributes).forEach(function(k){
        if(k !== 'position' && k !== 'normal') g.deleteAttribute(k);
      });
      g.groups = [];
      var key = m.material.uuid;
      if(!buckets[key]){
        buckets[key] = { mat: m.material, geos: [] };
        order.push(key);
      }
      buckets[key].geos.push(g);
      victims.push(m);
    });
    if(order.length >= victims.length) return grp;
    var mergedMeshes = [];
    for(var i = 0; i < order.length; i++){
      var b = buckets[order[i]];
      var mg = null;
      try { mg = U.mergeBufferGeometries(b.geos, false); } catch(e){ mg = null; }
      if(!mg) return grp;
      mergedMeshes.push(new T.Mesh(mg, b.mat));
    }
    victims.forEach(function(v){
      if(v.parent) v.parent.remove(v);
      if(v.geometry) v.geometry.dispose();
    });
    mergedMeshes.forEach(function(mm){ grp.add(mm); });
    return grp;
  }

  function buildHatMesh(rawId){
    var T = root.THREE;
    var id = normalizeHatId(rawId);
    if(!T || !id) return null;
    var g = new T.Group();
    g.userData.ccHatId = id;
    if(id === 'straw_hat'){
      addPart(g, new T.CylinderGeometry(0.32, 0.34, 0.03, 18), mat('#f4d58d'), 0, 0.02, 0);
      addPart(g, new T.CylinderGeometry(0.18, 0.21, 0.13, 16), mat('#eec170'), 0, 0.09, 0);
      addPart(g, new T.CylinderGeometry(0.205, 0.215, 0.035, 16), mat('#ff6b6b'), 0, 0.05, 0);
    } else if(id === 'captain_cap'){
      addPart(g, new T.CylinderGeometry(0.22, 0.23, 0.13, 16), mat('#1d3557'), 0, 0.08, 0);
      addPart(g, new T.BoxGeometry(0.30, 0.035, 0.20), mat('#14213d'), 0, 0.02, 0.15);
      addPart(g, new T.SphereGeometry(0.05, 8, 6), mat('#ffd166', { emissive: '#ffd166', emissiveIntensity: 0.25 }), 0, 0.10, 0.22);
    } else if(id === 'flower_lei'){
      var band = addPart(g, new T.TorusGeometry(0.22, 0.035, 8, 18), mat('#52b788'), 0, 0.03, 0, Math.PI / 2, 0, 0);
      void band;
      for(var i = 0; i < 6; i++){
        var a = (i / 6) * Math.PI * 2;
        addPart(g, new T.SphereGeometry(0.06, 8, 6), mat(i % 2 ? '#ffb3c6' : '#ffe66d'), Math.cos(a) * 0.22, 0.055, Math.sin(a) * 0.22);
      }
    } else if(id === 'bistro_beret'){
      var dome = addPart(g, new T.SphereGeometry(0.23, 14, 10), mat('#e63946'), 0, 0.07, 0);
      dome.scale.set(1.15, 0.48, 1.15);
      addPart(g, new T.CylinderGeometry(0.02, 0.02, 0.07, 6), mat('#6d2e46'), 0, 0.17, 0);
    } else if(id === 'pearl_crown'){
      addPart(g, new T.TorusGeometry(0.21, 0.032, 8, 18), mat('#f4d58d', { emissive: '#ffd166', emissiveIntensity: 0.2 }), 0, 0.035, 0, Math.PI / 2, 0, 0);
      for(var p = 0; p < 5; p++){
        var pa = (p / 5) * Math.PI * 2;
        addPart(g, new T.SphereGeometry(0.048, 8, 6), mat('#fffdf9', { emissive: '#bde0fe', emissiveIntensity: 0.3 }), Math.cos(pa) * 0.21, 0.075, Math.sin(pa) * 0.21);
      }
    } else if(id === 'star_beret'){
      var cap = addPart(g, new T.SphereGeometry(0.22, 14, 10), mat('#2b2d42'), 0, 0.07, 0);
      cap.scale.set(1.12, 0.52, 1.12);
      addPart(g, new T.OctahedronGeometry(0.075, 0), mat('#ffd166', { emissive: '#ffd166', emissiveIntensity: 0.45 }), 0, 0.16, 0.04);
    } else {
      return null;
    }
    return mergeGroupByMaterial(g);
  }

  function mountHatOnSlot(slot, hatId, scaleBoost){
    if(!slot || !root.THREE) return false;
    for(var i = slot.children.length - 1; i >= 0; i--){
      var ch = slot.children[i];
      if(ch.userData && (ch.userData.ccHatId || ch.userData.isCustomizerHat)){
        slot.remove(ch);
        disposeGroup(ch);
      } else if(!hatId){
        slot.remove(ch);
        disposeGroup(ch);
      }
    }
    if(!hatId) return false;
    var hat = buildHatMesh(hatId);
    if(!hat) return false;
    hat.userData.isCustomizerHat = true;
    var k = ((slot.userData && slot.userData.size) || 0.34) / 0.34 * (scaleBoost || 1.45);
    hat.scale.setScalar(k);
    slot.add(hat);
    if(root.HeroPropsLoader && typeof root.HeroPropsLoader.upgradeAnchor === 'function'){
      var glbScale = (scaleBoost && scaleBoost < 1) ? 1.15 : 0.62;
      root.HeroPropsLoader.upgradeAnchor(hat, normalizeHatId(hatId), { scale: glbScale });
    }
    return true;
  }

  function applyHats(view){
    if(!view || !root.THREE) return;
    var ws = root.WorldState && typeof root.WorldState.get === 'function' ? root.WorldState.get() : null;
    var shellyHat = ws && ws.cosmetics ? ws.cosmetics.shellyHat : null;
    var kikoHat = ws && ws.cosmetics ? ws.cosmetics.kikoHat : null;
    if(!shellyHat && typeof reefBoard === 'function'){
      var rb = reefBoard();
      if(rb && rb.jamboree && rb.jamboree.cosmetic) shellyHat = rb.jamboree.cosmetic;
    }
    var guideSlot = view.guide && view.guide.userData && view.guide.userData.parts && view.guide.userData.parts.hat;
    if(guideSlot) mountHatOnSlot(guideSlot, shellyHat, 1.45);
    var crabSlot = view.crab && view.crab.userData && view.crab.userData.parts && view.crab.userData.parts.hat;
    if(crabSlot) mountHatOnSlot(crabSlot, kikoHat, 0.55);
  }

  function syncIfNeeded(view){
    if(!view || !root.WorldState || typeof root.WorldState.get !== 'function') return;
    var ws = root.WorldState.get();
    var sh = ws && ws.cosmetics ? ws.cosmetics.shellyHat : null;
    var kh = ws && ws.cosmetics ? ws.cosmetics.kikoHat : null;
    var gSlot = view.guide && view.guide.userData && view.guide.userData.parts && view.guide.userData.parts.hat;
    var cSlot = view.crab && view.crab.userData && view.crab.userData.parts && view.crab.userData.parts.hat;
    var gHas = !!(gSlot && gSlot.children && gSlot.children.some(function(c){ return c.userData && c.userData.isCustomizerHat; }));
    var cHas = !!(cSlot && cSlot.children && cSlot.children.some(function(c){ return c.userData && c.userData.isCustomizerHat; }));
    if((sh && gSlot && !gHas) || (kh && cSlot && !cHas)){
      applyHats(view);
    }
  }

  function buildDecorMesh(id){
    var T = root.THREE;
    if(!T) return null;
    var g = new T.Group();
    g.userData.ccDecorId = id;
    // Grounded stone/driftwood pedestal base seated at y = 0..0.28
    addPart(g, new T.CylinderGeometry(0.40, 0.48, 0.28, 12), mat('#8d7b68'), 0, 0.14, 0);
    addPart(g, new T.CylinderGeometry(0.42, 0.42, 0.05, 12), mat('#d5c7b2'), 0, 0.28, 0);

    if(id === 'teacup_statue'){
      addPart(g, new T.CylinderGeometry(0.28, 0.22, 0.06, 12), mat('#fff8e8'), 0, 0.34, 0);
      addPart(g, new T.CylinderGeometry(0.20, 0.15, 0.24, 12), mat('#48cae4'), 0, 0.48, 0);
      addPart(g, new T.TorusGeometry(0.09, 0.025, 6, 12), mat('#ffd166'), 0.20, 0.48, 0);
      addPart(g, new T.SphereGeometry(0.06, 8, 6), mat('#ffffff', { transparent: true, opacity: 0.75 }), 0, 0.72, 0);
    } else if(id === 'mini_lighthouse'){
      addPart(g, new T.CylinderGeometry(0.16, 0.24, 0.56, 12), mat('#fffcf4'), 0, 0.58, 0);
      addPart(g, new T.CylinderGeometry(0.19, 0.21, 0.16, 12), mat('#e63946'), 0, 0.52, 0);
      addPart(g, new T.CylinderGeometry(0.17, 0.17, 0.14, 10), mat('#ffd166', { emissive: '#ffd166', emissiveIntensity: 0.65 }), 0, 0.92, 0);
      addPart(g, new T.ConeGeometry(0.20, 0.18, 10), mat('#e63946'), 0, 1.07, 0);
    } else if(id === 'origami_boat'){
      addPart(g, new T.BoxGeometry(0.54, 0.14, 0.26), mat('#f4f1de'), 0, 0.38, 0);
      addPart(g, new T.ConeGeometry(0.20, 0.46, 4), mat('#ff7b89'), 0, 0.68, 0, 0, Math.PI / 4, 0);
    } else if(id === 'crystal_chime'){
      addPart(g, new T.CylinderGeometry(0.04, 0.04, 0.62, 8), mat('#52b788'), -0.18, 0.60, 0);
      addPart(g, new T.CylinderGeometry(0.04, 0.04, 0.62, 8), mat('#52b788'), 0.18, 0.60, 0);
      addPart(g, new T.BoxGeometry(0.48, 0.05, 0.06), mat('#40916c'), 0, 0.91, 0);
      [-0.12, 0, 0.12].forEach(function(cx, idx){
        addPart(g, new T.OctahedronGeometry(0.09, 0), mat(idx === 1 ? '#7ef5e8' : '#a5b4fc', { emissive: '#48cae4', emissiveIntensity: 0.5 }), cx, 0.66 - (idx === 1 ? 0.08 : 0), 0);
      });
    } else if(id === 'coral_lantern'){
      addPart(g, new T.CylinderGeometry(0.06, 0.08, 0.48, 8), mat('#6c584c'), 0, 0.54, 0);
      addPart(g, new T.CylinderGeometry(0.18, 0.18, 0.28, 10), mat('#ff7b89', { emissive: '#ff9f43', emissiveIntensity: 0.65 }), 0, 0.86, 0);
      addPart(g, new T.ConeGeometry(0.24, 0.14, 10), mat('#1d3557'), 0, 1.06, 0);
    } else if(id === 'pearl_fountain'){
      addPart(g, new T.CylinderGeometry(0.32, 0.22, 0.16, 12), mat('#f8edeb'), 0, 0.39, 0);
      addPart(g, new T.CylinderGeometry(0.27, 0.27, 0.04, 12), mat('#48cae4', { emissive: '#2ec4b6', emissiveIntensity: 0.3 }), 0, 0.48, 0);
      addPart(g, new T.SphereGeometry(0.11, 10, 8), mat('#fffdf9', { emissive: '#ffd166', emissiveIntensity: 0.4 }), 0, 0.60, 0);
    }
    return mergeGroupByMaterial(g);
  }

  function resolveClearAnchor(idx, spaces){
    var base = SHORE_ANCHORS[idx % SHORE_ANCHORS.length];
    var x = base.x, z = base.z;
    if(!Array.isArray(spaces) || !spaces.length) return { x: x, z: z, rot: base.rot };
    for(var step = 0; step < 6; step++){
      var tooClose = false;
      for(var i = 0; i < spaces.length; i++){
        var dx = x - spaces[i].x;
        var dz = z - spaces[i].z;
        if(Math.hypot(dx, dz) < 2.2){
          tooClose = true;
          break;
        }
      }
      if(!tooClose) break;
      var len = Math.hypot(x, z) || 1;
      x += (x / len) * 1.1;
      z += (z / len) * 1.1;
    }
    return { x: x, z: z, rot: base.rot };
  }

  function syncDecor(view){
    if(!view || !view.scene || !root.THREE) return;
    var rid = view.region && view.region.id ? view.region.id : 'cove';
    if(rid !== 'cove' && rid !== 'lagoon') return;
    if(view._ccDecorGroup){
      if(view._ccDecorGroup.parent) view._ccDecorGroup.parent.remove(view._ccDecorGroup);
      disposeGroup(view._ccDecorGroup);
      view._ccDecorGroup = null;
    }
    if(rid === 'lagoon'){
      if(root.HeroPropsLoader && typeof root.HeroPropsLoader.upgradeAnchor === 'function'){
        var lGrp = new root.THREE.Group();
        lGrp.name = 'LagoonBookshelf';
        var shelfAnchor = new root.THREE.Group();
        var sp0 = view.spaces && view.spaces[0];
        var lx = (sp0 ? sp0.x : 0) - 2.9, lz = (sp0 ? sp0.z : 0) - 3.6;
        if(Array.isArray(view.spaces)){
          for(var st = 0; st < 6; st++){
            var close = view.spaces.some(function(s){ return Math.hypot(lx - s.x, lz - s.z) < 2.2; });
            if(!close) break;
            lx -= 0.7; lz -= 0.6;
          }
        }
        var lSy = (typeof reef3dSurfaceY === 'function') ? reef3dSurfaceY(lx, lz) : 0;
        if(!isFinite(lSy)) lSy = 0;
        shelfAnchor.position.set(lx, Math.max(0, lSy), lz);
        shelfAnchor.rotation.y = 0.45;
        lGrp.add(shelfAnchor);
        view.scene.add(lGrp);
        view._ccDecorGroup = lGrp;
        root.HeroPropsLoader.upgradeAnchor(shelfAnchor, 'bookshelf', { scale: 1.05 });
      }
      return;
    }
    var ws = root.WorldState && typeof root.WorldState.get === 'function' ? root.WorldState.get() : null;
    var items = ws && Array.isArray(ws.homeIsland) ? ws.homeIsland : [];
    if(!items.length) return;

    var grp = new root.THREE.Group();
    grp.name = 'CoveCustomizerDecor';
    items.forEach(function(entry, idx){
      var id = typeof entry === 'string' ? entry : (entry && entry.id);
      if(!id) return;
      var mesh = buildDecorMesh(id);
      if(!mesh) return;
      var pt = resolveClearAnchor(idx, view.spaces);
      var sy = (typeof reef3dSurfaceY === 'function') ? reef3dSurfaceY(pt.x, pt.z) : 0;
      if(!isFinite(sy)) sy = 0;
      mesh.position.set(pt.x, Math.max(0, sy), pt.z);
      mesh.rotation.y = pt.rot || 0;
      grp.add(mesh);
      if(root.HeroPropsLoader && typeof root.HeroPropsLoader.upgradeAnchor === 'function'){
        root.HeroPropsLoader.upgradeAnchor(mesh, id, { scale: 0.92 });
      }
    });
    view.scene.add(grp);
    view._ccDecorGroup = grp;
  }

  function applyMasteryFestival(view){
    if(!view || !view.scene) return;
    var mastered = 0;
    try {
      if(typeof Learner !== 'undefined' && Learner && typeof Learner.summary === 'function'){
        mastered = Learner.summary().mastered || 0;
      }
    } catch(e){}
    var ws = root.WorldState && typeof root.WorldState.get === 'function' ? root.WorldState.get() : null;
    var active = mastered >= 5 || (ws && ws.festivalCount > 0);
    if(!active) return;
    view.scene.traverse(function(o){
      if(o.isMesh && o.material && o.material.emissive && o.userData && o.userData.isLantern){
        o.material.emissiveIntensity = Math.max(o.material.emissiveIntensity || 0, 0.72);
      }
    });
  }

  function isHatUnlocked(id, ws){
    var h = HATS.find(function(x){ return x.id === id; });
    if(h && h.defaultUnlocked) return true;
    return ws && ws.cosmetics && Array.isArray(ws.cosmetics.unlocked) && ws.cosmetics.unlocked.indexOf(id) >= 0;
  }

  function isDecorUnlocked(id, ws){
    var d = DECOR_ITEMS.find(function(x){ return x.id === id; });
    if(d && d.defaultUnlocked) return true;
    return ws && Array.isArray(ws.trophies) && ws.trophies.indexOf(id) >= 0;
  }

  function spendShells(view, cost){
    if(!(cost > 0)) return true;
    var b = typeof reefBoard === 'function' ? reefBoard() : null;
    if(!b || (b.shells || 0) < cost) return false;
    if(typeof reef3dShells === 'function' && view && view.wrap){
      reef3dShells(view, -cost, 'customizer');
    } else {
      b.shells -= cost;
      if(typeof reefBoardSave === 'function') reefBoardSave();
    }
    return true;
  }

  function closeStudio(){
    if(activeStudio && activeStudio.parentNode){
      activeStudio.parentNode.removeChild(activeStudio);
    }
    activeStudio = null;
  }

  function openStudio(view, initialTab){
    if(typeof document === 'undefined') return null;
    closeStudio();
    document.querySelectorAll('.r3-menu.open').forEach(function(n){ n.remove(); });
    var mount = (view && view.wrap) ? view.wrap : document.body;
    if(!mount) return null;

    var tab = (initialTab === 'kiko' || initialTab === 'decor') ? initialTab : 'shelly';
    var msg = '';

    var modal = document.createElement('div');
    modal.className = 'cc-studio-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Wardrobe and Decor Studio');
    modal.innerHTML = '<div class="cc-studio-card"></div>';
    modal.addEventListener('pointerdown', function(e){ e.stopPropagation(); });
    modal.addEventListener('click', function(e){
      e.stopPropagation();
      if(e.target === modal) closeStudio();
    });
    modal.addEventListener('keydown', function(e){
      if(e.key === 'Escape'){ e.preventDefault(); closeStudio(); }
    });
    mount.appendChild(modal);
    activeStudio = modal;

    function render(){
      var card = modal.querySelector('.cc-studio-card');
      if(!card) return;
      var ws = root.WorldState && typeof root.WorldState.get === 'function'
        ? root.WorldState.get()
        : { cosmetics: { shellyHat: null, kikoHat: null, unlocked: [] }, homeIsland: [], trophies: [] };
      var shells = (typeof reefBoard === 'function' && reefBoard()) ? (reefBoard().shells || 0) : 0;

      var head = '<div class="cc-studio-head">' +
        '<div><h3>🎨 Wardrobe &amp; Cove Studio</h3><small class="cc-studio-sub">Tap Korean words to save · 🐚 ' + shells + '</small></div>' +
        '<button type="button" class="cc-studio-x" data-cs-close aria-label="Close">✕</button>' +
      '</div>';

      var tabs = '<div class="cc-studio-tabs" role="tablist">' +
        '<button type="button" class="cc-studio-tab' + (tab === 'shelly' ? ' on' : '') + '" data-cs-tab="shelly">🐢 Shelly Hats</button>' +
        '<button type="button" class="cc-studio-tab' + (tab === 'kiko' ? ' on' : '') + '" data-cs-tab="kiko">🦀 Kiko Hats</button>' +
        '<button type="button" class="cc-studio-tab' + (tab === 'decor' ? ' on' : '') + '" data-cs-tab="decor">🏝️ Cove Decor</button>' +
      '</div>';

      var gridHtml = '';
      if(tab === 'decor'){
        var placedIds = (ws.homeIsland || []).map(function(x){ return typeof x === 'string' ? x : x.id; });
        gridHtml = '<div class="cc-studio-grid">' + DECOR_ITEMS.map(function(d){
          var unlocked = isDecorUnlocked(d.id, ws);
          var placed = placedIds.indexOf(d.id) >= 0;
          var btnCls = placed ? 'good' : (unlocked ? 'main' : '');
          var btnLabel = placed ? 'Placed ✓' : (unlocked ? 'Place' : ('Unlock ' + d.cost + '🐚'));
          return '<div class="cc-studio-item' + (placed ? ' active' : '') + '">' +
            '<div class="cc-studio-top"><span>' + d.emoji + '</span><b>' + escHtml(d.name) + '</b></div>' +
            '<div class="cc-studio-ko">' + renderKo(d.ko, d.gloss) + '</div>' +
            '<button type="button" class="cc-studio-btn ' + btnCls + '" data-cs-decor="' + d.id + '">' + btnLabel + '</button>' +
          '</div>';
        }).join('') + '</div>';
      } else {
        var targetKey = tab === 'kiko' ? 'kikoHat' : 'shellyHat';
        var equipped = normalizeHatId(ws.cosmetics && ws.cosmetics[targetKey]);
        gridHtml = '<div class="cc-studio-grid">' + HATS.map(function(h){
          var unlocked = isHatUnlocked(h.id, ws);
          var isEq = equipped === h.id;
          var btnCls = isEq ? 'good' : (unlocked ? 'main' : '');
          var btnLabel = isEq ? 'Wearing ✓' : (unlocked ? 'Wear' : ('Unlock ' + h.cost + '🐚'));
          return '<div class="cc-studio-item' + (isEq ? ' active' : '') + '">' +
            '<div class="cc-studio-top"><span>' + h.emoji + '</span><b>' + escHtml(h.name) + '</b></div>' +
            '<div class="cc-studio-ko">' + renderKo(h.ko, h.gloss) + '</div>' +
            '<button type="button" class="cc-studio-btn ' + btnCls + '" data-cs-hat="' + h.id + '">' + btnLabel + '</button>' +
          '</div>';
        }).join('') + '</div>';
      }

      card.innerHTML = head + tabs + (msg ? '<div class="cc-studio-msg">' + escHtml(msg) + '</div>' : '') + gridHtml;
    }

    modal.addEventListener('click', function(e){
      if(e.target.closest('[data-cs-close]')){ closeStudio(); return; }
      var tBtn = e.target.closest('[data-cs-tab]');
      if(tBtn){ tab = tBtn.dataset.csTab; msg = ''; render(); return; }

      var hBtn = e.target.closest('[data-cs-hat]');
      if(hBtn && root.WorldState){
        var hid = hBtn.dataset.csHat;
        var ws = root.WorldState.get();
        var hatMeta = HATS.find(function(x){ return x.id === hid; });
        if(!isHatUnlocked(hid, ws)){
          if(!spendShells(view, hatMeta ? hatMeta.cost : 12)){
            msg = 'Need ' + (hatMeta ? hatMeta.cost : 12) + ' 🐚 to unlock!';
            render(); return;
          }
          root.WorldState.unlockCosmetic(hid);
        }
        var targetKey = tab === 'kiko' ? 'kikoHat' : 'shellyHat';
        var cur = normalizeHatId(ws.cosmetics && ws.cosmetics[targetKey]);
        root.WorldState.equipCosmetic(targetKey, cur === hid ? null : hid);
        applyHats(view);
        msg = cur === hid ? 'Hat removed.' : ('Equipped ' + (hatMeta ? hatMeta.name : hid) + '!');
        render(); return;
      }

      var dBtn = e.target.closest('[data-cs-decor]');
      if(dBtn && root.WorldState){
        var did = dBtn.dataset.csDecor;
        var wsD = root.WorldState.get();
        var dMeta = DECOR_ITEMS.find(function(x){ return x.id === did; });
        if(!isDecorUnlocked(did, wsD)){
          if(!spendShells(view, dMeta ? dMeta.cost : 14)){
            msg = 'Need ' + (dMeta ? dMeta.cost : 14) + ' 🐚 to unlock!';
            render(); return;
          }
          root.WorldState.unlockTrophy(did);
        }
        var idx = -1;
        for(var i = 0; i < (wsD.homeIsland || []).length; i++){
          var xid = typeof wsD.homeIsland[i] === 'string' ? wsD.homeIsland[i] : wsD.homeIsland[i].id;
          if(xid === did){ idx = i; break; }
        }
        if(idx >= 0){
          root.WorldState.removeDecor(idx);
          msg = 'Removed from shore.';
        } else {
          var anchor = resolveClearAnchor((wsD.homeIsland || []).length, view && view.spaces);
          root.WorldState.placeDecor({ id: did, x: anchor.x, z: anchor.z, rot: anchor.rot });
          msg = 'Placed ' + (dMeta ? dMeta.name : did) + ' on Coral Cove!';
        }
        syncDecor(view);
        render(); return;
      }
    });

    render();
    return modal;
  }

  function dispose(view){
    closeStudio();
    if(view && view._ccDecorGroup){
      if(view._ccDecorGroup.parent) view._ccDecorGroup.parent.remove(view._ccDecorGroup);
      disposeGroup(view._ccDecorGroup);
      view._ccDecorGroup = null;
    }
  }

  root.CoveCustomizer = {
    HATS: HATS,
    DECOR_ITEMS: DECOR_ITEMS,
    normalizeHatId: normalizeHatId,
    buildHatMesh: buildHatMesh,
    buildDecorMesh: buildDecorMesh,
    resolveClearAnchor: resolveClearAnchor,
    applyHats: applyHats,
    syncIfNeeded: syncIfNeeded,
    syncDecor: syncDecor,
    applyMasteryFestival: applyMasteryFestival,
    openStudio: openStudio,
    closeStudio: closeStudio,
    dispose: dispose
  };
})();
