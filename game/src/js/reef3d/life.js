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

  /* The camera's extra moves. Called after the usual follow camera is placed (not while pinching to the map). */
  function reef3dCamLife(view, now, t, calm){
    var THREE = window.THREE, cam = view.cam;
    // Cinematic Mario-Party bird's-eye whole-map zoom-in when entering any region!
    // Holds briefly high above the entire island while meshes/textures settle, then arcs smoothly down onto Shelly/Lumi.
    var f = view.flyIn;
    if(f){
      if(calm || view.encounter || view.camPin || view.moving){
        view.flyIn = null; view._flyInH = 0; view._flyInFog = false;
      } else {
        if(f.cx == null){
          // Pre-compute whole-map center & bird's-eye overview framing from board bounds
          var b = (view.spaces && view.spaces.bounds) || { minX: -14, maxX: 14, minZ: -14, maxZ: 14 };
          f.cx = (b.minX + b.maxX) * .5;
          f.cz = (b.minZ + b.maxZ) * .5;
          f.rad = Math.max(12, Math.hypot((b.maxX - b.minX) * .5, (b.maxZ - b.minZ) * .5));
          f.cy = f.rid === 'light' ? 7.5 : 0.4;
          f.birdH = f.rid === 'light' ? 28.0 : f.rid === 'caves' ? Math.min(34, f.rad * 1.65) : Math.max(36, f.rad * 2.15);
          f.birdBack = f.rid === 'light' ? 16.0 : Math.max(15, f.rad * .92);
        }
        // Hold camera at high bird's-eye vantage while voyage veil / loading cover / first 3 shader-warmup frames run
        // so the map loads 100% unseen and the full silky cinematic zoom-in starts cleanly once visible!
        var veiled = !!(window.__reefTx || (document.body && document.body.classList.contains('r3-loading')));
        if(veiled){ f.warmFrames = 0; f.t0 = null; }
        else if((f.warmFrames || 0) < 3){ f.warmFrames = (f.warmFrames || 0) + 1; f.t0 = now; }
        else if(f.t0 == null){ f.t0 = now; }
        var elapsed = f.t0 == null ? 0 : Math.max(0, now - f.t0), hold = f.hold || 360, total = f.dur || 2150;
        if(elapsed >= total){
          if(f.visitKey && typeof R3 !== 'undefined') R3.flownFor = f.visitKey;
          view.flyIn = null; view._flyInH = 0; view._flyInFog = false;
        } else {
          // Gentle slow aerial drift during the initial hold, then a silky cubic-quintic sweeping descent!
          var u = elapsed <= hold ? 0 : Math.min(1, (elapsed - hold) / Math.max(1, total - hold));
          var ease = u < .5 ? (4 * u * u * u) : (1 - Math.pow(-2 * u + 2, 3) * .5);
          var h = 1 - ease; // 1 = full bird's-eye whole-map overview, 0 = settled behind Shelly/Lumi
          view._flyInH = h;
          view._flyInFog = h > .02;
          // Compute bird's-eye vantage with a graceful 32° cinematic orbital sweep around the island center
          var sweepAng = (1 - ease) * .56 - (elapsed / total) * .12;
          var bx = f.cx + Math.sin(sweepAng) * f.birdBack;
          var bz = f.cz + Math.cos(sweepAng) * f.birdBack;
          var by = f.birdH + (1 - u) * 2.4;
          var birdPos = (view._flyBirdP || (view._flyBirdP = new THREE.Vector3())).set(bx, by, bz);
          var birdLook = (view._flyBirdL || (view._flyBirdL = new THREE.Vector3())).set(f.cx, f.cy, f.cz);
          // Blend smoothly from whole-map bird's-eye vista -> Shelly/Lumi follow camera with a gentle lifted arc
          var curP = (view._flyCurP || (view._flyCurP = new THREE.Vector3())).lerpVectors(view.camPos, birdPos, h);
          curP.y += Math.sin(u * Math.PI) * 3.2;
          var curL = (view._flyCurL || (view._flyCurL = new THREE.Vector3())).lerpVectors(view.camLook, birdLook, Math.pow(h, .82));
          cam.position.copy(curP);
          cam.lookAt(curL);
          // Push fog out cleanly while high above so the entire island is sharp & luminous in bird's-eye view!
          var fog = view.scene && view.scene.fog;
          if(fog){
            if(!view.fog0) view.fog0 = { near: fog.near, far: fog.far, cam: cam.far };
            var extraF = curP.distanceTo(view.camPos);
            fog.near = view.fog0.near + extraF * 1.05;
            fog.far = view.fog0.far + extraF * 1.45;
            cam.far = Math.max(view.fog0.cam, fog.far + 90);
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
