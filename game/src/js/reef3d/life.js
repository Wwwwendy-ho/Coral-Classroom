  /* ---------- Life on the board: little touches that make the reef feel alive ----------
     · a beam of light over the next deck (it stands with the floating star), with motes drifting up it
     · while she waits for you to roll, three small lights orbit her, each trailing a comet tail
     · finishing a deck: a victory dance and a burst of confetti
     · when nobody touches the screen for a while, the camera drifts gently, like a slow breath
     · the first time the board opens in a visit, the camera swoops down from high above onto her
     All of it is a handful of glow sprites and one instanced confetti draw, so it costs almost nothing.
     Calm Motion keeps the beam (still) and skips the rest. */

  // victory dance: hop to one side, hop to the other, then a big spinning jump, a bounce and a wave
  REEF3D_EMOTES.dance = { dur: 2900, pose: function(p, q){
    var a = reef3dSeg(p, 0, .22), b = reef3dSeg(p, .22, .44), j = reef3dSeg(p, .48, .8), l = reef3dSeg(p, .8, .9), w = reef3dSeg(p, .84, 1);
    q.y = .55 * reef3dBounce(a) + .55 * reef3dBounce(b) + 1.6 * reef3dBounce(j);
    q.rz = .38 * reef3dBounce(a) - .38 * reef3dBounce(b);
    q.ry = -.55 * reef3dBounce(a) + .55 * reef3dBounce(b) + Math.PI * 2 * reef3dEase(j);
    q.sy = 1 - .2 * reef3dBounce(reef3dSeg(p, .44, .5)) + .2 * reef3dBounce(j) - .26 * reef3dBounce(l);
    q.flap = (a > 0 && a < 1) || (b > 0 && b < 1) || (j > 0 && j < 1) ? 1 : 0; q.wave = w > 0 && w < 1 ? 1 : 0;
    q.face = reef3dEase(reef3dSeg(p, .82, .9)); q.eyes = .4;
  } };

  function reef3dGlowMat(col, op){ var THREE = window.THREE; return new THREE.SpriteMaterial({ map: reef3dBlobTex(true), color: col, transparent: true, opacity: op, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }); }
  function reef3dLifeBuild(view){
    var THREE = window.THREE, night = view.night, L = view.life = { orb: 0 };
    // the beam: two crossed soft-feathered ribbon pairs (outer glow and bright core), fading at edges and ends
    var c = document.createElement('canvas'); c.width = 64; c.height = 128; var g = c.getContext('2d');
    var img = g.createImageData(64, 128), d = img.data;
    for(var iy = 0; iy < 128; iy++){
      var v = 1 - iy / 127;
      var vert = v < 0.14 ? (v / 0.14) : Math.max(0, 1 - (v - 0.14) / 0.74);
      for(var ix = 0; ix < 64; ix++){
        var u = ix / 63;
        var horiz = Math.pow(Math.sin(Math.PI * u), 2.2);
        var alpha = Math.min(1, horiz * vert);
        var idx = (iy * 64 + ix) * 4;
        d[idx] = 255; d[idx + 1] = 255; d[idx + 2] = 255; d[idx + 3] = Math.round(alpha * 255);
      }
    }
    g.putImageData(img, 0, 0);
    var tex = new THREE.CanvasTexture(c), col = night ? '#ffd98a' : '#fff0b8';
    var bm = function(op){ return new THREE.MeshBasicMaterial({ map: tex, color: col, transparent: true, opacity: op, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false }); };
    var outerMat = bm(night ? .24 : .16), coreMat = bm(night ? .38 : .26);
    var beam = new THREE.Group();
    var outer = new THREE.Group(); outer.position.y = 5.25;
    var core = new THREE.Group(); core.position.y = 5.25;
    var outerGeo = new THREE.PlaneGeometry(2.6, 10.5), coreGeo = new THREE.PlaneGeometry(1.0, 10.5);
    [0, Math.PI / 2].forEach(function(ry){
      var om = new THREE.Mesh(outerGeo, outerMat); om.rotation.y = ry; om.raycast = function(){}; outer.add(om);
      var cm = new THREE.Mesh(coreGeo, coreMat); cm.rotation.y = ry; cm.raycast = function(){}; core.add(cm);
    });
    var pool = new THREE.Sprite(reef3dGlowMat(col, night ? .7 : .45)); pool.scale.set(4.2, 4.2, 1); pool.position.y = .3;
    pool.raycast = function(){};
    beam.add(outer, core, pool); beam.visible = false;
    L.outerMat = outerMat; L.coreMat = coreMat;
    L.motes = [];
    for(var i = 0; i < 9; i++){ var s = new THREE.Sprite(reef3dGlowMat(col, 0)); s.scale.setScalar(.32); s.userData = { ph: i / 9, a: i * 2.4, r: .3 + (i % 3) * .3 }; beam.add(s); L.motes.push(s); }
    view.scene.add(beam); L.beam = beam; L.outer = outer; L.core = core;
    // orbiting lights, each with a comet tail (its last few positions, smaller and fainter)
    // (adding light shows at night; on bright sand by day they're painted warm gold so they still stand out)
    var oc = night ? '#8ff5df' : '#ffc53d', om = function(){ var m = reef3dGlowMat(oc, 0); if(!night) m.blending = THREE.NormalBlending; return m; };
    L.orbs = [0, 1, 2].map(function(k){
      var head = new THREE.Sprite(om()); head.scale.setScalar(night ? .55 : .85); view.scene.add(head);
      var tail = []; for(var j = 0; j < 12; j++){ var t = new THREE.Sprite(om()); t.scale.setScalar((night ? .42 : .62) * (1 - j / 13)); view.scene.add(t); tail.push(t); }
      return { head: head, tail: tail, hist: [], tilt: [.5, -.6, .15][k], spin: [2.1, -1.7, 2.6][k], ph: k * 2.1, r: [1.3, 1.5, 1.15][k] };
    });
  }
  function reef3dLifeFrame(view, now, t, dt, calm){
    var L = view.life; if(!L) return;
    // the beam stands wherever the floating star is
    var st = view.nextStar, on = !!(st && st.visible);
    L.beam.visible = on;
    if(on){
      var x = st.position.x, z = st.position.z; L.beam.position.set(x, view.groundY(x, z), z);
      var pulse = (calm ? 1 : .85 + .15 * Math.sin(t * 2.2)) * Math.max(.3, Math.min(1, (Math.hypot(view.cam.position.x - x, view.cam.position.z - z) - 6) / 10));   // softer up close, so it never blinds the view
      L.outerMat.opacity = (view.night ? .24 : .16) * pulse; L.coreMat.opacity = (view.night ? .38 : .26) * pulse;
      L.outer.rotation.y = t * .3;
      L.motes.forEach(function(m){
        var u = calm ? m.userData.ph : (m.userData.ph + t * .12) % 1, a = m.userData.a + t * .8;
        m.position.set(Math.cos(a) * m.userData.r, .4 + u * 8, Math.sin(a) * m.userData.r);
        m.material.opacity = calm ? 0 : Math.sin(u * Math.PI) * .8;
      });
    }
    // the orbiting lights come in while the dice waits for a tap, and fade away when she sets off
    var want = !calm && view.dice && view.dice.rolling && !view.moving && !view.zoomNow ? 1 : 0;   // (the die spins until it's tapped)
    L.orb += (want - L.orb) * Math.min(1, dt * 3);
    var g = view.guide.position, cy = g.y + 1.25;
    L.orbs.forEach(function(o){
      var vis = L.orb > .01;
      o.head.visible = vis; o.tail.forEach(function(s){ s.visible = vis; });
      if(!vis){ o.hist.length = 0; return; }
      var a = o.ph + t * o.spin, px = Math.cos(a) * o.r, pz = Math.sin(a) * o.r, py = Math.sin(a) * o.tilt * o.r;
      var p = { x: g.x + px, y: cy + py + Math.sin(t * 1.3 + o.ph) * .15, z: g.z + pz };
      o.head.position.set(p.x, p.y, p.z); o.head.material.opacity = .95 * L.orb;
      o.hist.unshift(p); if(o.hist.length > 24) o.hist.length = 24;
      o.tail.forEach(function(s, j){ var h = o.hist[Math.min(o.hist.length - 1, j * 2 + 1)]; s.position.set(h.x, h.y, h.z); s.material.opacity = .7 * (1 - j / 12) * L.orb; });
    });
  }

  // A burst of confetti from where she stands: paper bits flutter as they fall. One instanced draw.
  function reef3dConfetti(view){
    if(reefCalm()) return;
    var THREE = window.THREE, N = 130, g = view.guide.position;
    var mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(.26, .15), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, fog: false }), N);
    mesh.frustumCulled = false; mesh.raycast = function(){};
    var cols = ['#ff7a6b', '#ffd25a', '#4fd1c5', '#ff9ed2', '#a98bff', '#7be07b', '#ffffff'].map(function(c){ return new THREE.Color(c); });
    var bits = [];
    for(var i = 0; i < N; i++){
      var a = Math.random() * Math.PI * 2, sp = 1.5 + Math.random() * 3.2;
      bits.push({ v: new THREE.Vector3(Math.cos(a) * sp * .6, 6 + Math.random() * 5, Math.sin(a) * sp * .6), r: new THREE.Euler(Math.random() * 6, Math.random() * 6, Math.random() * 6), w: new THREE.Vector3(4 + Math.random() * 8, 3 + Math.random() * 6, 2 + Math.random() * 5), ph: Math.random() * 6 });
      mesh.setColorAt(i, cols[i % cols.length]);
    }
    if(mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    view.scene.add(mesh);
    var m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), pos = new THREE.Vector3(), sc = new THREE.Vector3(1, 1, 1), y0 = g.y + 1.2;
    view.fx.push({ t0: performance.now(), dur: 3800,
      step: function(p){
        var tt = p * 3.8;
        bits.forEach(function(b, i){
          // up fast, then air drag takes over and they flutter down, swaying
          var up = b.v.y * (1 - Math.exp(-tt * 2.2)) / 2.2 - .35 * tt * tt - .55 * Math.max(0, tt - .6);   // paper falls slowly: drag wins over gravity
          pos.set(g.x + b.v.x * (1 - Math.exp(-tt * 1.5)) / 1.5 + Math.sin(tt * 3 + b.ph) * .35, y0 + up, g.z + b.v.z * (1 - Math.exp(-tt * 1.5)) / 1.5 + Math.cos(tt * 2.5 + b.ph) * .25);
          q.setFromEuler(new THREE.Euler(b.r.x + tt * b.w.x, b.r.y + tt * b.w.y, b.r.z + tt * b.w.z));
          sc.setScalar(up < -1 ? 0 : p > .82 ? 1 - (p - .82) / .18 : 1);
          m4.compose(pos, q, sc); mesh.setMatrixAt(i, m4);
        });
        mesh.instanceMatrix.needsUpdate = true;
      },
      end: function(){ view.scene.remove(mesh); mesh.geometry.dispose(); mesh.material.dispose(); } });
  }
  function reef3dCelebrate(view){ reef3dEmote(view, 'dance'); reef3dConfetti(view); }

  /* ---------- Mario Party-Style Cinematic Letterbox + Region Title Banner + Tile-to-Tile Crane ---------- */
  var R3_CINE_META = {
    cove:     { title: 'Coral Cove',     nightTitle: 'Midnight Reef', icon: 'map',        sub: 'Sunlit Coral Kingdom',            nightSub: 'Bioluminescent Reef Kingdom' },
    town:     { title: 'Harbor Town',    nightTitle: 'Harbor Town',   icon: 'talk',       sub: 'Hillside Bay & Market Streets',   nightSub: 'Lantern-Lit Harbor Bay' },
    lagoon:   { title: 'Story Lagoon',   nightTitle: 'Story Lagoon',  icon: 'story',      sub: 'Emerald Valley of Waterfalls',    nightSub: 'Firefly Reed Sanctuary' },
    caves:    { title: 'Echo Caves',     nightTitle: 'Echo Caves',    icon: 'mic',        sub: 'Crystalline Sea-Cliff Grotto',    nightSub: 'Resonant Starlight Cavern' },
    patterns: { title: 'Pattern Pier',   nightTitle: 'Pattern Pier',  icon: 'sentence',   sub: 'Painted Seaside Boardwalk',       nightSub: 'Twilight Carnival Jetty' },
    beach:    { title: 'Bottle Beach',   nightTitle: 'Bottle Beach',  icon: 'bottle',     sub: 'Inside the Giant Sea-Glass Bottle', nightSub: 'Moonlit Bottle Cove' },
    light:    { title: 'The Lighthouse', nightTitle: 'The Lighthouse',icon: 'lighthouse', sub: 'Grand Coastal Cliffside Spire',   nightSub: 'Storm-Lit Fresnel Rotunda' },
    captain:  { title: "Captain's Deck", nightTitle: "Captain's Deck",icon: 'anchor',     sub: 'Flagship of the Archipelago',     nightSub: 'Candlelit Captain’s Cabin' }
  };
  function reef3dCineOverlayShow(view, rid, showBanner){
    if(!view || !view.wrap) return null;
    reef3dCineOverlayHide(view, true);
    var night = !!view.night;
    var meta = R3_CINE_META[rid || 'cove'] || R3_CINE_META.cove;
    var el = document.createElement('div');
    el.className = 'r3-cine' + (night ? ' night' : '') + (showBanner ? ' has-banner' : ' bars-only');
    el.setAttribute('aria-hidden', 'true');
    var title = night ? (meta.nightTitle || meta.title) : meta.title;
    var sub = night ? (meta.nightSub || meta.sub) : meta.sub;
    var ic = typeof ccIcon === 'function' ? ccIcon(meta.icon || 'map') : '';
    el.innerHTML =
      '<div class="r3-cine-bar top"></div>' +
      '<div class="r3-cine-bar bot"></div>' +
      (showBanner
        ? '<div class="r3-cine-banner">' +
            '<span class="r3-cine-medallion">' + ic + '</span>' +
            '<div class="r3-cine-copy">' +
              '<span class="r3-cine-eyebrow">WELCOME TO</span>' +
              '<strong class="r3-cine-title">' + (typeof esc === 'function' ? esc(title) : title) + '</strong>' +
              '<span class="r3-cine-sub">' + (typeof esc === 'function' ? esc(sub) : sub) + '</span>' +
            '</div>' +
            '<span class="r3-cine-spark" aria-hidden="true">✦</span>' +
          '</div>'
        : '');
    view.wrap.appendChild(el);
    view.wrap.classList.add('r3-cine-active');
    if(document.body) document.body.classList.add('r3-cine-active');
    view._cineEl = el;
    // Allow quick graceful skip if player taps during an intro flyover (after first 450ms)
    if(showBanner){
      var skipFn = function(){
        if(view.flyIn && view.flyIn.t0 != null && performance.now() - view.flyIn.t0 > 450){
          view.flyIn.skipping = true;
        }
      };
      el.addEventListener('pointerdown', skipFn);
      view._cineSkip = skipFn;
    }
    requestAnimationFrame(function(){ if(el.isConnected) el.classList.add('in'); });
    return el;
  }
  function reef3dCineOverlayHide(view, immediate){
    if(!view) return;
    if(view.wrap) view.wrap.classList.remove('r3-cine-active');
    if(document.body) document.body.classList.remove('r3-cine-active');
    var el = view._cineEl;
    if(!el) return;
    view._cineEl = null;
    if(immediate){ try { el.remove(); } catch(e){} return; }
    el.classList.remove('in');
    el.classList.add('out');
    setTimeout(function(){ try { el.remove(); } catch(e){} }, 520);
  }

  /* Mario-Party Cinematic Tile-to-Tile Fast Travel (replaces jarring vertical zoom-out!).
     - The Lighthouse: sweeps on an interior helical crane inside the rotunda (zero wall clipping!).
     - Captain's Deck & Echo Caves: glides on an interior-clamped tracking dolly inside the room/vault!
     - Outdoor Islands: swoops on a banked low-altitude Mario-Party aerial crane with a golden star-comet! */
  function reef3dTileCinematicStart(view, targetIdx, onDone){
    var THREE = window.THREE;
    if(!view || !view.spaces || !view.spaces[targetIdx]){ if(onDone) onDone(); return; }
    var slow = window.__reefSlowMo || 1;
    var rid = view.region ? view.region.id : 'cove';
    var sFrom = view.spaces[view.at] || view.spaces[0];
    var sTo = view.spaces[targetIdx];
    var fromP = new THREE.Vector3(view.guide.position.x, view.guide.position.y || 0, view.guide.position.z);
    var toP = new THREE.Vector3(sTo.x, (sTo.y || 0) + .3, sTo.z);
    var dist = fromP.distanceTo(toP);
    var cam0 = view.cam.position.clone(), look0 = view.camLook.clone();
    // Compute exact destination follow camera ahead of time without visibly snapping yet
    var savedAt = view.at, savedPos = view.guide.position.clone(), savedRotY = view.guide.rotation.y;
    reef3dPlace(view, targetIdx);
    var cam1 = new THREE.Vector3(), look1 = new THREE.Vector3();
    reef3dCamTarget(view, cam1, look1);
    // Restore Shelly at origin briefly for takeoff anticipation burst, then carry her as a star-comet!
    reef3dPlace(view, savedAt);
    view.guide.position.copy(savedPos);
    view.guide.rotation.y = savedRotY;

    // Build a sparkling golden Mario-Party Star-Current Comet mesh & trail following the arc!
    var cometGrp = new THREE.Group();
    var haloTex = typeof reef3dBlobTex === 'function' ? reef3dBlobTex(true) : null;
    var core = new THREE.Mesh(
      new THREE.OctahedronGeometry(.42, 0),
      new THREE.MeshBasicMaterial({ color: '#fff3a0', fog: false })
    );
    var halo = new THREE.Sprite(new THREE.SpriteMaterial({
      map: haloTex, color: view.night ? '#8ffcf4' : '#ffd86b', transparent: true, opacity: .92,
      depthWrite: false, blending: THREE.AdditiveBlending, fog: false
    }));
    halo.scale.setScalar(2.6);
    cometGrp.add(core, halo);
    var trail = [];
    for(var ti = 0; ti < 10; ti++){
      var ts = new THREE.Sprite(new THREE.SpriteMaterial({
        map: haloTex, color: ti % 2 ? '#ffe074' : '#a8fff8', transparent: true, opacity: .75 * (1 - ti / 11),
        depthWrite: false, blending: THREE.AdditiveBlending, fog: false
      }));
      ts.scale.setScalar(1.25 * (1 - ti / 12));
      ts.position.copy(fromP);
      view.scene.add(ts);
      trail.push(ts);
    }
    cometGrp.position.copy(fromP);
    cometGrp.traverse(function(o){ o.raycast = function(){}; });
    view.scene.add(cometGrp);

    // Pre-compute board center for Lighthouse interior helix
    var b = view.spaces.bounds || { minX: -14, maxX: 14, minZ: -14, maxZ: 14 };
    var cx = (b.minX + b.maxX) * .5, cz = (b.minZ + b.maxZ) * .5;
    var dur = Math.round(Math.max(1350, Math.min(2250, 1200 + dist * 34)) * slow);
    view.moving = true; view.emote = null; view.zoomNow = 0; view.zoomAnim = null; view.zoomGoal = null;
    view.tileCinematic = {
      t0: performance.now(), dur: dur, rid: rid, targetIdx: targetIdx, targetSpace: sTo,
      fromP: fromP, toP: toP, cam0: cam0, look0: look0, cam1: cam1, look1: look1,
      cx: cx, cz: cz, dist: dist, comet: cometGrp, core: core, trail: trail, hist: [],
      landed: false, onDone: onDone || null, baseFov: view.cam.fov
    };
    if(typeof reef3dDiceBurst === 'function') reef3dDiceBurst(view, fromP);
    if(typeof reefTransitionSfx === 'function') reefTransitionSfx('warp');
    reef3dCineOverlayShow(view, rid, false);
  }
  function reef3dTileCinematicFrame(view, now){
    var tc = view.tileCinematic;
    if(!tc) return false;
    var THREE = window.THREE, cam = view.cam;
    var p = Math.min(1, Math.max(0, (now - tc.t0) / Math.max(1, tc.dur)));
    // Smooth quintic S-curve for cinema camera glide
    var e = p < .5 ? (16 * p * p * p * p * p) : (1 - Math.pow(-2 * p + 2, 5) * .5);
    var arc = Math.sin(p * Math.PI);
    var rid = tc.rid;

    // Hide Shelly mid-flight while she rides the glowing star-comet, then reveal her gracefully on landing!
    if(p > .10 && p < .88){
      view.guide.visible = false;
    } else {
      view.guide.visible = true;
    }
    if(p >= .84 && !tc.landed){
      tc.landed = true;
      reef3dPlace(view, tc.targetIdx);
      reef3dSavePosition(view, tc.targetIdx);
      view.camPos.copy(tc.cam1);
      view.camLook.copy(tc.look1);
      if(typeof reef3dHopLandingFx === 'function') reef3dHopLandingFx(view, tc.targetSpace);
      if(typeof reef3dDiceBurst === 'function') reef3dDiceBurst(view, tc.toP);
      if(typeof reefTransitionSfx === 'function') reefTransitionSfx('land');
    }

    // 1. Star-Comet position arcing cleanly from origin tile to destination tile
    var cometP = (view._tcComet || (view._tcComet = new THREE.Vector3()));
    if(rid === 'light'){
      // Spiral gracefully along the helical staircase path!
      var a0 = Math.atan2(tc.fromP.z - tc.cz, tc.fromP.x - tc.cx);
      var a1 = Math.atan2(tc.toP.z - tc.cz, tc.toP.x - tc.cx);
      var da = Math.atan2(Math.sin(a1 - a0), Math.cos(a1 - a0));
      var r0 = Math.hypot(tc.fromP.x - tc.cx, tc.fromP.z - tc.cz);
      var r1 = Math.hypot(tc.toP.x - tc.cx, tc.toP.z - tc.cz);
      var aCur = a0 + da * e, rCur = r0 + (r1 - r0) * e;
      cometP.set(tc.cx + Math.cos(aCur) * rCur, tc.fromP.y + (tc.toP.y - tc.fromP.y) * e + arc * 1.4, tc.cz + Math.sin(aCur) * rCur);
    } else {
      cometP.lerpVectors(tc.fromP, tc.toP, e);
      var liftC = rid === 'captain' ? 1.55 : rid === 'caves' ? 2.6 : Math.min(4.6, 2.2 + tc.dist * .10);
      cometP.y += arc * liftC;
    }
    tc.comet.position.copy(cometP);
    tc.comet.visible = p > .05 && p < .92;
    tc.core.rotation.y = now * .012;
    tc.core.rotation.x = now * .009;
    tc.hist.unshift(cometP.clone());
    if(tc.hist.length > 22) tc.hist.length = 22;
    for(var ti = 0; ti < tc.trail.length; ti++){
      var hp = tc.hist[Math.min(tc.hist.length - 1, ti * 2 + 1)] || cometP;
      tc.trail[ti].position.copy(hp);
      tc.trail[ti].visible = tc.comet.visible;
    }

    // 2. Interior-safe / Outdoor-sweeping Cinema Crane Camera
    var curP = (view._tcCam || (view._tcCam = new THREE.Vector3()));
    var curL = (view._tcLook || (view._tcLook = new THREE.Vector3()));
    if(rid === 'light'){
      // Strictly inside the circular rotunda (radius <= 13.5u, well inside rWall = 23u!)
      var ca0 = Math.atan2(tc.cam0.z - tc.cz, tc.cam0.x - tc.cx);
      var ca1 = Math.atan2(tc.cam1.z - tc.cz, tc.cam1.x - tc.cx);
      var cda = Math.atan2(Math.sin(ca1 - ca0), Math.cos(ca1 - ca0));
      var cr0 = Math.min(13.5, Math.hypot(tc.cam0.x - tc.cx, tc.cam0.z - tc.cz));
      var cr1 = Math.min(13.5, Math.hypot(tc.cam1.x - tc.cx, tc.cam1.z - tc.cz));
      var cr = (cr0 + (cr1 - cr0) * e) * (1 - arc * .22);
      var ca = ca0 + cda * e;
      var cy = tc.cam0.y + (tc.cam1.y - tc.cam0.y) * e + arc * 1.8;
      curP.set(tc.cx + Math.cos(ca) * cr, Math.min(26, Math.max(2.2, cy)), tc.cz + Math.sin(ca) * cr);
      curL.lerpVectors(tc.look0, tc.look1, e).lerp(cometP, arc * .45);
    } else if(rid === 'captain' || rid === 'caves'){
      // Strictly interior-clamped smooth tracking dolly inside Captain's Cabin / Echo Caves Vault
      curP.lerpVectors(tc.cam0, tc.cam1, e);
      var maxY = rid === 'captain' ? 3.9 : 8.2;
      curP.y = Math.min(maxY, curP.y + arc * (rid === 'captain' ? 0.9 : 2.2));
      curL.lerpVectors(tc.look0, tc.look1, e).lerp(cometP, arc * .48);
    } else {
      // Outdoor Islands: Dramatic banked low-altitude Mario-Party crane gliding smoothly over the scenery!
      curP.lerpVectors(tc.cam0, tc.cam1, e);
      var craneLift = Math.min(6.4, 3.6 + tc.dist * .12);
      curP.y += arc * craneLift;
      // Gentle cinematic lateral sweep toward the island center so the whole route sweeps past below
      curP.x += (tc.cx - curP.x) * arc * .22;
      curP.z += (tc.cz - curP.z) * arc * .22;
      curL.lerpVectors(tc.look0, tc.look1, e).lerp(cometP, arc * .52);
    }
    cam.position.copy(curP);
    cam.lookAt(curL);
    // Subtle dynamic FOV rush during mid-flight (+5.5 deg) settling smoothly back on arrival
    var wantFov = (tc.baseFov || 42) + arc * 5.2;
    if(Math.abs(cam.fov - wantFov) > .05){ cam.fov = wantFov; cam.updateProjectionMatrix(); }
    view.touchAt = now;

    if(p >= 1){
      // Clean up star-comet & hand control cleanly back to the player
      view.scene.remove(tc.comet);
      tc.trail.forEach(function(ts){ view.scene.remove(ts); ts.material.dispose(); });
      tc.core.geometry.dispose(); tc.core.material.dispose();
      cam.fov = tc.baseFov || 42; cam.updateProjectionMatrix();
      view.guide.visible = true;
      view.moving = false; view.dirty = true;
      view.camPos.copy(tc.cam1); view.camLook.copy(tc.look1);
      var doneCb = tc.onDone;
      view.tileCinematic = null;
      reef3dCineOverlayHide(view, false);
      reef3dEmote(view, 'hello');
      if(doneCb) doneCb();
    }
    return true;
  }

  /* The camera's extra moves. Called after the usual follow camera is placed (not while pinching to the map). */
  function reef3dCamLife(view, now, t, calm){
    var THREE = window.THREE, cam = view.cam;
    if(view.tileCinematic){
      if(calm){
        // Instant finish under Calm Motion
        view.tileCinematic.t0 = now - view.tileCinematic.dur;
      }
      if(reef3dTileCinematicFrame(view, now)) return;
    }
    // Cinematic Mario-Party 3-Stage Aerial Board Intro when entering ANY region!
    // Holds high in panoramic bird's-eye overview while hidden/warming up, then plays a glorious 3.2s
    // orbital establishing sweep -> banked crane descent -> hero arrival behind Shelly/Lumi with Title Banner & Fanfare!
    var f = view.flyIn;
    if(f){
      if(calm || view.encounter || view.camPin || view.moving){
        if(f.baseFov && Math.abs(cam.fov - f.baseFov) > .05){ cam.fov = f.baseFov; cam.updateProjectionMatrix(); }
        reef3dCineOverlayHide(view, true);
        view.flyIn = null; view._flyInH = 0; view._flyInFog = false;
      } else {
        if(f.cx == null){
          var b = (view.spaces && view.spaces.bounds) || { minX: -14, maxX: 14, minZ: -14, maxZ: 14 };
          f.cx = (b.minX + b.maxX) * .5;
          f.cz = (b.minZ + b.maxZ) * .5;
          f.rad = Math.max(12, Math.hypot((b.maxX - b.minX) * .5, (b.maxZ - b.minZ) * .5));
          f.cy = f.rid === 'light' ? 7.8 : 0.6;
          f.baseFov = cam.fov || 42;
          // Frame the entire island + coastlines cleanly in Stage 1 (keeping interior venues inside their architecture!)
          if(f.rid === 'light'){
            f.birdH = 26.5; f.birdBack = 14.5;
          } else if(f.rid === 'captain'){
            f.birdH = 24.0; f.birdBack = 20.0;
          } else if(f.rid === 'caves'){
            f.birdH = Math.min(30, f.rad * 1.48); f.birdBack = Math.max(14, f.rad * .82);
          } else {
            f.birdH = Math.max(36, f.rad * 2.05); f.birdBack = Math.max(18, f.rad * 1.05);
          }
        }
        // Hold camera at high bird's-eye establishing vantage while fully covered (before arrival curtain begins dissolving)
        // so the map loads 100% unseen, and immediately begins soaring live as soon as the curtain starts parting!
        var veiled = !!((window.__reefTx && !window.__reefTxLive) || (document.body && document.body.classList.contains('r3-loading')));
        if(veiled){ f.warmFrames = 0; f.t0 = null; }
        else if((f.warmFrames || 0) < 2){ f.warmFrames = (f.warmFrames || 0) + 1; f.t0 = now; }
        else if(f.t0 == null){ f.t0 = now; }
        // Launch Mario-Party Title Banner & Intro Fanfare the exact moment the curtain parts!
        if(!veiled && !f.started){
          f.started = true;
          reef3dCineOverlayShow(view, f.rid || 'cove', true);
          if(typeof reefRegionArrivalSting === 'function'){
            var trackName = f.rid && f.rid !== 'cove'
              ? (view.night ? 'region-' + f.rid + '-night-song' : 'region-' + f.rid + '-song')
              : (view.night ? 'night-song' : 'day-song');
            reefRegionArrivalSting(trackName, false);
          }
        }
        if(f.skipping && f.t0 != null){
          // Smoothly fast-forward the remaining sweep (~350ms settle) if player tapped to skip
          f.t0 -= 85;
        }
        var elapsed = f.t0 == null ? 0 : Math.max(0, now - f.t0), hold = f.hold || 520, total = f.dur || 3250;
        if(elapsed >= total){
          if(f.visitKey && typeof R3 !== 'undefined') R3.flownFor = f.visitKey;
          if(f.baseFov && Math.abs(cam.fov - f.baseFov) > .05){ cam.fov = f.baseFov; cam.updateProjectionMatrix(); }
          reef3dCineOverlayHide(view, false);
          view.flyIn = null; view._flyInH = 0; view._flyInFog = false;
          // Joyous Mario-Party welcome wave as camera hands control to the player!
          if(!f.skipping && !view.moving && !view.emote) reef3dEmote(view, 'hello');
        } else {
          // Stage 1 (0..hold): panoramic aerial orbit high above the entire island & coastline
          // Stage 2 (hold..total): dramatic sweeping Mario-Party descent curving smoothly behind Shelly/Lumi!
          var u = elapsed <= hold ? 0 : Math.min(1, (elapsed - hold) / Math.max(1, total - hold));
          var ease = u < .5 ? (4 * u * u * u) : (1 - Math.pow(-2 * u + 2, 3) * .5);
          var h = 1 - ease; // 1 = panoramic bird's-eye overview, 0 = settled behind Shelly/Lumi
          view._flyInH = h;
          view._flyInFog = h > .02;
          // Graceful 54-degree Mario-Party orbital sweep around the island during the aerial flyover
          var orbitProg = elapsed / total;
          var sweepAng = 0.72 * (1 - ease) - orbitProg * 0.28;
          var bx = f.cx + Math.sin(sweepAng) * f.birdBack;
          var bz = f.cz + Math.cos(sweepAng) * f.birdBack;
          var by = f.birdH + (1 - u) * 3.0;
          var birdPos = (view._flyBirdP || (view._flyBirdP = new THREE.Vector3())).set(bx, by, bz);
          var birdLook = (view._flyBirdL || (view._flyBirdL = new THREE.Vector3())).set(f.cx, f.cy, f.cz);
          // Blend smoothly from whole-map bird's-eye vista -> Shelly/Lumi follow camera with a dramatic lifted arc
          var curP = (view._flyCurP || (view._flyCurP = new THREE.Vector3())).lerpVectors(view.camPos, birdPos, h);
          curP.y += Math.sin(u * Math.PI) * 4.4;
          var curL = (view._flyCurL || (view._flyCurL = new THREE.Vector3())).lerpVectors(view.camLook, birdLook, Math.pow(h, .78));
          cam.position.copy(curP);
          cam.lookAt(curL);
          // Subtle cinema FOV breathing (+6.5° wide panoramic overview -> normal crisp hero FOV)
          var wantFovI = (f.baseFov || 42) + h * 6.5;
          if(Math.abs(cam.fov - wantFovI) > .05){ cam.fov = wantFovI; cam.updateProjectionMatrix(); }
          // Begin gliding the title banner out cleanly at 78% so the player sees Shelly/Lumi clearly on arrival
          if(orbitProg > 0.78 && view._cineEl && !f.bannerOut){
            f.bannerOut = true;
            var bn = view._cineEl.querySelector('.r3-cine-banner');
            if(bn) bn.classList.add('out');
          }
          // Push fog out cleanly while high above so the entire island + surrounding coastline are luminous & crisp!
          var fog = view.scene && view.scene.fog;
          if(fog){
            if(!view.fog0) view.fog0 = { near: fog.near, far: fog.far, cam: cam.far };
            var extraF = curP.distanceTo(view.camPos);
            fog.near = view.fog0.near + extraF * 1.15;
            fog.far = view.fog0.far + extraF * 1.65;
            cam.far = Math.max(view.fog0.cam, fog.far + 140);
            cam.updateProjectionMatrix();
          }
          view.touchAt = now;
          return;
        }
      }
    } else {
      view._flyInH = 0; view._flyInFog = false;
    }
    // the slow breath when nobody is touching: a gentle sway that fades in, and out again at the first touch
    var still = !calm && !view.moving && !(view.dice && !view.dice.rolling) && !view.emote && !view.zoomNow && now - (view.touchAt || 0) > 5000;
    view.drift = (view.drift || 0) + ((still ? 1 : 0) - (view.drift || 0)) * .02;
    if(view.drift > .001){
      var k = view.drift;
      cam.position.x += Math.sin(t * .23) * .9 * k; cam.position.y += Math.sin(t * .17 + 1) * .35 * k; cam.position.z += Math.sin(t * .19 + 2) * .4 * k;
      cam.lookAt(view.camLook);
    }
  }
