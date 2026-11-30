/* ============================================================================
   hero-props-loader.js — Drop-in Blender 4.3.2 Hero Props & Landmarks Loader
   Deduplicated GLB caching + mobile Lambert adaptation + procedural fallback
   anchor swapping (M=1 P=1 MAT=1, 1 draw call per instance).
   Exposes window.HeroPropsLoader inside the app IIFE (and in Node).
   ============================================================================ */
(function(){
  'use strict';

  var root = typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this);

  var PROP_REGISTRY = {
    // 6 Wearable Hats (matching cove-customizer.js IDs)
    straw_hat: 'assets/models/props/hat-straw_hat.glb',
    captain_cap: 'assets/models/props/hat-captain_cap.glb',
    flower_lei: 'assets/models/props/hat-flower_lei.glb',
    bistro_beret: 'assets/models/props/hat-bistro_beret.glb',
    pearl_crown: 'assets/models/props/hat-pearl_crown.glb',
    star_beret: 'assets/models/props/hat-star_beret.glb',
    // 6 Placeable Coral Cove Keepsakes (matching cove-customizer.js IDs)
    teacup_statue: 'assets/models/props/decor-teacup_statue.glb',
    mini_lighthouse: 'assets/models/props/decor-mini_lighthouse.glb',
    origami_boat: 'assets/models/props/decor-origami_boat.glb',
    crystal_chime: 'assets/models/props/decor-crystal_chime.glb',
    coral_lantern: 'assets/models/props/decor-coral_lantern.glb',
    pearl_fountain: 'assets/models/props/decor-pearl_fountain.glb',
    // 3 Wave 2-4 Landmark Diorama Props
    signboard: 'assets/models/props/prop-signboard.glb',
    'bulletin-board': 'assets/models/props/prop-bulletin-board.glb',
    bookshelf: 'assets/models/props/prop-bookshelf.glb'
  };

  var cache = Object.create(null);

  function resolveUrl(assetKey){
    return PROP_REGISTRY[assetKey] || null;
  }

  function adaptSceneForMobile(scene){
    var T = root.THREE;
    if(!T || !scene) return scene;
    var mobileQuality = (typeof R3 !== 'undefined' && R3 && R3.q >= 2);
    scene.traverse(function(obj){
      if(!obj.isMesh) return;
      obj.castShadow = false;
      obj.receiveShadow = false;
      if(mobileQuality && obj.material && !obj.material.isMeshLambertMaterial){
        var prev = obj.material;
        obj.material = new T.MeshLambertMaterial({
          color: prev.color ? prev.color.clone() : new T.Color('#ffffff'),
          vertexColors: !!(obj.geometry && obj.geometry.attributes && obj.geometry.attributes.color)
        });
      }
    });
    return scene;
  }

  function clonePropInstance(protoScene){
    var clone = protoScene.clone(true);
    clone.userData.isHeroPropGlb = true;
    return clone;
  }

  function loadProto(assetKey){
    var url = resolveUrl(assetKey);
    if(!url) return Promise.resolve(null);
    if(cache[assetKey]) return cache[assetKey];
    var T = root.THREE;
    if(!T) return Promise.resolve(null);
    if(typeof reefInstallGLTF === 'function'){
      try { reefInstallGLTF(); } catch(_e){}
    }
    if(typeof T.GLTFLoader !== 'function') return Promise.resolve(null);
    cache[assetKey] = new Promise(function(resolve){
      try {
        var loader = new T.GLTFLoader();
        loader.load(
          url,
          function(gltf){
            var scene = gltf && gltf.scene ? adaptSceneForMobile(gltf.scene) : null;
            resolve(scene);
          },
          undefined,
          function(){ resolve(null); }
        );
      } catch(_e){
        resolve(null);
      }
    });
    return cache[assetKey];
  }

  function spawn(assetKey, opts){
    var o = opts || {};
    return loadProto(assetKey).then(function(proto){
      if(!proto) return null;
      var inst = clonePropInstance(proto);
      if(typeof o.scale === 'number') inst.scale.setScalar(o.scale);
      if(o.pos) inst.position.set(o.pos.x || 0, o.pos.y || 0, o.pos.z || 0);
      if(typeof o.rotY === 'number') inst.rotation.y = o.rotY;
      return inst;
    });
  }

  /**
   * Seamlessly upgrades an anchor Group holding procedural fallback meshes
   * with the baked-AO Blender GLB once loaded. Safe against early disposal.
   */
  function upgradeAnchor(anchorGroup, assetKey, opts){
    if(!anchorGroup) return Promise.resolve(null);
    var token = (anchorGroup.userData._hpToken || 0) + 1;
    anchorGroup.userData._hpToken = token;
    return spawn(assetKey, opts).then(function(inst){
      if(!inst || anchorGroup.userData._hpToken !== token) return null;
      while(anchorGroup.children.length){
        var ch = anchorGroup.children[0];
        anchorGroup.remove(ch);
        if(!ch.userData || !ch.userData.isHeroPropGlb){
          ch.traverse(function(o){
            if(o.geometry && typeof o.geometry.dispose === 'function') o.geometry.dispose();
            if(o.material){
              (Array.isArray(o.material) ? o.material : [o.material]).forEach(function(m){
                if(m && typeof m.dispose === 'function') m.dispose();
              });
            }
          });
        }
      }
      anchorGroup.add(inst);
      return inst;
    });
  }

  function dispose(){
    Object.keys(cache).forEach(function(k){
      var p = cache[k];
      if(p && typeof p.then === 'function'){
        p.then(function(proto){
          if(!proto) return;
          proto.traverse(function(obj){
            if(obj.geometry && typeof obj.geometry.dispose === 'function') obj.geometry.dispose();
            if(obj.material){
              (Array.isArray(obj.material) ? obj.material : [obj.material]).forEach(function(m){
                if(m && typeof m.dispose === 'function') m.dispose();
              });
            }
          });
        });
      }
      delete cache[k];
    });
  }

  root.HeroPropsLoader = {
    REGISTRY: Object.assign({}, PROP_REGISTRY),
    resolveUrl: resolveUrl,
    spawn: spawn,
    upgradeAnchor: upgradeAnchor,
    dispose: dispose
  };
})();
