  /* Shelly's opt-in storybook model. The board still owns the guide, route and
     body wrapper; this file owns only the animated child and its materials. */
  var R3shelly = null;
  var R3lumi = null;
  var REEF3D_SHELLY_CLIPS = ['Idle', 'Swim', 'Turn', 'Happy', 'Curious', 'Celebrate'];
  var R3shellySmallTextures = {};

  // Keep painted detail at high quality; older-device tiers upload a 1K color
  // copy. The decoded source is shared, and no extra model download is needed.
  function reef3dShellyQuality(view){
    var state = view && view.guide && view.guide.userData.shelly;
    if(!state) return;
    var limit = R3.q >= 2 ? 1024 : 2048;
    if(state.textureLimit === limit) return;
    state.textureLimit = limit;
    state.maps.forEach(function(binding){
      var source = binding.texture, img = source.image, selected = source;
      if(img && Math.max(img.width, img.height) > limit){
        var key = source.uuid + ':' + limit;
        selected = R3shellySmallTextures[key];
        if(!selected){
          var canvas = document.createElement('canvas'), ratio = limit / Math.max(img.width, img.height);
          canvas.width = Math.round(img.width * ratio); canvas.height = Math.round(img.height * ratio);
          canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
          selected = source.clone(); selected.image = canvas; selected.needsUpdate = true;
          R3shellySmallTextures[key] = selected;
        }
      }
      binding.material[binding.property] = selected;
      binding.material.needsUpdate = true;
    });
  }

  function reef3dShellyLoad(){
    var search = (window.location && window.location.search) || '';
    if(!window.REEF_SHELLY_PREVIEW && new URLSearchParams(search).get('shelly') === 'procedural') return Promise.resolve(null);
    if(R3shelly) return R3shelly;
    R3shelly = reef3dLoad().then(function(){
      reefInstallGLTF();
      var THREE = window.THREE;
      if(!THREE || !THREE.GLTFLoader || !THREE.SkeletonUtils) return null;
      var controller = typeof AbortController === 'function' ? new AbortController() : null;
      var timer;
      var timeout = new Promise(function(resolve){ timer = setTimeout(function(){
        if(controller) controller.abort();
        resolve(null);
      }, 10000); });
      var crafted = new URLSearchParams(search).get('art') !== 'classic';
      // The crafted preview has its own authored creature. Never substitute the
      // older portable inline asset for it, even when that payload is present.
      var inline = !crafted && document.getElementById('reef-shelly-inline');
      var bytes = inline && inline.textContent.trim();
      // Keep the lighter authored mesh for a low-power visit. Switching quality
      // later changes texture size without downloading or rebuilding the rig.
      var asset = R3.q >= 2 ? 'assets/models/shelly-view.glb?v=natural-1' : 'assets/models/shelly.glb?v=natural-1';
      if(crafted) asset = R3.q >= 2 ? 'assets/models/crafted-shelly-view.glb?v=organic-mp-2' : 'assets/models/crafted-shelly.glb?v=organic-mp-2';
      var source = bytes ? Promise.resolve().then(function(){
        var binary = atob(bytes), array = new Uint8Array(binary.length);
        for(var i = 0; i < binary.length; i++) array[i] = binary.charCodeAt(i);
        return array.buffer;
      }) : fetch(asset, controller ? { signal: controller.signal } : {}).then(function(response){
        if(!response.ok) throw new Error('Shelly model HTTP ' + response.status);
        return response.arrayBuffer();
      });
      var request = source.then(function(buffer){
        return new Promise(function(resolve){
          try { new THREE.GLTFLoader().parse(buffer, '', resolve, function(){ resolve(null); }); }
          catch(e){ resolve(null); }
        });
      }).catch(function(){ return null; });
      return Promise.race([request, timeout]).then(function(gltf){
        clearTimeout(timer);
        if(gltf){ gltf.userData = gltf.userData || {}; gltf.userData.reefShellyVariant = crafted ? 'crafted-organic-3' : 'natural-1'; gltf.userData.reefHeroKind = 'shelly'; }
        else R3shelly = null;
        return gltf;
      });
    }).catch(function(){ R3shelly = null; return null; });
    return R3shelly;
  }

  function reef3dLumiLoad(){
    var search = (window.location && window.location.search) || '';
    if(new URLSearchParams(search).get('lumi') === 'procedural') return Promise.resolve(null);
    if(R3lumi) return R3lumi;
    R3lumi = reef3dLoad().then(function(){
      reefInstallGLTF();
      var THREE = window.THREE;
      if(!THREE || !THREE.GLTFLoader || !THREE.SkeletonUtils) return null;
      var controller = typeof AbortController === 'function' ? new AbortController() : null;
      var timer;
      var timeout = new Promise(function(resolve){ timer = setTimeout(function(){
        if(controller) controller.abort();
        resolve(null);
      }, 10000); });
      var asset = R3.q >= 2 ? 'assets/models/crafted-lumi-view.glb?v=crafted-lumi-1' : 'assets/models/crafted-lumi.glb?v=crafted-lumi-1';
      var request = fetch(asset, controller ? { signal: controller.signal } : {}).then(function(response){
        if(!response.ok) throw new Error('Lumi model HTTP ' + response.status);
        return response.arrayBuffer();
      }).then(function(buffer){
        return new Promise(function(resolve){
          try { new THREE.GLTFLoader().parse(buffer, '', resolve, function(){ resolve(null); }); }
          catch(e){ resolve(null); }
        });
      }).catch(function(){ return null; });
      return Promise.race([request, timeout]).then(function(gltf){
        clearTimeout(timer);
        if(gltf){ gltf.userData = gltf.userData || {}; gltf.userData.reefShellyVariant = 'crafted-lumi-1'; gltf.userData.reefHeroKind = 'lumi'; }
        else R3lumi = null;
        return gltf;
      });
    }).catch(function(){ R3lumi = null; return null; });
    return R3lumi;
  }

  function reef3dShellyClipForEmote(name){
    if(name === 'hello' || name === 'cheer' || name === 'giggle') return 'Happy';
    if(name === 'look' || name === 'startle') return 'Curious';
    if(name === 'dance' || name === 'twirl') return 'Celebrate';
    if(name === 'dive') return 'Swim';
    if(name === 'bonk') return 'Turn';
    return 'Idle';
  }

  function reef3dShellyCameraYaw(view){
    var gp = view.guide.position;
    var angle = Math.atan2(view.cam.position.x - gp.x, view.cam.position.z - gp.z) - view.guide.rotation.y;
    return Math.atan2(Math.sin(angle), Math.cos(angle));
  }

  function reef3dShellyDisposeRig(root){
    if(!root) return;
    var seen = [];
    root.traverse(function(obj){
      var skeleton = obj.isSkinnedMesh && obj.skeleton;
      if(skeleton && seen.indexOf(skeleton) < 0){
        seen.push(skeleton);
        skeleton.dispose(); // releases this clone's GPU bone texture
      }
    });
  }

  function reef3dShellyAttach(view, gltf){
    if(!view || !gltf || !gltf.scene || !gltf.animations || !view.guide) return false;
    var isLumi = !!(gltf.userData && gltf.userData.reefHeroKind === 'lumi');
    if((view.night && !isLumi) || (!view.night && isLumi)) return false;
    var THREE = window.THREE, body = view.guide.userData.body;
    if(!THREE || !THREE.SkeletonUtils || !body || view.guide.userData.shelly) return false;
    var clips = {};
    gltf.animations.forEach(function(clip){ clips[clip.name] = clip; });
    if(REEF3D_SHELLY_CLIPS.some(function(name){ return !clips[name]; })) return false;

    var root, hat, mouth, head, mats = [], maps = [];
    try {
      root = THREE.SkeletonUtils.clone(gltf.scene);
      root.traverse(function(obj){
        if(obj.name === 'HatAnchor') hat = obj;
        else if(obj.name === 'MouthAnchor') mouth = obj;
        else if(obj.name === 'Head') head = obj;
      });
      if(!hat || !mouth || !head) throw new Error('Missing Shelly anchor');

      // Keep the authored linear vertex/material colours and PBR settings.
      // The board's legacy renderer writes linear output; encode only Shelly's
      // final lit colour so her palette matches an sRGB reference/viewer.
      root.traverse(function(obj){
        if(!obj.isMesh) return;
        function copyMaterial(src){
          var mat = src.clone(); mats.push(mat);
          mat.onBeforeCompile = function(shader){
            shader.fragmentShader = shader.fragmentShader.replace('#include <encodings_fragment>', 'gl_FragColor = LinearTosRGB( gl_FragColor );');
          };
          mat.customProgramCacheKey = function(){ return 'shelly-srgb-v1'; };
          mat.skinning = !!obj.isSkinnedMesh;
          mat.morphTargets = !!(obj.morphTargetInfluences && obj.morphTargetInfluences.length);
          mat.morphNormals = !!(obj.geometry.morphAttributes && obj.geometry.morphAttributes.normal && obj.geometry.morphAttributes.normal.length);
          if(mat.map && mat.emissiveMap && mat.map.image === mat.emissiveMap.image) mat.emissiveMap = mat.map;
          if(isLumi && mat.emissiveMap){ mat.emissive.set('#ffffff'); mat.emissiveIntensity = 1.15; }
          ['map','emissiveMap','roughnessMap','metalnessMap','normalMap','aoMap'].forEach(function(property){
            if(mat[property]) maps.push({ material: mat, property: property, texture: mat[property] });
          });
          mat.needsUpdate = true;
          return mat;
        }
        obj.material = Array.isArray(obj.material) ? obj.material.map(copyMaterial) : copyMaterial(obj.material);
        obj.castShadow = true;
        obj.receiveShadow = true;
        if(obj.isSkinnedMesh) obj.frustumCulled = false;
      });

      // Fit her proportions cleanly to the route without shrinking her face.
      var box = new THREE.Box3().setFromObject(root), size = new THREE.Vector3();
      box.getSize(size);
      if(!isFinite(size.y) || size.y < .01) throw new Error('Empty hero model');
      var crafted = gltf.userData && (gltf.userData.reefShellyVariant === 'crafted-organic-3' || isLumi);
      var scale = isLumi ? Math.min(1.56 / size.y, 2.02 / size.x, 2.25 / size.z)
        : crafted ? Math.min(1.48 / size.y, 2.05 / size.x, 2.2 / size.z)
        : 1.48 / size.y;
      root.scale.setScalar(scale);
      root.position.set(-(box.min.x + size.x / 2) * scale, -box.min.y * scale + (isLumi ? .22 : .10), -(box.min.z + size.z / 2) * scale);
      hat.userData.size = .34 / scale;
      var bones = { body: null, neck: null, head: head, tail: null, tailTip: null, fl: null, fr: null, rl: null, rr: null, lureStem: null };
      root.traverse(function(obj){
        var nm = obj && obj.name;
        if(!nm) return;
        if(nm === 'Body') bones.body = obj;
        else if(nm === 'Neck') bones.neck = obj;
        else if(nm === 'Tail') bones.tail = obj;
        else if(nm === 'TailTip') bones.tailTip = obj;
        else if(nm === 'FlipperFL' || nm === 'FinL') bones.fl = obj;
        else if(nm === 'FlipperFR' || nm === 'FinR') bones.fr = obj;
        else if(nm === 'FlipperRL') bones.rl = obj;
        else if(nm === 'FlipperRR') bones.rr = obj;
        else if(nm === 'LureStem') bones.lureStem = obj;
      });
      var mixer = new THREE.AnimationMixer(root), actions = {};
      REEF3D_SHELLY_CLIPS.forEach(function(name){
        var action = mixer.clipAction(clips[name]);
        if(name !== 'Idle' && name !== 'Swim'){
          action.setLoop(THREE.LoopOnce, 1);
          action.clampWhenFinished = true;
        }
        actions[name] = action;
      });
      var state = {
        root: root, mixer: mixer, actions: actions, clips: clips, materials: mats, maps: maps, bones: bones,
        isLumi: isLumi, boneSlots: {},
        variant: isLumi ? 'crafted-lumi-1' : crafted ? 'crafted-organic-3' : 'natural-1',
        current: null, action: null, calm: false, lastX: view.guide.position.x,
        lastZ: view.guide.position.z, lastYaw: view.guide.rotation.y, turnUntil: 0,
        idleAt: 0,
        play: function(name){
          var next = actions[name] || actions.Idle;
          if(this.action === next) return;
          var prev = this.action;
          var fade = name === 'Swim' ? .08 : .20;
          next.reset().play();
          if(prev) prev.crossFadeTo(next, fade, false);
          else next.fadeIn(fade);
          this.action = next;
          this.current = name;
        }
      };
      state.play('Idle');
      while(body.children.length) body.remove(body.children[0]);
      body.add(root);
      view.guide.userData.parts = { hat: hat, mouth: mouth, neck: head, flippers: [] };
      view.guide.userData.shelly = state;
      reef3dShellyQuality(view);
      return true;
    } catch(e){
      reef3dShellyDisposeRig(root);
      mats.forEach(function(mat){ mat.dispose(); });
      return false;
    }
  }

  function reef3dShellyFrame(view, now, dt, calm, pose){
    var state = view && view.guide && view.guide.userData.shelly;
    if(!state) return;
    var elapsed = state.frameAt ? Math.max(0, Math.min(.5, (now - state.frameAt) / 1000)) : dt;
    state.frameAt = now;
    if(calm){
      if(!state.calm){
        state.mixer.stopAllAction();
        state.action = null;
        state.current = null;
        state.play('Idle');
        state.action.setEffectiveWeight(1);
        state.action.paused = true;
        state.mixer.update(0);
        state.idleAt = 0;
        if(!view.moving){
          var body = view.guide.userData.body;
          body.position.set(0, 0, 0);
          body.rotation.set(0, view.encounter && view.encounter.interior ? 0 : reef3dShellyCameraYaw(view) * .82, 0);
          body.scale.set(1, 1, 1);
        }
        state.calm = true;
      }
      state.lastX = view.guide.position.x;
      state.lastZ = view.guide.position.z;
      state.lastYaw = view.guide.rotation.y;
      if(!view.moving) view.guide.userData.body.rotation.y = view.encounter && view.encounter.interior ? 0 : reef3dShellyCameraYaw(view) * .82;
      return;
    }
    if(state.calm){ state.action.paused = false; state.calm = false; }
    if(view.moving){
      // A greeting may have aimed at the viewer just before a route starts.
      // Ease that local offset out so the swim follows the route's heading.
      view.guide.userData.body.rotation.y *= Math.max(0, 1 - dt * 8);
    } else {
      var heroBody = view.guide.userData.body;
      var emote = view.emote && view.emote.name;
      var tSec = now * .001;
      var inInt = !!(view.encounter && view.encounter.interior);
      var face = emote === 'bonk' || emote === 'dive' || inInt ? 0 : Math.max(.82, pose && pose.face || 0);
      var angle = reef3dShellyCameraYaw(view) * face + (pose && pose.ry ? pose.ry : 0);
      var ease = Math.min(1, dt * 8), yawOff = Math.atan2(Math.sin(angle - heroBody.rotation.y), Math.cos(angle - heroBody.rotation.y));
      heroBody.rotation.y += yawOff * ease;
      // Full expressive emote lift, pitch, cheerful wiggle roll, and volume-preserving squash-and-stretch + soft idle breathing!
      var idleBreath = !emote ? Math.sin(tSec * 2.1) * .022 : 0;
      var idleSway = !emote ? Math.sin(tSec * 1.15) * .032 : 0;
      var lift = pose && pose.y ? pose.y * (emote === 'bonk' ? .72 : .65) : 0;
      var pitch = pose && pose.rx ? pose.rx * .75 : (!emote ? Math.sin(tSec * 1.6) * .025 : 0);
      var roll = (pose && pose.rz ? pose.rz * .85 : 0) + idleSway;
      var syWant = (pose && pose.sy ? (1 + (pose.sy - 1) * .72) : 1) + (!emote ? Math.sin(tSec * 2.1 + .4) * .018 : 0);
      var sxzWant = 1 / Math.sqrt(Math.max(.72, syWant));
      heroBody.position.y += (lift + idleBreath - heroBody.position.y) * ease;
      heroBody.rotation.x += (pitch - heroBody.rotation.x) * ease;
      heroBody.rotation.z += (roll - heroBody.rotation.z) * ease;
      heroBody.scale.x += (sxzWant - heroBody.scale.x) * ease;
      heroBody.scale.y += (syWant - heroBody.scale.y) * ease;
      heroBody.scale.z += (sxzWant - heroBody.scale.z) * ease;
      if(!view.emote){
        if(!state.idleAt) state.idleAt = now + 4500 + Math.random() * 4000;
        else if(now > state.idleAt){ state.idleAt = 0; reef3dEmote(view, Math.random() < .28 ? 'giggle' : 'look'); }
      } else state.idleAt = 0;
    }
    var pos = view.guide.position, dx = pos.x - state.lastX, dz = pos.z - state.lastZ;
    var speed = elapsed > 0 ? Math.sqrt(dx * dx + dz * dz) / elapsed : 0;
    state.lastX = pos.x; state.lastZ = pos.z;
    var yaw = view.guide.rotation.y;
    var turn = Math.atan2(Math.sin(yaw - state.lastYaw), Math.cos(yaw - state.lastYaw));
    state.lastYaw = yaw;
    if(!view.moving && Math.abs(turn) > .09) state.turnUntil = now + 500;
    var wanted = view.emote ? reef3dShellyClipForEmote(view.emote.name) :
      view.moving ? 'Swim' : now < state.turnUntil ? 'Turn' : 'Idle';
    state.play(wanted);
    if(wanted === 'Swim') state.action.timeScale = view.moving ? 2.4 / REEF3D_HOP_TIME_SCALE : Math.max(.75, Math.min(1.7, speed / 6));
    else state.action.timeScale = 1;
    state.mixer.update(Math.max(0, elapsed || 0));
    // Post-mixer expressive skeletal mobility (non-accumulating additive Euler offsets so shell never distorts).
    if(state.bones){
      var T3 = window.THREE;
      var tMob = now * .001;
      var applyBoneAdd = function(key, bone, rx, ry, rz){
        if(!bone || !bone.quaternion || !T3) return;
        var slot = state.boneSlots[key] || (state.boneSlots[key] = { baseQ: new T3.Quaternion(), lastQ: null, tmpQ: new T3.Quaternion(), tmpE: new T3.Euler(0, 0, 0, 'YXZ') });
        if(slot.lastQ && Math.abs(bone.quaternion.dot(slot.lastQ)) > 0.999998) bone.quaternion.copy(slot.baseQ);
        else slot.baseQ.copy(bone.quaternion);
        if(rx || ry || rz){
          slot.tmpE.set(rx, ry, rz, 'YXZ');
          slot.tmpQ.setFromEuler(slot.tmpE);
          bone.quaternion.multiply(slot.tmpQ);
        }
        if(!slot.lastQ) slot.lastQ = new T3.Quaternion();
        slot.lastQ.copy(bone.quaternion);
      };
      var ms = view._moveState;
      var B = state.bones;
      if(view.moving && ms && ms.active){
        var air = ms.air || 0;
        var ant = ms.anticipation || 0;
        var lnd = ms.landing || 0;
        var sweep = Math.sin(tMob * 16.0);
        var stroke = Math.sin(air * Math.PI * 2.0);
        var flLift = -0.18 * ant + 0.34 * stroke + 0.14 * sweep;
        var frLift = -0.18 * ant + 0.34 * stroke - 0.14 * sweep;
        applyBoneAdd('fl', B.fl, flLift * 0.65, 0.28 * sweep, flLift * 0.55);
        applyBoneAdd('fr', B.fr, frLift * 0.65, -0.28 * sweep, -frLift * 0.55);
        applyBoneAdd('rl', B.rl, 0.24 * Math.sin(tMob * 14.0), 0.16 * sweep, 0);
        applyBoneAdd('rr', B.rr, -0.24 * Math.sin(tMob * 14.0), -0.16 * sweep, 0);
        var lookTurn = Math.max(-0.42, Math.min(0.42, (ms.turnDelta || 0) * 0.45));
        var neckPitch = -0.20 * ant - 0.22 * Math.sin(air * Math.PI) + 0.18 * lnd;
        applyBoneAdd('neck', B.neck, neckPitch * 0.55, lookTurn * 0.45, 0);
        applyBoneAdd('head', B.head, neckPitch * 0.45, lookTurn * 0.55, Math.sin(tMob * 8.0) * 0.05);
        applyBoneAdd('body', B.body, 0.07 * Math.sin(air * Math.PI * 2.0), 0, Math.sin(tMob * 11.0) * 0.06);
        applyBoneAdd('tail', B.tail, 0.08 * stroke, Math.sin(tMob * 14.0) * (state.isLumi ? 0.42 : 0.26), 0);
        applyBoneAdd('tailTip', B.tailTip, 0, Math.sin(tMob * 14.0 - 0.7) * 0.36, 0);
      } else {
        var tread = Math.sin(tMob * 2.6);
        applyBoneAdd('fl', B.fl, tread * 0.08, tread * 0.06, tread * 0.08);
        applyBoneAdd('fr', B.fr, -tread * 0.08, -tread * 0.06, -tread * 0.08);
        applyBoneAdd('rl', B.rl, -tread * 0.05, 0, 0);
        applyBoneAdd('rr', B.rr, tread * 0.05, 0, 0);
        applyBoneAdd('neck', B.neck, Math.sin(tMob * 1.9) * 0.05, 0, 0);
        applyBoneAdd('head', B.head, Math.sin(tMob * 1.9 + 0.4) * 0.04, 0, Math.sin(tMob * 1.1) * 0.05);
        applyBoneAdd('body', B.body, 0, 0, Math.sin(tMob * 1.2) * 0.025);
        applyBoneAdd('tail', B.tail, 0, Math.sin(tMob * 2.8) * 0.12, 0);
        applyBoneAdd('tailTip', B.tailTip, 0, Math.sin(tMob * 2.8 - 0.6) * 0.14, 0);
      }
    }
    // Living Eye Contact & Natural Blinks on Shelly's EyeL / EyeR bones!
    if(!state.eyes){
      state.eyes = [];
      state.root.traverse(function(o){ if(o && /^Eye[LR]$/i.test(o.name || '')) state.eyes.push({ bone: o, baseQ: null, lastQ: null, baseScale: null }); });
      state._eyeYaw = 0; state._eyePitch = 0;
    }
    if(!view.moving && ((view.frameN || 0) & 1) === 0 && state.eyes.length && view && view.cam && view.cam.position){
      var T = window.THREE;
      var sc = state._eyeSc || (state._eyeSc = {
        up: new T.Vector3(0, 1, 0), eyeP: new T.Vector3(), tgtP: new T.Vector3(), toTgt: new T.Vector3(),
        fwd: new T.Vector3(), fwdY: new T.Vector3(), right: new T.Vector3(),
        rootQ: new T.Quaternion(), pQ: new T.Quaternion(), pInvQ: new T.Quaternion(),
        qY: new T.Quaternion(), qP: new T.Quaternion(), qW: new T.Quaternion(), qL: new T.Quaternion()
      });
      var encActor = view.encounter && view.encounter.actor;
      if(encActor && encActor.position){
        sc.tgtP.set(encActor.position.x, encActor.position.y + 0.9, encActor.position.z);
      } else {
        sc.tgtP.copy(view.cam.position);
      }
      view.guide.updateMatrixWorld(true);
      state.root.getWorldQuaternion(sc.rootQ);
      sc.fwd.set(0, 0, 1).applyQuaternion(sc.rootQ); sc.fwd.y = 0;
      if(sc.fwd.lengthSq() > 1e-6) sc.fwd.normalize(); else sc.fwd.set(0, 0, 1);
      sc.eyeP.setFromMatrixPosition(state.eyes[0].bone.matrixWorld);
      sc.toTgt.subVectors(sc.tgtP, sc.eyeP);
      var hDistS = Math.hypot(sc.toTgt.x, sc.toTgt.z);
      var wantEY = 0, wantEP = 0;
      if(hDistS > 0.15 && !view.moving){
        var curAzS = Math.atan2(sc.fwd.x, sc.fwd.z), tgtAzS = Math.atan2(sc.toTgt.x, sc.toTgt.z);
        var rawYS = Math.atan2(Math.sin(tgtAzS - curAzS), Math.cos(tgtAzS - curAzS));
        if(Math.abs(rawYS) < 2.0){
          var tS = now * .001;
          // Shelly & Lumi use conforming sculpted eyes inset flush in eyelids:
          // keep eye rotation subtle so irises track warmly without tucking under the upper lid!
          wantEY = Math.max(-0.11, Math.min(0.11, rawYS * 0.24 + Math.sin(tS * .85) * 0.015));
          wantEP = Math.max(-0.05, Math.min(0.05, Math.atan2(sc.toTgt.y, hDistS) * 0.14));
        }
      }
      var eK = Math.min(1, (elapsed || .016) * 10);
      state._eyeYaw += (wantEY - state._eyeYaw) * eK;
      state._eyePitch += (wantEP - state._eyePitch) * eK;
      sc.qY.setFromAxisAngle(sc.up, state._eyeYaw);
      sc.fwdY.copy(sc.fwd).applyQuaternion(sc.qY);
      sc.right.crossVectors(sc.fwdY, sc.up);
      if(sc.right.lengthSq() > 1e-6) sc.right.normalize(); else sc.right.set(-1, 0, 0);
      sc.qP.setFromAxisAngle(sc.right, state._eyePitch);
      sc.qW.multiplyQuaternions(sc.qP, sc.qY);
      for(var si = 0; si < state.eyes.length; si++){
        var slot = state.eyes[si], b = slot.bone;
        if(!b || !b.parent) continue;
        if(slot.lastQ && slot.baseQ && Math.abs(b.quaternion.dot(slot.lastQ)) > 0.999998) b.quaternion.copy(slot.baseQ);
        else { if(!slot.baseQ) slot.baseQ = new T.Quaternion(); slot.baseQ.copy(b.quaternion); }
        b.parent.getWorldQuaternion(sc.pQ); sc.pInvQ.copy(sc.pQ).conjugate();
        sc.qL.multiplyQuaternions(sc.pInvQ, sc.qW).multiply(sc.pQ);
        b.quaternion.premultiply(sc.qL);
        if(!slot.lastQ) slot.lastQ = new T.Quaternion();
        slot.lastQ.copy(b.quaternion);
      }
    }
  }

  function reef3dShellyDispose(view){
    var state = view && view.guide && view.guide.userData.shelly;
    if(!state) return;
    state.mixer.stopAllAction();
    state.mixer.uncacheRoot(state.root);
    reef3dShellyDisposeRig(state.root);
    if(state.root.parent) state.root.parent.remove(state.root);
    state.materials.forEach(function(mat){ mat.dispose(); });
    view.guide.userData.shelly = null;
  }
