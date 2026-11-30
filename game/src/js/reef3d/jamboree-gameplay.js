/* ---------- REEF 3D: Jamboree Board Strategy, Showtime Minigames, Buddies,
   Scenic Transit, Kiko Hints, Cosmetics, Errands, Shell Camera, Home Island & Lantern Festival ---------- */
(function(){
  'use strict';

  var JP_STYLE_ID = 'jp-jamboree-styles';
  var JP_ITEMS = [
    { id: 'doubleDice', name: 'Double Dice', ko: '더블 주사위', cost: 8, emoji: '🎲', desc: 'Roll two dice at once' },
    { id: 'compassDice', name: 'Compass Die', ko: '나침반 주사위', cost: 10, emoji: '🧭', desc: 'Steer +2 exact steps' },
    { id: 'currentWhistle', name: 'Current Whistle', ko: '물살 호루라기', cost: 12, emoji: '🐚', desc: 'Ride a bubble shortcut' }
  ];
  var JP_BUDDIES = {
    'taxi-squid': { name: 'Taxi Squid', ko: '택시 오징어', emoji: '🦑', color: '#ff8a65', accent: '#ffd54f', perk: '+2 steps every roll' },
    'shop-octopus': { name: 'Shop Octopus', ko: '상점 문어', emoji: '🐙', color: '#ba68c8', accent: '#fff176', perk: 'Peeks ? blocks ahead' },
    'pharmacy-shrimp': { name: 'Pharmacy Shrimp', ko: '약국 새우', emoji: '🦐', color: '#ffab91', accent: '#80cbc4', perk: 'Hint shield active' },
    'captain-bay': { name: 'Captain Bay', ko: '선장 베이', emoji: '🦦', color: '#8d6e63', accent: '#4fc3f7', perk: '2x Shells earned' }
  };
  var JP_COSMETICS = [
    { id: 'captainCap', name: 'Captain Cap', emoji: '🧢' },
    { id: 'bistroBeret', name: 'Bistro Beret', emoji: '🎨' },
    { id: 'flowerCrown', name: 'Flower Crown', emoji: '🌸' },
    { id: 'nacreShell', name: 'Nacre Shell', emoji: '✨' }
  ];
  var JP_ORNAMENTS = [
    { id: 'coralArch', name: 'Coral Arch', emoji: '🪸', color: '#ff7b89' },
    { id: 'lanternPost', name: 'Lantern Post', emoji: '🏮', color: '#ffd166' },
    { id: 'shellFountain', name: 'Shell Fountain', emoji: '⛲', color: '#80e5ff' },
    { id: 'hanokTable', name: 'Tea Table', emoji: '🍵', color: '#c49a6c' },
    { id: 'starfishRug', name: 'Starfish Mat', emoji: '⭐', color: '#ffb703' },
    { id: 'pearlStand', name: 'Pearl Stand', emoji: '🦪', color: '#f8edeb' }
  ];
  var JP_DEFAULT_SHOWTIME = {
    bistro: [
      { prompt: '비빔밥 (Bibimbap)', choices: ['비빔밥', '김밥', '떡볶이'], answer: 0 },
      { prompt: '김밥 (Gimbap)', choices: ['라면', '김밥', '만두'], answer: 1 },
      { prompt: '떡볶이 (Tteokbokki)', choices: ['떡볶이', '불고기', '김치'], answer: 0 },
      { prompt: '만두 (Mandu)', choices: ['파전', '잡채', '만두'], answer: 2 }
    ],
    echo: [
      { prompt: 'Do - Mi - Sol', seq: [0, 1, 2], labels: ['도 Do', '미 Mi', '솔 Sol'] },
      { prompt: 'Sol - Mi - Do', seq: [2, 1, 0], labels: ['도 Do', '미 Mi', '솔 Sol'] },
      { prompt: 'Mi - Sol - Mi', seq: [1, 2, 1], labels: ['도 Do', '미 Mi', '솔 Sol'] }
    ],
    tide: [
      { prompt: 'Catch 바다가 (Sea)!', choices: ['바다', '산', '하늘'], answer: 0 },
      { prompt: 'Catch 진주 (Pearl)!', choices: ['모래', '진주', '파도'], answer: 1 },
      { prompt: 'Catch 거북이 (Turtle)!', choices: ['게', '물고기', '거북이'], answer: 2 },
      { prompt: 'Catch 등대 (Lighthouse)!', choices: ['등대', '배', '섬'], answer: 0 }
    ]
  };
  var JP_DEFAULT_STICKERS = ['🌊 파도', '🐚 조개', '🏮 등불', '🌸 벚꽃', '✨ 반짝', '🐢 쉘리'];

  function jpMuted(){
    if(typeof S !== 'undefined' && S && S.muted) return true;
    if(typeof reefSoundOn === 'function' && !reefSoundOn()) return true;
    if(typeof Sound !== 'undefined' && Sound && typeof Sound.isEnabled === 'function' && !Sound.isEnabled()) return true;
    return false;
  }
  function jpCalm(){
    return typeof reefCalm === 'function' ? !!reefCalm() : false;
  }
  function jpSound(fn){
    if(jpMuted()) return;
    try { fn(); } catch(e){}
  }
  function jpEsc(s){
    if(typeof esc === 'function') return esc(s);
    return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function jpState(){
    var raw = null;
    if(window.WorldState && typeof window.WorldState.get === 'function'){
      raw = window.WorldState.get();
    } else if(typeof reefBoard === 'function'){
      var b = reefBoard();
      raw = b.jamboree || (b.jamboree = {});
    } else {
      raw = {};
    }
    if(!raw.items || typeof raw.items !== 'object') raw.items = {};
    JP_ITEMS.forEach(function(it){
      var v = parseInt(raw.items[it.id], 10);
      raw.items[it.id] = isFinite(v) && v > 0 ? Math.min(99, v) : 0;
    });
    if(!raw.hearts || typeof raw.hearts !== 'object') raw.hearts = {};
    if(!Array.isArray(raw.homeItems)) raw.homeItems = [];
    raw.homeItems = raw.homeItems.filter(function(id){
      return JP_ORNAMENTS.some(function(o){ return o.id === id; });
    }).slice(0, 12);
    if(!Array.isArray(raw.photos)) raw.photos = [];
    raw.photos = raw.photos.slice(0, 12);
    if(!raw.cosmetic || typeof raw.cosmetic !== 'string') raw.cosmetic = '';
    if(!raw.errand || typeof raw.errand !== 'object') raw.errand = { active: false, stops: ['bistro', 'market', 'lighthouse'], index: 0 };
    if(!Array.isArray(raw.errand.stops) || !raw.errand.stops.length) raw.errand.stops = ['bistro', 'market', 'lighthouse'];
    raw.errand.index = Math.max(0, Math.min(raw.errand.stops.length, parseInt(raw.errand.index, 10) || 0));
    return raw;
  }

  function jpSave(){
    jpState();
    if(window.WorldState && typeof window.WorldState.save === 'function'){
      try { window.WorldState.save(); } catch(e){}
    } else if(typeof reefBoardSave === 'function'){
      try { reefBoardSave(); } catch(e){}
    }
  }

  function jpShells(view, delta, why){
    var jp = jpState();
    var mult = (delta > 0 && jp.buddy === 'captain-bay' && (jp.buddyTurns || 0) > 0) ? 2 : 1;
    var amt = delta > 0 ? delta * mult : delta;
    if(typeof reef3dShells === 'function' && view && view.wrap){
      reef3dShells(view, amt, why || 'jamboree');
    } else if(typeof reefBoard === 'function'){
      var b = reefBoard();
      b.shells = Math.max(0, (b.shells || 0) + amt);
      jpSave();
    }
  }

  function jpGetShellCount(){
    if(typeof reefBoard === 'function') return reefBoard().shells || 0;
    return 0;
  }

  function jpAddHeart(residentId, delta){
    if(!residentId) return 0;
    var jp = jpState();
    var cur = parseInt(jp.hearts[residentId], 10) || 0;
    jp.hearts[residentId] = Math.max(0, Math.min(5, cur + (delta || 1)));
    jpSave();
    return jp.hearts[residentId];
  }

  function jpInjectStyles(){
    if(document.getElementById(JP_STYLE_ID)) return;
    var st = document.createElement('style');
    st.id = JP_STYLE_ID;
    st.textContent =
      '.jp-modal{position:fixed;inset:0;z-index:9050;display:flex;align-items:center;justify-content:center;background:rgba(9,24,42,.56);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);padding:max(10px,env(safe-area-inset-top,0px)) max(10px,env(safe-area-inset-right,0px)) max(10px,env(safe-area-inset-bottom,0px)) max(10px,env(safe-area-inset-left,0px));}' +
      '.jp-card{width:min(520px,100%);max-height:calc(100dvh - 24px);overflow-y:auto;-webkit-overflow-scrolling:touch;box-sizing:border-box;border-radius:18px;background:linear-gradient(160deg,#fffdf6,#eef8fb);color:#173247;box-shadow:0 18px 42px rgba(7,20,34,.35);border:2px solid rgba(255,214,102,.7);padding:12px 14px;display:flex;flex-direction:column;gap:8px;font-family:inherit;}' +
      '.jp-head{display:flex;align-items:center;justify-content:space-between;gap:8px;}' +
      '.jp-head h3{margin:0;font-size:16px;line-height:1.2;}' +
      '.jp-pill{background:#fff3c4;border:1px solid #f0c44d;border-radius:999px;padding:3px 9px;font-size:12px;font-weight:700;flex:none;}' +
      '.jp-grid3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;}' +
      '.jp-grid2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;}' +
      '.jp-tile{background:#fff;border:1.5px solid #cfe6ef;border-radius:12px;padding:8px 6px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:4px;}' +
      '.jp-tile b{font-size:12px;line-height:1.2;}.jp-tile small{font-size:10px;color:#4f6d82;line-height:1.18;}' +
      '.jp-emoji{font-size:22px;line-height:1;}' +
      '.jp-btn{border:none;border-radius:10px;padding:7px 11px;min-height:34px;font-size:12px;font-weight:700;cursor:pointer;background:#e1f2f7;color:#143b54;}' +
      '.jp-btn.main{background:#ff9f43;color:#fff;}' +
      '.jp-btn.good{background:#2ec4b6;color:#fff;}' +
      '.jp-btn:disabled{opacity:.45;cursor:not-allowed;}' +
      '.jp-row{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;}' +
      '@media(max-width:520px){.jp-grid3{grid-template-columns:1fr;gap:7px;}.jp-card{padding:11px 12px;gap:7px;}.jp-tile{display:grid;grid-template-columns:34px minmax(0,1fr) auto;align-items:center;text-align:left;padding:8px 10px;gap:6px 10px;}.jp-tile .jp-emoji{font-size:24px;grid-row:span 2;justify-self:center;}.jp-tile .jp-info{display:flex;flex-direction:column;gap:2px;min-width:0;}.jp-tile b{font-size:13px;}.jp-tile small{font-size:11px;}.jp-tile .jp-row{grid-column:3;grid-row:span 2;width:auto !important;flex-direction:column;align-items:stretch;gap:4px;}}' +
      '.jp-bar{height:8px;width:100%;background:#d8edf3;border-radius:999px;overflow:hidden;}' +
      '.jp-bar>i{display:block;height:100%;background:linear-gradient(90deg,#2ec4b6,#ffb703);transition:width .1s linear;}' +
      '.jp-kiko-hint{position:absolute;left:50%;bottom:84px;transform:translateX(-50%);z-index:38;max-width:min(320px,88vw);background:#fffef8;color:#163348;border:2px solid #ffd166;border-radius:16px;padding:7px 12px;font-size:13px;font-weight:600;box-shadow:0 8px 20px rgba(8,25,40,.22);display:flex;align-items:center;gap:7px;cursor:pointer;}' +
      '.jp-banner{position:absolute;top:54px;left:50%;transform:translateX(-50%);z-index:39;background:linear-gradient(90deg,#16425b,#2a6f97);color:#fff;border:1.5px solid #ffd166;border-radius:999px;padding:6px 14px;font-size:12px;font-weight:700;box-shadow:0 6px 18px rgba(0,0,0,.25);display:flex;align-items:center;gap:8px;white-space:nowrap;}' +
      '.jp-cam-frame{position:relative;height:150px;border-radius:12px;overflow:hidden;border:2px solid #2ec4b6;background:#0e3147;display:flex;align-items:center;justify-content:center;}' +
      '.jp-cam-frame img{width:100%;height:100%;object-fit:cover;}' +
      '.jp-cam-sticker{position:absolute;right:10px;bottom:8px;background:rgba(255,255,255,.92);color:#173247;border-radius:999px;padding:3px 9px;font-size:13px;font-weight:700;box-shadow:0 2px 8px rgba(0,0,0,.2);}';
    document.head.appendChild(st);
  }

  function jpEnsureCtx(view){
    if(!view) return null;
    if(view._jp) return view._jp;
    var THREE = window.THREE;
    var ctx = {
      root: THREE ? new THREE.Group() : null,
      disposables: [],
      particles: [],
      counterProps: [],
      buddyGroup: null,
      parcelGroup: null,
      clamGroup: null,
      showtimeGroup: null,
      tunnelGroup: null,
      rideGroup: null,
      homeGroup: null,
      festivalGroup: null,
      lanterns: [],
      activeModal: null,
      hintEl: null,
      hintTimer: 0,
      bannerEl: null,
      bannerTimer: 0,
      kikoEmoteUntil: 0,
      shortcutAnim: null,
      rideAnim: null,
      clamAnim: null,
      flashBeacon: null
    };
    if(ctx.root && view.scene){
      ctx.root.name = 'JamboreePlayRoot';
      view.scene.add(ctx.root);
    }
    view._jp = ctx;
    return ctx;
  }

  function jpTrack(ctx, obj){
    if(!ctx || !obj) return obj;
    ctx.disposables.push(obj);
    return obj;
  }

  function jpDisposeObj(obj){
    if(!obj) return;
    if(obj.traverse){
      obj.traverse(function(n){
        if(n.geometry && typeof n.geometry.dispose === 'function') n.geometry.dispose();
        if(n.material){
          var mats = Array.isArray(n.material) ? n.material : [n.material];
          mats.forEach(function(m){
            if(m && m.map && typeof m.map.dispose === 'function') m.map.dispose();
            if(m && typeof m.dispose === 'function') m.dispose();
          });
        }
      });
    } else {
      if(obj.geometry && typeof obj.geometry.dispose === 'function') obj.geometry.dispose();
      if(obj.material && typeof obj.material.dispose === 'function') obj.material.dispose();
    }
  }

  function jpClearGroup(group){
    if(!group) return;
    while(group.children.length){
      var ch = group.children[0];
      group.remove(ch);
      jpDisposeObj(ch);
    }
  }

  function jpMat(color, opts){
    var THREE = window.THREE;
    if(!THREE) return null;
    if(typeof R3 !== 'undefined' && R3.q >= 2){
      var o = Object.assign({ color: color }, opts || {});
      delete o.roughness; delete o.metalness;
      return new THREE.MeshLambertMaterial(o);
    }
    return new THREE.MeshStandardMaterial(Object.assign({ color: color, roughness: 0.45, metalness: 0.1 }, opts || {}));
  }

  function jpMesh(geo, mat, x, y, z){
    var THREE = window.THREE;
    var m = new THREE.Mesh(geo, mat);
    if(x != null) m.position.set(x, y || 0, z || 0);
    return m;
  }

  function jpCloseModal(view){
    var ctx = view && view._jp;
    if(ctx && ctx.activeModal){
      ctx.activeModal.remove();
      ctx.activeModal = null;
    }
  }

  function jpShowModal(view, html){
    if(!view || !view.wrap) return null;
    jpInjectStyles();
    jpCloseModal(view);
    document.querySelectorAll('.r3-panel, .r3-map').forEach(function(n){ n.remove(); });
    document.querySelectorAll('.r3-menu.open').forEach(function(n){ n.remove(); });
    var ctx = jpEnsureCtx(view);
    var el = document.createElement('div');
    el.className = 'jp-modal';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.innerHTML = '<div class="jp-card">' + html + '</div>';
    el.addEventListener('click', function(e){
      e.stopPropagation();
      if(e.target === el) jpCloseModal(view);
    });
    el.addEventListener('pointerdown', function(e){ e.stopPropagation(); });
    el.addEventListener('keydown', function(e){ if(e.key === 'Escape'){ e.preventDefault(); jpCloseModal(view); } });
    view.wrap.appendChild(el);
    ctx.activeModal = el;
    return el;
  }

  function jpShowBanner(view, text, ms, koOpts){
    if(!view || !view.wrap) return;
    jpInjectStyles();
    var ctx = jpEnsureCtx(view);
    if(ctx.bannerEl) ctx.bannerEl.remove();
    clearTimeout(ctx.bannerTimer);
    var b = document.createElement('div');
    b.className = 'jp-banner';
    if(koOpts && koOpts.ko && window.WorldWords && typeof window.WorldWords.render === 'function'){
      b.innerHTML = '<div class="jp-banner-ko">' + window.WorldWords.render(koOpts.ko, koOpts.gloss || '') + '</div>' +
        '<div class="jp-banner-en">' + jpEsc(text) + '</div>';
    } else {
      b.textContent = text;
    }
    view.wrap.appendChild(b);
    ctx.bannerEl = b;
    ctx.bannerTimer = setTimeout(function(){
      if(ctx.bannerEl === b){ b.remove(); ctx.bannerEl = null; }
    }, ms || 2600);
  }

  /* ---- 1. Bok's 3D Counter Miniatures & Shop ---- */
  function jpBuildCounterProps(view){
    var THREE = window.THREE;
    var ctx = jpEnsureCtx(view);
    if(!THREE || !ctx || !ctx.root) return;
    ctx.counterProps.forEach(function(p){ if(p.parent) p.parent.remove(p); jpDisposeObj(p); });
    ctx.counterProps.length = 0;

    var stall = view.regionPeople && view.regionPeople.stall;
    var basePos = new THREE.Vector3(0, 0.8, 0);
    if(stall && stall.position){
      if(typeof stall.updateMatrixWorld === 'function') stall.updateMatrixWorld(true);
      var box = new THREE.Box3().setFromObject(stall);
      basePos.set(stall.position.x, box.min.y + (box.max.y - box.min.y) * 0.44, stall.position.z + 0.35);
    } else if(view.spaces){
      var shopSp = view.spaces.find(function(s){ return s.kind === 'shop'; });
      if(!shopSp) return;
      basePos.set(shopSp.x + 1.1, (shopSp.y || 0) + 0.85, shopSp.z);
    } else {
      return;
    }

    // 1. Double Dice (twin golden cubes)
    var g1 = new THREE.Group();
    g1.add(jpMesh(new THREE.BoxGeometry(0.18, 0.18, 0.18), jpMat('#ffd166', { metalness: 0.35 }), -0.09, 0.09, 0));
    g1.add(jpMesh(new THREE.BoxGeometry(0.16, 0.16, 0.16), jpMat('#ffe89e', { metalness: 0.35 }), 0.11, 0.08, 0.05));
    g1.position.set(basePos.x - 0.42, basePos.y, basePos.z);

    // 2. Compass Die (octahedron + teal ring)
    var g2 = new THREE.Group();
    g2.add(jpMesh(new THREE.OctahedronGeometry(0.14, 0), jpMat('#2ec4b6', { roughness: 0.25 }), 0, 0.14, 0));
    var ring = jpMesh(new THREE.TorusGeometry(0.16, 0.025, 8, 20), jpMat('#f4a261', { metalness: 0.5 }), 0, 0.04, 0);
    ring.rotation.x = Math.PI / 2;
    g2.add(ring);
    g2.position.set(basePos.x, basePos.y, basePos.z);

    // 3. Current Whistle (spiral cone + mouthpiece)
    var g3 = new THREE.Group();
    var cone = jpMesh(new THREE.ConeGeometry(0.11, 0.28, 12), jpMat('#ff8fa3'), 0, 0.11, 0);
    cone.rotation.z = Math.PI * 0.38;
    g3.add(cone);
    g3.add(jpMesh(new THREE.CylinderGeometry(0.035, 0.045, 0.12, 10), jpMat('#ffd166'), -0.14, 0.08, 0));
    g3.position.set(basePos.x + 0.42, basePos.y, basePos.z);

    if(typeof R3 !== 'undefined' && R3.q >= 2 && typeof reef3dMerge === 'function' && view.rig && view.bake){
      var allG = new THREE.Group();
      allG.add(g1, g2, g3);
      var mergedProps = reef3dMerge(allG, view.rig, view.bake, 1200);
      mergedProps.userData.baseY = 0;
      mergedProps.userData.phase = 0;
      ctx.root.add(mergedProps);
      ctx.counterProps.push(mergedProps);
      jpTrack(ctx, mergedProps);
    } else {
      [g1, g2, g3].forEach(function(g, idx){
        g.userData.baseY = basePos.y;
        g.userData.phase = idx * 1.4;
        ctx.root.add(g);
        ctx.counterProps.push(g);
        jpTrack(ctx, g);
      });
    }
  }

  function jpOpenBokShop(view){
    if(!view) return;
    var jp = jpState();
    var ww = window.WorldWords && typeof window.WorldWords.render === 'function' ? window.WorldWords.render : null;
    var greetKo = '어서 오세요! 오늘은 뭐가 필요하세요?';
    var greetGloss = '어서=welcome=어서 오세요;오세요=come in=어서 오세요;오늘은=today=오늘;뭐가=what=뭐;필요하세요=do you need=필요해요';
    var greetEn = 'Welcome! What do you need today?';
    function renderCards(){
      var shells = jpGetShellCount();
      return JP_ITEMS.map(function(it){
        var own = jp.items[it.id] || 0;
        var koHTML = ww ? ww(it.ko, it.ko + '=' + it.name) : jpEsc(it.ko);
        return '<div class="jp-tile">' +
          '<span class="jp-emoji" aria-hidden="true">' + it.emoji + '</span>' +
          '<div class="jp-info"><b>' + jpEsc(it.name) + '</b>' +
          '<small class="jp-item-ko">' + koHTML + ' · ' + jpEsc(it.desc) + '</small>' +
          '<small>Owned: <b>' + own + '</b></small></div>' +
          '<div class="jp-row" style="width:100%;justify-content:center">' +
            '<button type="button" class="jp-btn main" data-jp-buy="' + it.id + '"' + (shells < it.cost ? ' disabled' : '') + '>🐚 ' + it.cost + '</button>' +
            '<button type="button" class="jp-btn good" data-jp-use="' + it.id + '"' + (own < 1 ? ' disabled' : '') + '>Use</button>' +
          '</div></div>';
      }).join('');
    }
    var modal = jpShowModal(view,
      '<div class="jp-head"><h3>🦀 Bok\'s Jamboree Counter</h3><span class="jp-pill" data-jp-shells>🐚 ' + jpGetShellCount() + '</span></div>' +
      '<div class="jp-bok-say" data-bok-say>' +
        '<div class="jp-bok-line">' + (ww ? ww(greetKo, greetGloss) : jpEsc(greetKo)) + '</div>' +
        '<div class="jp-bok-tools"><button type="button" class="jp-btn" data-bok-hear aria-label="Hear Bok">🔊</button>' +
        '<button type="button" class="jp-btn" data-bok-en>English</button></div>' +
        '<small class="jp-bok-en" data-bok-en-txt hidden>' + jpEsc(greetEn) + '</small>' +
      '</div>' +
      '<div class="jp-grid3" data-jp-grid>' + renderCards() + '</div>' +
      '<div class="jp-row"><small>Tap any Korean word to hear & save it!</small>' +
      '<button type="button" class="jp-btn" data-jp-close>Close</button></div>'
    );
    if(!modal) return;
    jpSound(function(){ Sound.bloop(660, 0, 0.05); });
    modal.addEventListener('click', function(e){
      if(e.target.closest('[data-bok-hear]')){
        if(!jpMuted() && typeof Speech !== 'undefined' && Speech && typeof Speech.speak === 'function'){
          try { Speech.speak(greetKo); } catch(_e){}
        }
        return;
      }
      var enBtn = e.target.closest('[data-bok-en]');
      if(enBtn){
        var enEl = modal.querySelector('[data-bok-en-txt]');
        if(enEl){ enEl.hidden = !enEl.hidden; enBtn.textContent = enEl.hidden ? 'English' : 'Hide'; }
        return;
      }
      var buy = e.target.closest('[data-jp-buy]');
      var use = e.target.closest('[data-jp-use]');
      if(buy){
        var it = JP_ITEMS.find(function(x){ return x.id === buy.dataset.jpBuy; });
        if(!it || jpGetShellCount() < it.cost) return;
        jpShells(view, -it.cost, 'bok-item');
        jp.items[it.id] = (jp.items[it.id] || 0) + 1;
        jpSave();
        jpSound(function(){ Sound.sessionStart(); });
        if(typeof Learner !== 'undefined' && typeof Learner.record === 'function'){
          try { Learner.record(it.ko, 'read', 'good', { mode: 'bok-shop' }); } catch(_e){}
        }
        var lineEl = modal.querySelector('.jp-bok-line');
        if(lineEl){
          var thx = '감사합니다! 잘 쓰세요!';
          lineEl.innerHTML = ww ? ww(thx, '감사합니다=thank you=감사합니다;잘=well;쓰세요=please use it') : jpEsc(thx);
        }
        var enTxt = modal.querySelector('[data-bok-en-txt]');
        if(enTxt) enTxt.textContent = 'Thank you! Use it well!';
        modal.querySelector('[data-jp-shells]').textContent = '🐚 ' + jpGetShellCount();
        modal.querySelector('[data-jp-grid]').innerHTML = renderCards();
      } else if(use){
        jpCloseModal(view);
        JamboreePlay.useItem(view, use.dataset.jpUse);
      } else if(e.target.closest('[data-jp-close]')){
        jpCloseModal(view);
      }
    });
  }

  function jpUseItem(view, itemId){
    var jp = jpState();
    var it = JP_ITEMS.find(function(x){ return x.id === itemId; });
    if(!it) return false;
    if((jp.items[itemId] || 0) < 1){
      jpKikoHint(view, 'Visit Bok\'s counter to pick up ' + it.name + '!');
      return false;
    }
    jp.items[itemId]--;
    jp.activeItem = itemId;
    if(itemId === 'doubleDice' && typeof reefBoard === 'function'){
      reefBoard().dbl = (reefBoard().dbl || 0) + 1;
    }
    jpSave();
    jpSound(function(){ Sound.bloop(880, 0, 0.08); });
    jpRollEffect(view, 10);
    if(itemId === 'currentWhistle'){
      jpTriggerBubbleShortcut(view);
    } else {
      jpShowBanner(view, it.emoji + ' ' + it.name + ' ready for your next roll!', 2600, { ko: '주사위 준비됐어요!', gloss: '주사위=dice;준비됐어요=is ready' });
    }
    return true;
  }

  /* ---- 2. Roll Sparkle & Landing Puffs ---- */
  function jpSpawnBurst(view, pos, color, count, speed){
    var THREE = window.THREE;
    var ctx = jpEnsureCtx(view);
    if(!THREE || !ctx || !ctx.root || !pos) return;
    var n = jpCalm() ? Math.min(4, count || 6) : (count || 12);
    for(var i = 0; i < n; i++){
      var a = (i / n) * Math.PI * 2 + Math.random() * 0.4;
      var sp = (speed || 1.4) * (0.6 + Math.random() * 0.6);
      var m = jpMesh(new THREE.SphereGeometry(0.08 + Math.random() * 0.05, 8, 6), jpMat(color, { transparent: true, opacity: 0.9, emissive: color, emissiveIntensity: 0.35 }), pos.x, pos.y + 0.35, pos.z);
      ctx.root.add(m);
      ctx.particles.push({
        mesh: m,
        vx: Math.cos(a) * sp,
        vy: jpCalm() ? 0.25 : (1.1 + Math.random() * 1.1),
        vz: Math.sin(a) * sp,
        life: 0,
        maxLife: 0.65 + Math.random() * 0.25
      });
    }
  }

  function jpRollEffect(view, count){
    if(!view || !view.guide) return;
    var p = view.guide.position;
    jpSpawnBurst(view, p, '#ffd166', count || 10, 1.5);
    jpSpawnBurst(view, p, '#7ef5e8', Math.max(4, Math.floor((count || 10) / 2)), 1.1);
  }

  /* ---- 3. Jamboree Buddies ---- */
  function jpBuildBuddyMesh(residentId){
    var THREE = window.THREE;
    if(!THREE) return null;
    var meta = JP_BUDDIES[residentId] || JP_BUDDIES['taxi-squid'];
    var g = new THREE.Group();
    var bodyMat = jpMat(meta.color);
    var accMat = jpMat(meta.accent);
    // Grounded base & body at y >= 0
    g.add(jpMesh(new THREE.SphereGeometry(0.28, 16, 12), bodyMat, 0, 0.34, 0));
    g.add(jpMesh(new THREE.SphereGeometry(0.18, 14, 10), bodyMat, 0, 0.62, 0.04));
    // Eyes
    var eyeM = jpMat('#1a2b3c');
    g.add(jpMesh(new THREE.SphereGeometry(0.04, 8, 6), eyeM, 0.08, 0.64, 0.19));
    g.add(jpMesh(new THREE.SphereGeometry(0.04, 8, 6), eyeM, -0.08, 0.64, 0.19));
    // Signature perk prop resting on head/body
    var hat = jpMesh(new THREE.CylinderGeometry(0.12, 0.16, 0.09, 12), accMat, 0, 0.8, 0.02);
    g.add(hat);
    // Grounded fins/tentacles
    for(var i = 0; i < 4; i++){
      var a = (i / 4) * Math.PI * 2 + 0.4;
      g.add(jpMesh(new THREE.SphereGeometry(0.09, 8, 6), bodyMat, Math.cos(a) * 0.22, 0.09, Math.sin(a) * 0.22));
    }
    // Translucent turquoise ripple aura ring beneath active buddy
    var aura = jpMesh(
      new THREE.TorusGeometry(0.42, 0.035, 8, 20),
      jpMat('#48cae4', { transparent: true, opacity: 0.55, emissive: '#2ec4b6', emissiveIntensity: 0.45 }),
      0, 0.03, 0
    );
    aura.rotation.x = Math.PI / 2;
    g.add(aura);
    return g;
  }

  function jpInviteBuddy(view, residentId){
    var id = JP_BUDDIES[residentId] ? residentId : 'taxi-squid';
    var jp = jpState();
    jp.buddy = id;
    jp.buddyTurns = 3;
    jpAddHeart(id, 1);
    jpSave();
    var ctx = jpEnsureCtx(view);
    if(ctx && ctx.root && window.THREE){
      if(ctx.buddyGroup){ ctx.root.remove(ctx.buddyGroup); jpDisposeObj(ctx.buddyGroup); }
      ctx.buddyGroup = jpBuildBuddyMesh(id);
      if(ctx.buddyGroup){
        var base = (view.crab && view.crab.position) || (view.guide && view.guide.position) || new window.THREE.Vector3();
        ctx.buddyGroup.position.set(base.x - 1.1, base.y, base.z - 0.9);
        ctx.root.add(ctx.buddyGroup);
      }
    }
    var meta = JP_BUDDIES[id];
    jpSound(function(){ Sound.sessionStart(); });
    jpShowBanner(view, meta.emoji + ' ' + meta.name + ' joined for 3 turns! (' + meta.perk + ')');
  }

  /* ---- 4. 20-Second Showtime 3D Micro-Minigames & Giant-Clam Shell Game ---- */
  function jpNormalizeSticker(s){
    if(!s) return '🐚 Coral Cove';
    if(typeof s === 'string') return s;
    var ic = s.icon || s.emoji || '';
    var lb = s.label || s.name || s.id || '';
    return (ic ? ic + ' ' : '') + lb;
  }

  function jpBuildFsrsShowtimePrompts(gameId){
    if(gameId !== 'bistro' && gameId !== 'tide') return null;
    var pool = [], seen = {};
    function addPair(ko, en, dueBoost){
      var k = String(ko || '').trim().replace(/[.?!~]+$/, '');
      var e = String(en || '').trim();
      if(!k || !e || !/[가-힣]/.test(k) || k.length > 18 || e.length > 34) return;
      if(seen[k]){ if(dueBoost) seen[k].boost = Math.max(seen[k].boost, dueBoost); return; }
      var entry = { ko: k, en: e, boost: dueBoost || 0 };
      seen[k] = entry; pool.push(entry);
    }
    var dueMap = {};
    try {
      if(typeof Learner !== 'undefined' && typeof Learner.due === 'function'){
        Learner.due().forEach(function(d){ if(d && d.key) dueMap[d.key] = 3; });
      }
    } catch(e){}
    // 1. Gather glosses from Harbor Town conversations (natural spoken Korean + English)
    try {
      if(typeof TOWN_FOLK !== 'undefined' && Array.isArray(TOWN_FOLK)){
        TOWN_FOLK.forEach(function(f){
          Object.keys(f.nodes || {}).forEach(function(nid){
            var nd = f.nodes[nid];
            (nd.c || []).forEach(function(c){
              if(c.g === 'best' && c.ko && c.en && c.ko.length <= 16){
                var lk = typeof learnerKey === 'function' ? learnerKey(c.ko) : c.ko;
                addPair(c.ko, c.en, dueMap[lk] ? 3 : 1);
              }
              String(c.w || '').split(';').forEach(function(seg){
                var p = seg.split('=');
                if(p[0] && p[1] && p[0].length >= 2 && p[0].length <= 10 && p[1].indexOf('(') < 0){
                  var lk2 = typeof learnerKey === 'function' ? learnerKey(p[0]) : p[0];
                  addPair(p[0], p[1], dueMap[lk2] ? 3 : 1);
                }
              });
            });
          });
        });
      }
    } catch(e){}
    // 2. Prioritize Learner due / weak items from My Words if present
    try {
      if(typeof S !== 'undefined' && S && Array.isArray(S.myWords)){
        S.myWords.forEach(function(w){
          if(w && w.ko && w.en){
            var lk = typeof learnerKey === 'function' ? learnerKey(w.ko) : w.ko;
            addPair(w.ko, w.en, dueMap[lk] ? 4 : 2);
          }
        });
      }
    } catch(e){}
    if(pool.length < 4) return null;
    pool.sort(function(a, b){ return (b.boost - a.boost) || (Math.random() - 0.5); });
    var picked = pool.slice(0, 6);
    var ch = gameId === 'tide' ? 'hear' : 'recall';
    function pairScore(a, b){
      var s = 0;
      if(a.ko.length >= 2 && b.ko.length >= 2 && a.ko.slice(-2) === b.ko.slice(-2)) s += 4;
      if(Math.abs(a.ko.length - b.ko.length) <= 2) s += 3;
      if(a.ko.split(/\s+/).length === b.ko.split(/\s+/).length) s += 1;
      for(var i = 0; i < a.ko.length; i++){
        var chA = a.ko.charAt(i);
        if(/[가-힣]/.test(chA) && b.ko.indexOf(chA) >= 0){ s += 2; break; }
      }
      return s;
    }
    var mapped = picked.map(function(target){
      var others = pool.filter(function(x){ return x.ko !== target.ko && x.en !== target.en; });
      if(others.length < 2) others = pool.filter(function(x){ return x.ko !== target.ko; });
      if(others.length < 2) return null;
      others.sort(function(a, b){ return pairScore(target, b) - pairScore(target, a); });
      var top = others.slice(0, Math.min(5, others.length));
      top.sort(function(){ return Math.random() - 0.5; });
      var opts = [target.ko, top[0].ko, top[1].ko];
      var ansIdx = Math.floor(Math.random() * 3);
      if(ansIdx !== 0){ var tmp = opts[0]; opts[0] = opts[ansIdx]; opts[ansIdx] = tmp; }
      return {
        prompt: gameId === 'tide' ? ('Catch: ' + target.en) : ('Order: ' + target.en),
        ko: target.ko,
        en: target.en,
        choices: opts,
        answer: ansIdx,
        channel: ch,
        isFsrs: true
      };
    }).filter(Boolean);
    return mapped.length >= 4 ? mapped : null;
  }

  function jpGetShowtimeData(gameId){
    var fsrsPrompts = jpBuildFsrsShowtimePrompts(gameId);
    if(fsrsPrompts && fsrsPrompts.length >= 4) return fsrsPrompts;
    var def = JP_DEFAULT_SHOWTIME[gameId] || JP_DEFAULT_SHOWTIME.bistro;
    if(window.CulturePacks && typeof window.CulturePacks.getShowtimePrompts === 'function'){
      try {
        var res = window.CulturePacks.getShowtimePrompts(gameId);
        // Only adopt pack prompts that actually carry choices/labels for this Showtime format
        if(Array.isArray(res) && res.length && (Array.isArray(res[0].choices) || Array.isArray(res[0].labels))){
          return res;
        }
      } catch(e){}
    }
    return def;
  }

  function jpStartShowtime(view, gameId){
    if(!view) return;
    var gid = (gameId === 'echo' || gameId === 'tide') ? gameId : 'bistro';
    var titles = { bistro: '🍜 Bistro Rush', echo: '🎶 Echo Pipe Choir', tide: '🌊 Tide Scoop' };
    var instructions = {
      bistro: 'Tap the Korean dish that matches each customer\'s order before time runs out!',
      echo: 'Tap the Korean note matching the highlighted pitch!',
      tide: 'Catch the matching Korean word before the tide rolls out!'
    };
    var prompts = jpGetShowtimeData(gid);
    var round = 0, score = 0, timeLeft = 20.0, done = false;
    var ctx = jpEnsureCtx(view);

    // Spawn 3D Showtime stage props in front of Shelly
    if(ctx && ctx.root && window.THREE && view.guide){
      if(ctx.showtimeGroup){ ctx.root.remove(ctx.showtimeGroup); jpDisposeObj(ctx.showtimeGroup); }
      ctx.showtimeGroup = new window.THREE.Group();
      var gp = view.guide.position;
      for(var i = -1; i <= 1; i++){
        var prop = gid === 'echo'
          ? jpMesh(new window.THREE.CylinderGeometry(0.18, 0.22, 0.7 + (i + 1) * 0.22, 14), jpMat(['#ff7b89', '#ffd166', '#2ec4b6'][i + 1]), gp.x + i * 0.9, gp.y + 0.45, gp.z + 1.5)
          : jpMesh(new window.THREE.SphereGeometry(0.26, 14, 10), jpMat(['#ff9f43', '#2ec4b6', '#ffd166'][i + 1]), gp.x + i * 0.9, gp.y + 0.35, gp.z + 1.5);
        ctx.showtimeGroup.add(prop);
      }
      ctx.root.add(ctx.showtimeGroup);
    }

    var isFsrsRun = !!(prompts && prompts[0] && prompts[0].isFsrs);
    var modal = jpShowModal(view,
      '<div class="jp-head"><h3>' + titles[gid] + '</h3><div style="display:flex;gap:6px;align-items:center">' +
        (isFsrsRun ? '<span class="jp-pill" style="background:#e2f6f4;color:#115d59">FSRS Review</span>' : '') +
        '<span class="jp-pill" data-st-score>Score: 0</span></div></div>' +
      '<p style="margin:0;font-size:12px;color:#41637a;text-align:center">' + jpEsc(instructions[gid]) + '</p>' +
      '<div class="jp-bar"><i data-st-bar style="width:100%"></i></div>' +
      '<div style="display:flex;align-items:center;justify-content:center;gap:8px;padding:6px 4px">' +
        '<div data-st-body style="text-align:center;font-weight:800;font-size:16px;color:#12344d"></div>' +
        '<button type="button" class="jp-btn" data-st-say style="padding:4px 9px;font-size:12px" hidden>🔊 Listen</button>' +
      '</div>' +
      '<div data-st-fb style="text-align:center;font-size:12px;min-height:16px;font-weight:700;color:#1b8a7a"></div>' +
      '<div class="jp-grid3" data-st-opts></div>' +
      '<div class="jp-row"><small data-st-time>20.0s left</small><button type="button" class="jp-btn" data-st-quit>Finish</button></div>'
    );
    if(!modal) return;

    function finish(){
      if(done) return;
      done = true;
      clearInterval(timer);
      if(ctx && ctx.showtimeGroup && ctx.root){ ctx.root.remove(ctx.showtimeGroup); jpDisposeObj(ctx.showtimeGroup); ctx.showtimeGroup = null; }
      var reward = Math.max(3, score * 3);
      jpShells(view, reward, 'showtime-' + gid);
      jpRollEffect(view, 12);
      jpCloseModal(view);
      jpShowBanner(view, titles[gid] + ' complete! +' + reward + ' 🐚');
    }

    function renderRound(){
      var item = prompts[round % prompts.length];
      var body = modal.querySelector('[data-st-body]');
      var opts = modal.querySelector('[data-st-opts]');
      if(!body || !opts) return;
      var promptText = item.prompt || 'Match!';
      if(gid === 'bistro'){
        var m = promptText.match(/\(([^)]+)\)/);
        body.textContent = m ? ('Order: ' + m[1]) : (/^Order:\s*/i.test(promptText) ? promptText : ('Order: ' + promptText));
      } else {
        body.textContent = promptText;
      }
      var labels = item.choices || item.labels || ['비빔밥', '김밥', '떡볶이'];
      var target = typeof item.answer === 'number' ? item.answer : (item.seq ? item.seq[0] : 0);
      opts.innerHTML = labels.map(function(lb, idx){
        return '<button type="button" class="jp-btn main" style="padding:10px 6px;font-size:14px" data-st-pick="' + idx + '">' + jpEsc(lb) + '</button>';
      }).join('');
      opts.dataset.target = String(target);
      opts.dataset.correctLabel = String(labels[target] || '');
      opts.dataset.correctKo = String(item.ko || labels[target] || '');
      opts.dataset.channel = String(item.channel || (gid === 'tide' ? 'hear' : 'recall'));
      var sayBtn = modal.querySelector('[data-st-say]');
      if(sayBtn){
        var hasKo = /[가-힣]/.test(opts.dataset.correctKo);
        sayBtn.hidden = !hasKo;
        if(hasKo && gid === 'tide' && !jpMuted() && typeof Speech !== 'undefined' && Speech && typeof Speech.speak === 'function'){
          try { Speech.speak(opts.dataset.correctKo); } catch(e){}
        }
      }
    }

    renderRound();
    var last = performance.now();
    var timer = setInterval(function(){
      if(!document.body.contains(modal)){ clearInterval(timer); return; }
      var now = performance.now();
      timeLeft = Math.max(0, timeLeft - (now - last) / 1000);
      last = now;
      var bar = modal.querySelector('[data-st-bar]');
      var tm = modal.querySelector('[data-st-time]');
      if(bar) bar.style.width = (timeLeft / 20 * 100).toFixed(1) + '%';
      if(tm) tm.textContent = timeLeft.toFixed(1) + 's left';
      if(timeLeft <= 0) finish();
    }, 100);

    modal.addEventListener('click', function(e){
      if(e.target.closest('[data-st-say]')){
        var optsSay = modal.querySelector('[data-st-opts]');
        var koSay = optsSay && optsSay.dataset.correctKo;
        if(koSay && !jpMuted() && typeof Speech !== 'undefined' && Speech && typeof Speech.speak === 'function'){
          try { Speech.speak(koSay); } catch(err){}
        }
        return;
      }
      var pick = e.target.closest('[data-st-pick]');
      if(pick){
        var optsEl = modal.querySelector('[data-st-opts]');
        var fbEl = modal.querySelector('[data-st-fb]');
        var target = parseInt(optsEl.dataset.target, 10);
        var isRight = parseInt(pick.dataset.stPick, 10) === target;
        var recKo = optsEl.dataset.correctKo || '';
        if(recKo && /[가-힣]/.test(recKo) && typeof Learner !== 'undefined' && typeof Learner.record === 'function'){
          try { Learner.record(recKo, optsEl.dataset.channel || 'recall', isRight ? 'good' : 'again', { mode: 'showtime-' + gid }); } catch(err){}
        }
        if(isRight){
          score++;
          jpSound(function(){ Sound.bloop(1040, 0, 0.06); });
          modal.querySelector('[data-st-score]').textContent = 'Score: ' + score;
          if(fbEl){ fbEl.style.color = '#1b8a7a'; fbEl.textContent = '✓ ' + optsEl.dataset.correctLabel + '!'; }
        } else {
          jpSound(function(){ Sound.bloop(320, 0, 0.05); });
          if(fbEl){ fbEl.style.color = '#c85a32'; fbEl.textContent = 'That was ' + optsEl.dataset.correctLabel; }
        }
        round++;
        renderRound();
      } else if(e.target.closest('[data-st-quit]')){
        finish();
      }
    });
  }

  function jpStartClamShellGame(view){
    if(!view) return;
    var ctx = jpEnsureCtx(view);
    var winner = Math.floor(Math.random() * 3);
    var canPick = false;

    if(ctx && ctx.root && window.THREE && view.guide){
      if(ctx.clamGroup){ ctx.root.remove(ctx.clamGroup); jpDisposeObj(ctx.clamGroup); }
      ctx.clamGroup = new window.THREE.Group();
      var gp = view.guide.position;
      for(var i = 0; i < 3; i++){
        var clam = new window.THREE.Group();
        var bot = jpMesh(new window.THREE.SphereGeometry(0.32, 14, 8, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5), jpMat('#ffcad4'), 0, 0.16, 0);
        var top = jpMesh(new window.THREE.SphereGeometry(0.32, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.5), jpMat('#f4acb7'), 0, 0.18, 0);
        clam.add(bot, top);
        if(i === winner){
          clam.add(jpMesh(new window.THREE.SphereGeometry(0.11, 12, 10), jpMat('#fff8d6', { emissive: '#ffd166', emissiveIntensity: 0.4 }), 0, 0.22, 0));
        }
        clam.position.set(gp.x + (i - 1) * 1.15, gp.y, gp.z + 1.7);
        clam.userData.slot = i;
        ctx.clamGroup.add(clam);
      }
      ctx.root.add(ctx.clamGroup);
      ctx.clamAnim = { t: 0, dur: jpCalm() ? 0.3 : 1.6 };
    }

    var modal = jpShowModal(view,
      '<div class="jp-head"><h3>🦪 Giant-Clam Shell Game</h3><span class="jp-pill">Win a Pearl!</span></div>' +
      '<p data-clam-msg style="margin:2px 0;font-size:13px;text-align:center">Watch the golden pearl... shuffling clams!</p>' +
      '<div class="jp-grid3">' +
        '<button type="button" class="jp-btn main" data-clam="0" disabled>Left Clam</button>' +
        '<button type="button" class="jp-btn main" data-clam="1" disabled>Center Clam</button>' +
        '<button type="button" class="jp-btn main" data-clam="2" disabled>Right Clam</button>' +
      '</div>'
    );
    if(!modal) return;

    setTimeout(function(){
      if(!document.body.contains(modal)) return;
      canPick = true;
      var msg = modal.querySelector('[data-clam-msg]');
      if(msg) msg.textContent = 'Which giant clam hides the Golden Pearl?';
      modal.querySelectorAll('[data-clam]').forEach(function(b){ b.disabled = false; });
    }, jpCalm() ? 350 : 1650);

    modal.addEventListener('click', function(e){
      var btn = e.target.closest('[data-clam]');
      if(!btn || !canPick) return;
      canPick = false;
      var pick = parseInt(btn.dataset.clam, 10);
      if(ctx && ctx.clamGroup && ctx.root){ ctx.root.remove(ctx.clamGroup); jpDisposeObj(ctx.clamGroup); ctx.clamGroup = null; }
      jpCloseModal(view);
      if(pick === winner){
        if(typeof reefBoard === 'function'){ reefBoard().pearls = (reefBoard().pearls || 0) + 1; jpSave(); }
        if(typeof reef3dHud === 'function') reef3dHud(view);
        jpRollEffect(view, 14);
        jpSound(function(){ Sound.sessionStart(); });
        jpShowBanner(view, '🦪 Jackpot! Found the bonus Golden Pearl (+1 🦪)!');
      } else {
        jpShells(view, 4, 'clam-consolation');
        jpShowBanner(view, '🐚 Close! Found 4 bonus Shells instead!');
      }
    });
  }

  /* ---- 5. Bubble-Current Shortcuts & 1.5s Scenic Rides ---- */
  function jpTriggerBubbleShortcut(view){
    if(!view || !view.spaces || !view.guide) return;
    var ctx = jpEnsureCtx(view);
    var sp = view.spaces;
    var cur = view.at || 0;
    var target = (cur + 4) % sp.length;
    var fromPos = view.guide.position.clone ? view.guide.position.clone() : { x: sp[cur].x, y: sp[cur].y || 0, z: sp[cur].z };
    var toSp = sp[target];

    if(ctx && ctx.root && window.THREE){
      if(ctx.tunnelGroup){ ctx.root.remove(ctx.tunnelGroup); jpDisposeObj(ctx.tunnelGroup); }
      ctx.tunnelGroup = new window.THREE.Group();
      for(var i = 0; i < 6; i++){
        var f = i / 5;
        var ring = jpMesh(
          new window.THREE.TorusGeometry(0.72, 0.045, 8, 24),
          jpMat('#7ef5e8', { transparent: true, opacity: 0.65, emissive: '#2ec4b6', emissiveIntensity: 0.4 }),
          fromPos.x + (toSp.x - fromPos.x) * f,
          (fromPos.y || 0) + 0.55 + Math.sin(f * Math.PI) * 0.6,
          fromPos.z + (toSp.z - fromPos.z) * f
        );
        ctx.tunnelGroup.add(ring);
      }
      ctx.root.add(ctx.tunnelGroup);
    }

    jpSound(function(){ Sound.bloop(980, 0, 0.12); });
    jpShowBanner(view, '🫧 Sunken Bubble-Current Shortcut! +4 spaces', 2600, { ko: '바다 해류 지름길이에요!', gloss: '바다=sea=바다;해류=current;지름길이에요=is a shortcut' });

    if(jpCalm()){
      view.at = target;
      view.guide.position.set(toSp.x, toSp.y || 0, toSp.z);
      if(typeof reef3dSavePosition === 'function') reef3dSavePosition(view, target);
      setTimeout(function(){
        if(ctx && ctx.tunnelGroup && ctx.root){ ctx.root.remove(ctx.tunnelGroup); jpDisposeObj(ctx.tunnelGroup); ctx.tunnelGroup = null; }
      }, 600);
      return;
    }
    ctx.shortcutAnim = {
      t: 0, dur: 1.25,
      from: fromPos,
      to: { x: toSp.x, y: toSp.y || 0, z: toSp.z },
      targetIdx: target
    };
  }

  function jpPlayScenicRide(view, toRegion, mode, onDone){
    var dest = toRegion || 'Next Island';
    var isSub = mode === 'subway';
    var ctx = jpEnsureCtx(view);
    jpShowBanner(view, (isSub ? '🚇 Coastal Subway' : '⛴️ Harbor Ferry') + ' → ' + dest, 1550);
    jpSound(function(){ Sound.bloop(isSub ? 520 : 640, 0, 0.1); });

    if(ctx && ctx.root && window.THREE && view.guide){
      if(ctx.rideGroup){ ctx.root.remove(ctx.rideGroup); jpDisposeObj(ctx.rideGroup); }
      ctx.rideGroup = new window.THREE.Group();
      var hull = jpMesh(
        new window.THREE.BoxGeometry(1.4, 0.35, 0.8),
        jpMat(isSub ? '#48cae4' : '#ff9f43'),
        0, 0.18, 0
      );
      var cabin = jpMesh(new window.THREE.BoxGeometry(0.8, 0.32, 0.62), jpMat('#fffdf6'), 0, 0.48, 0);
      ctx.rideGroup.add(hull, cabin);
      ctx.rideGroup.position.copy(view.guide.position);
      ctx.root.add(ctx.rideGroup);
      ctx.rideAnim = { t: 0, dur: 1.5, startX: view.guide.position.x, calm: jpCalm() };
    }

    setTimeout(function(){
      if(ctx && ctx.rideGroup && ctx.root){ ctx.root.remove(ctx.rideGroup); jpDisposeObj(ctx.rideGroup); ctx.rideGroup = null; }
      ctx.rideAnim = null;
      if(typeof onDone === 'function') onDone();
    }, 1500);
  }

  /* ---- 6. Kiko Co-Star Silent Hint Emotes & Earnable 3D Cosmetics ---- */
  function jpKikoHint(view, text){
    if(!view || !view.wrap) return;
    jpInjectStyles();
    var ctx = jpEnsureCtx(view);
    if(ctx.hintEl) ctx.hintEl.remove();
    clearTimeout(ctx.hintTimer);
    ctx.kikoEmoteUntil = performance.now() + 1800;

    var el = document.createElement('div');
    el.className = 'jp-kiko-hint';
    el.setAttribute('role', 'status');
    el.innerHTML = '<span aria-hidden="true">🦀👓</span><span></span>';
    el.querySelector('span:last-child').textContent = text || 'Check the glowing space ahead!';
    el.addEventListener('click', function(){ el.remove(); if(ctx.hintEl === el) ctx.hintEl = null; });
    view.wrap.appendChild(el);
    ctx.hintEl = el;
    ctx.hintTimer = setTimeout(function(){
      if(ctx.hintEl === el){ el.remove(); ctx.hintEl = null; }
    }, 4200);
  }

  function jpBuildCosmeticHat(id){
    var THREE = window.THREE;
    if(!THREE) return null;
    var g = new THREE.Group();
    if(id === 'captainCap'){
      g.add(jpMesh(new THREE.CylinderGeometry(0.22, 0.24, 0.14, 16), jpMat('#1d3557'), 0, 0.08, 0));
      g.add(jpMesh(new THREE.BoxGeometry(0.32, 0.04, 0.22), jpMat('#14213d'), 0, 0.02, 0.16));
      g.add(jpMesh(new THREE.SphereGeometry(0.05, 8, 6), jpMat('#ffd166'), 0, 0.1, 0.23));
    } else if(id === 'bistroBeret'){
      var dome = jpMesh(new THREE.SphereGeometry(0.24, 16, 10), jpMat('#e63946'), 0, 0.07, 0);
      dome.scale.set(1.15, 0.5, 1.15);
      g.add(dome);
      g.add(jpMesh(new THREE.CylinderGeometry(0.02, 0.02, 0.08, 6), jpMat('#6d2e46'), 0, 0.18, 0));
    } else if(id === 'flowerCrown'){
      var band = jpMesh(new THREE.TorusGeometry(0.23, 0.035, 8, 20), jpMat('#52b788'), 0, 0.03, 0);
      band.rotation.x = Math.PI / 2;
      g.add(band);
      for(var i = 0; i < 6; i++){
        var a = (i / 6) * Math.PI * 2;
        g.add(jpMesh(new THREE.SphereGeometry(0.065, 8, 6), jpMat(i % 2 ? '#ffb3c6' : '#ffe66d'), Math.cos(a) * 0.23, 0.06, Math.sin(a) * 0.23));
      }
    } else if(id === 'nacreShell'){
      var crest = jpMesh(new THREE.TorusGeometry(0.22, 0.04, 8, 20), jpMat('#f8edeb', { emissive: '#bde0fe', emissiveIntensity: 0.35, metalness: 0.4 }), 0, 0.04, 0);
      crest.rotation.x = Math.PI / 2;
      g.add(crest);
    }
    return g;
  }

  function jpApplyCosmetics(view){
    if(!view || !window.THREE) return;
    var jp = jpState();
    if(window.CoveCustomizer && typeof window.CoveCustomizer.applyHats === 'function'){
      if(jp.cosmetic && window.WorldState && typeof window.WorldState.get === 'function'){
        var ws = window.WorldState.get();
        if(ws && ws.cosmetics && !ws.cosmetics.shellyHat){
          ws.cosmetics.shellyHat = window.CoveCustomizer.normalizeHatId(jp.cosmetic);
        }
      }
      window.CoveCustomizer.applyHats(view);
      return;
    }
    var id = jp.cosmetic;
    var slot = view.guide && view.guide.userData && view.guide.userData.parts && view.guide.userData.parts.hat;
    if(!slot) return;
    while(slot.children.length){
      var old = slot.children[0];
      slot.remove(old);
      jpDisposeObj(old);
    }
    if(!id) return;
    var hat = jpBuildCosmeticHat(id);
    if(hat){
      var k = (slot.userData.size || 0.34) / 0.34 * 1.45;
      hat.scale.setScalar(k);
      slot.add(hat);
    }
  }

  /* ---- 7. Flash Events, Errands, Shell Camera, Home Island & Lantern Festival ---- */
  function jpTriggerFlashEvent(view){
    if(!view) return;
    var events = [
      { title: '✨ Golden Tide Market', msg: 'Bistro Rush bonus +6 Shells!', game: 'bistro' },
      { title: '🎵 Pier Busker Choir', msg: 'Echo Pipe Choir bonus!', game: 'echo' },
      { title: '🌊 Lantern Tide Surge', msg: 'Tide Scoop bonus!', game: 'tide' }
    ];
    var ev = events[Math.floor(Math.random() * events.length)];
    var modal = jpShowModal(view,
      '<div class="jp-head"><h3>' + ev.title + '</h3><span class="jp-pill">Flash Event</span></div>' +
      '<p style="margin:4px 0;font-size:13px">' + ev.msg + '</p>' +
      '<div class="jp-row">' +
        '<button type="button" class="jp-btn main" data-fe-play>Play Showtime</button>' +
        '<button type="button" class="jp-btn good" data-fe-claim>Claim +6 🐚</button>' +
      '</div>'
    );
    if(!modal) return;
    modal.addEventListener('click', function(e){
      if(e.target.closest('[data-fe-play]')){ jpCloseModal(view); jpStartShowtime(view, ev.game); }
      else if(e.target.closest('[data-fe-claim]')){ jpCloseModal(view); jpShells(view, 6, 'flash-event'); jpRollEffect(view, 8); }
    });
  }

  function jpAttachParcel(view, show){
    var ctx = jpEnsureCtx(view);
    if(!ctx || !view || !view.guide || !window.THREE) return;
    if(ctx.parcelGroup){
      if(ctx.parcelGroup.parent) ctx.parcelGroup.parent.remove(ctx.parcelGroup);
      jpDisposeObj(ctx.parcelGroup);
      ctx.parcelGroup = null;
    }
    if(!show) return;
    var parcel = new window.THREE.Group();
    parcel.add(jpMesh(new window.THREE.BoxGeometry(0.30, 0.04, 0.34), jpMat('#7f5539'), 0, -0.10, 0));
    parcel.add(jpMesh(new window.THREE.BoxGeometry(0.28, 0.22, 0.28), jpMat('#f4a261', { emissive: '#f4a261', emissiveIntensity: 0.14 }), 0, 0, 0));
    parcel.add(jpMesh(new window.THREE.BoxGeometry(0.3, 0.05, 0.08), jpMat('#e63946'), 0, 0, 0));
    parcel.add(jpMesh(new window.THREE.BoxGeometry(0.08, 0.05, 0.3), jpMat('#e63946'), 0, 0, 0));
    parcel.add(jpMesh(new window.THREE.SphereGeometry(0.06, 8, 6), jpMat('#ffd166', { emissive: '#ffd166', emissiveIntensity: 0.35 }), 0, 0.14, 0));
    var mount = (view.guide.userData && view.guide.userData.body) || view.guide;
    parcel.position.set(0, 1.12, -0.06);
    parcel.userData.baseY = 1.12;
    mount.add(parcel);
    ctx.parcelGroup = parcel;
  }

  function jpSyncParcel(view){
    if(!view) return;
    var ws = window.WorldState && typeof window.WorldState.get === 'function' ? window.WorldState.get() : null;
    var jp = jpState();
    var hasParcel = Boolean((ws && ws.errands && ws.errands.carriedParcel) || (jp && jp.errand && jp.errand.active));
    jpAttachParcel(view, hasParcel);
  }

  function jpHeartBurst(view){
    var ctx = jpEnsureCtx(view);
    if(!ctx || !ctx.root || !window.THREE || !view || !view.guide) return;
    var gp = view.guide.position;
    var colors = ['#ff7aa2', '#ffd166', '#fff3b0'];
    for(var i = 0; i < 12; i++){
      var a = (i / 12) * Math.PI * 2;
      var mesh = jpMesh(
        new window.THREE.SphereGeometry(0.075, 8, 6),
        jpMat(colors[i % colors.length], { transparent: true, opacity: 0.95, emissive: colors[i % colors.length], emissiveIntensity: 0.5 }),
        gp.x + Math.cos(a) * 0.35, (gp.y || 0) + 0.65, gp.z + Math.sin(a) * 0.35
      );
      ctx.root.add(mesh);
      ctx.particles.push({
        mesh: mesh,
        vx: Math.cos(a) * 0.85,
        vy: 1.45 + (i % 3) * 0.35,
        vz: Math.sin(a) * 0.85,
        life: 0,
        maxLife: 1.05
      });
    }
  }

  function jpAdvanceErrand(view, venueId){
    var jp = jpState();
    var er = jp.errand;
    if(!er.active){
      er.active = true;
      er.index = 0;
      jpAttachParcel(view, true);
      jpSave();
      jpShowBanner(view, '📦 Errand started! Deliver parcel to ' + er.stops[0]);
      return;
    }
    var expected = er.stops[er.index];
    if(!venueId || venueId === expected){
      er.index++;
      if(er.index >= er.stops.length){
        er.active = false;
        er.index = 0;
        jpAttachParcel(view, false);
        jpShells(view, 12, 'errand-complete');
        jpAddHeart('captain-bay', 1);
        jpSave();
        jpRollEffect(view, 14);
        jpShowBanner(view, '🎉 Errand complete! +12 🐚 & +1 ❤️ Friendship!');
      } else {
        jpSave();
        jpShowBanner(view, '📦 Stop cleared! Next stop: ' + er.stops[er.index]);
      }
    } else {
      jpKikoHint(view, 'This parcel goes to ' + expected + ' first!');
    }
  }

  function jpCaptureBoardSnapshot(view){
    try {
      if(!view || !view.renderer || !view.renderer.domElement) return '';
      // WebGL clears its drawing buffer after compositing; render one fresh frame right before reading pixels!
      if(view.scene && view.cam) view.renderer.render(view.scene, view.cam);
      var src = view.renderer.domElement;
      if(!src.width || !src.height) return '';
      var outW = Math.min(540, src.width), outH = Math.max(120, Math.round(outW * src.height / src.width));
      var c = document.createElement('canvas'); c.width = outW; c.height = outH;
      var g = c.getContext('2d');
      if(g){ g.drawImage(src, 0, 0, outW, outH); return c.toDataURL('image/jpeg', 0.86); }
      return src.toDataURL('image/png');
    } catch(e){ return ''; }
  }

  function jpOpenShellCamera(view){
    if(!view) return;
    var jp = jpState();
    var rawStickers = (window.CulturePacks && typeof window.CulturePacks.getCameraStickers === 'function')
      ? window.CulturePacks.getCameraStickers()
      : JP_DEFAULT_STICKERS;
    var stickers = (Array.isArray(rawStickers) && rawStickers.length ? rawStickers : JP_DEFAULT_STICKERS).map(jpNormalizeSticker);
    if(!stickers.length) stickers = JP_DEFAULT_STICKERS.slice();
    var activeSticker = stickers[0];
    var snapUrl = jpCaptureBoardSnapshot(view);

    function renderAlbum(){
      if(!jp.photos.length) return '';
      return '<div style="display:flex;gap:6px;overflow-x:auto;padding:2px 0">' + jp.photos.slice(0, 6).map(function(ph, idx){
        var st = jpNormalizeSticker(ph.sticker);
        return '<div style="flex:0 0 74px;border-radius:8px;overflow:hidden;border:1.5px solid #cfe6ef;background:#0e3147;position:relative" title="' + jpEsc(st) + '">' +
          (ph.thumb ? '<img src="' + ph.thumb + '" alt="" style="width:74px;height:46px;object-fit:cover;display:block">' : '<div style="height:46px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:11px">📸</div>') +
          '<div style="font-size:9px;padding:2px 3px;background:#fff;color:#173247;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:center">' + jpEsc(st) + '</div>' +
        '</div>';
      }).join('') + '</div>';
    }

    var modal = jpShowModal(view,
      '<div class="jp-head"><h3>📸 Shell Camera</h3><span class="jp-pill" data-cam-count>' + jp.photos.length + '/12 saved</span></div>' +
      '<p style="margin:0;font-size:12px;color:#41637a">Pick a sticker to stamp on your 3D island postcard, then snap to save it!</p>' +
      '<div class="jp-cam-frame">' +
        (snapUrl ? '<img data-cam-img src="' + snapUrl + '" alt="Board snapshot">' : '<span style="color:#fff">3D Reef View</span>') +
        '<span class="jp-cam-sticker" data-cam-st>' + jpEsc(activeSticker) + '</span>' +
      '</div>' +
      '<div class="jp-grid3">' + stickers.slice(0, 6).map(function(s, i){
        return '<button type="button" class="jp-btn' + (i === 0 ? ' good' : '') + '" data-st-i="' + i + '">' + jpEsc(s) + '</button>';
      }).join('') + '</div>' +
      '<div data-cam-album>' + renderAlbum() + '</div>' +
      '<div class="jp-row">' +
        '<button type="button" class="jp-btn main" data-cam-snap>Snap Photo</button>' +
        (snapUrl ? '<a class="jp-btn" data-cam-dl href="' + snapUrl + '" download="coral-cove-postcard.jpg" style="text-decoration:none">Download</a>' : '') +
        '<button type="button" class="jp-btn" data-cam-close>Close</button>' +
      '</div>'
    );
    if(!modal) return;
    modal.addEventListener('click', function(e){
      var sb = e.target.closest('[data-st-i]');
      if(sb){
        activeSticker = stickers[parseInt(sb.dataset.stI, 10)] || stickers[0];
        modal.querySelector('[data-cam-st]').textContent = activeSticker;
        modal.querySelectorAll('[data-st-i]').forEach(function(b){ b.classList.toggle('good', b === sb); });
      } else if(e.target.closest('[data-cam-snap]')){
        // Keep tiny 180px thumbnail so localStorage stays lean across 12 saved photos
        var thumb = '';
        try {
          if(snapUrl){
            var im = modal.querySelector('[data-cam-img]');
            if(im && im.naturalWidth){
              var tc = document.createElement('canvas'); tc.width = 180; tc.height = Math.round(180 * im.naturalHeight / im.naturalWidth);
              var tg = tc.getContext('2d'); tg.drawImage(im, 0, 0, tc.width, tc.height);
              thumb = tc.toDataURL('image/jpeg', 0.65);
            }
          }
        } catch(err){}
        jp.photos.unshift({ sticker: activeSticker, thumb: thumb, at: Date.now(), region: (view.region && view.region.id) || 'coral-cove' });
        if(jp.photos.length > 12) jp.photos.length = 12;
        jpSave();
        jpSound(function(){ Sound.tap(); });
        var cnt = modal.querySelector('[data-cam-count]');
        if(cnt) cnt.textContent = jp.photos.length + '/12 saved';
        var alb = modal.querySelector('[data-cam-album]');
        if(alb) alb.innerHTML = renderAlbum();
        jpShowBanner(view, '📸 Postcard saved with ' + activeSticker + '!');
      } else if(e.target.closest('[data-cam-close]')){
        jpCloseModal(view);
      }
    });
  }

  function jpSyncHomeIsland(view){
    if(window.CoveCustomizer && typeof window.CoveCustomizer.syncDecor === 'function'){
      window.CoveCustomizer.syncDecor(view);
      return;
    }
    var ctx = jpEnsureCtx(view);
    if(!ctx || !ctx.root || !window.THREE) return;
    if(ctx.homeGroup){ ctx.root.remove(ctx.homeGroup); jpDisposeObj(ctx.homeGroup); ctx.homeGroup = null; }
    var jp = jpState();
    if(!jp.homeItems.length) return;
    var sp0 = view.spaces && view.spaces[0];
    var bx = sp0 ? sp0.x - 2.4 : -2.4, by = sp0 ? (sp0.y || 0) : 0, bz = sp0 ? sp0.z - 1.8 : -1.8;
    ctx.homeGroup = new window.THREE.Group();
    jp.homeItems.forEach(function(id, idx){
      var meta = JP_ORNAMENTS.find(function(o){ return o.id === id; }) || JP_ORNAMENTS[0];
      var a = (idx / Math.max(1, jp.homeItems.length)) * Math.PI * 2;
      var ox = bx + Math.cos(a) * 1.15, oz = bz + Math.sin(a) * 1.15;
      var item = jpMesh(new window.THREE.CylinderGeometry(0.18, 0.24, 0.45, 10), jpMat(meta.color), ox, by + 0.225, oz);
      ctx.homeGroup.add(item);
    });
    ctx.root.add(ctx.homeGroup);
  }

  function jpOpenHomeDecorator(view){
    if(!view) return;
    if(window.CoveCustomizer && typeof window.CoveCustomizer.openStudio === 'function'){
      window.CoveCustomizer.openStudio(view, 'decor');
      return;
    }
    var jp = jpState();
    function grid(){
      return JP_ORNAMENTS.map(function(o){
        var placed = jp.homeItems.indexOf(o.id) >= 0;
        return '<div class="jp-tile"><span class="jp-emoji">' + o.emoji + '</span><b>' + jpEsc(o.name) + '</b>' +
          '<button type="button" class="jp-btn ' + (placed ? 'good' : 'main') + '" data-home-tog="' + o.id + '">' + (placed ? 'Placed' : 'Place') + '</button></div>';
      }).join('');
    }
    var modal = jpShowModal(view,
      '<div class="jp-head"><h3>🏝️ Coral Cove Home Island</h3><span class="jp-pill">' + jp.homeItems.length + ' placed</span></div>' +
      '<div class="jp-grid3" data-home-grid>' + grid() + '</div>' +
      '<div class="jp-row"><small>Tap ornaments to decorate your 3D Coral Cove shore.</small><button type="button" class="jp-btn" data-home-close>Done</button></div>'
    );
    if(!modal) return;
    modal.addEventListener('click', function(e){
      var tog = e.target.closest('[data-home-tog]');
      if(tog){
        var id = tog.dataset.homeTog;
        var idx = jp.homeItems.indexOf(id);
        if(idx >= 0) jp.homeItems.splice(idx, 1);
        else jp.homeItems.push(id);
        jpSave();
        jpSyncHomeIsland(view);
        jpSound(function(){ Sound.tap(); });
        modal.querySelector('[data-home-grid]').innerHTML = grid();
      } else if(e.target.closest('[data-home-close]')){
        jpCloseModal(view);
      }
    });
  }

  function jpTriggerLanternFestival(view){
    if(!view) return;
    var ctx = jpEnsureCtx(view);
    if(ctx && ctx.root && window.THREE && view.guide){
      if(ctx.festivalGroup){ ctx.root.remove(ctx.festivalGroup); jpDisposeObj(ctx.festivalGroup); }
      ctx.festivalGroup = new window.THREE.Group();
      ctx.lanterns.length = 0;
      // Paint up to 8 mastered/recent Korean words onto 1 shared 512x256 CanvasTexture
      var words = ['바다', '등불', '산호', '별빛', '사랑', '우정', '희망', '행복'];
      try {
        var extra = [];
        if(typeof S !== 'undefined' && S && Array.isArray(S.myWords)){
          S.myWords.forEach(function(w){ if(w && w.ko && /[가-힣]/.test(w.ko)) extra.push(w.ko.slice(0, 6)); });
        }
        if(typeof Learner !== 'undefined' && Learner && typeof Learner.due === 'function'){
          Learner.due().forEach(function(d){ if(d && d.key && /[가-힣]/.test(d.key)) extra.push(d.key.slice(0, 6)); });
        }
        if(extra.length) words = extra.concat(words).slice(0, 8);
      } catch(_e){}

      var lanternMat = null;
      try {
        var c = document.createElement('canvas'); c.width = 512; c.height = 256;
        var g = c.getContext('2d');
        if(g){
          var cols = ['#ffb703', '#ff8fa3', '#48cae4', '#cdb4db'];
          for(var wi = 0; wi < 8; wi++){
            var cx = (wi % 4) * 128, cy = Math.floor(wi / 4) * 128;
            g.fillStyle = cols[wi % cols.length];
            g.fillRect(cx, cy, 128, 128);
            g.strokeStyle = '#fff3b0'; g.lineWidth = 4;
            g.strokeRect(cx + 4, cy + 4, 120, 120);
            g.fillStyle = '#2b1f12';
            g.font = '800 30px "Baloo 2", sans-serif';
            g.textAlign = 'center'; g.textBaseline = 'middle';
            g.fillText(words[wi % words.length], cx + 64, cy + 64);
          }
          var tex = new window.THREE.CanvasTexture(c);
          lanternMat = jpMat('#ffffff', { map: tex, emissive: '#ffcf70', emissiveIntensity: 0.55 });
        }
      } catch(_e){}

      var gp = view.guide.position;
      var colors = ['#ffd166', '#ff8fa3', '#7ef5e8', '#cdb4db'];
      for(var i = 0; i < 12; i++){
        var a = (i / 12) * Math.PI * 2;
        var r = 1.8 + (i % 3) * 0.9;
        var matUse = lanternMat || jpMat(colors[i % colors.length], { emissive: colors[i % colors.length], emissiveIntensity: 0.65 });
        var lan = jpMesh(
          new window.THREE.CylinderGeometry(0.18, 0.15, 0.36, 10),
          matUse,
          gp.x + Math.cos(a) * r,
          (gp.y || 0) + 0.8 + (i % 4) * 0.35,
          gp.z + Math.sin(a) * r
        );
        lan.userData.baseY = lan.position.y;
        lan.userData.phase = i * 0.6;
        ctx.festivalGroup.add(lan);
        ctx.lanterns.push(lan);
      }
      ctx.root.add(ctx.festivalGroup);
    }
    jpRollEffect(view, 16);
    jpSound(function(){ Sound.sessionStart(); });
    jpShowBanner(view, '🏮 등불 축제! Archipelago Lantern Festival!', 4200, { ko: '등불 축제가 시작됐어요!', gloss: '등불=lantern=등불;축제가=festival=축제;시작됐어요!=started=시작되다' });
  }

  /* ---- Lifecycle: attach, tick, dispose ---- */
  function jpAttach(view){
    if(!view) return;
    jpEnsureCtx(view);
    jpBuildCounterProps(view);
    jpApplyCosmetics(view);
    jpSyncHomeIsland(view);
    jpSyncParcel(view);
    var jp = jpState();
    if(jp.buddy && (jp.buddyTurns || 0) > 0){
      var ctx = view._jp;
      if(ctx && ctx.root && window.THREE && !ctx.buddyGroup){
        ctx.buddyGroup = jpBuildBuddyMesh(jp.buddy);
        if(ctx.buddyGroup) ctx.root.add(ctx.buddyGroup);
      }
    }
  }

  function jpTick(view, now, dt){
    var ctx = view && view._jp;
    if(!ctx) return;
    var calm = jpCalm();
    var t = (now || performance.now()) * 0.001;
    var step = Math.min(0.05, dt || 0.016);

    // Bob Bok's 3D counter items
    ctx.counterProps.forEach(function(p){
      if(!calm){
        p.rotation.y += step * 1.2;
        p.position.y = p.userData.baseY + Math.sin(t * 2.2 + p.userData.phase) * 0.04;
      }
    });
    // Showtime 2.0 animated 3D stage props
    if(ctx.showtimeGroup && !calm){
      ctx.showtimeGroup.children.forEach(function(prop, idx){
        prop.rotation.y += step * 1.4;
        prop.position.y = (prop.userData.baseY != null ? prop.userData.baseY : (prop.userData.baseY = prop.position.y)) + Math.sin(t * 3.0 + idx) * 0.06;
      });
    }

    // Update burst particles
    for(var i = ctx.particles.length - 1; i >= 0; i--){
      var pt = ctx.particles[i];
      pt.life += step;
      if(pt.life >= pt.maxLife){
        if(pt.mesh.parent) pt.mesh.parent.remove(pt.mesh);
        jpDisposeObj(pt.mesh);
        ctx.particles.splice(i, 1);
        continue;
      }
      pt.mesh.position.x += pt.vx * step;
      pt.mesh.position.y += pt.vy * step;
      pt.mesh.position.z += pt.vz * step;
      if(!calm) pt.vy -= 2.4 * step;
      if(pt.mesh.material) pt.mesh.material.opacity = Math.max(0, 1 - pt.life / pt.maxLife);
    }

    // Buddy trailing smoothly behind Kiko/Shelly
    if(ctx.buddyGroup){
      var leader = (view.crab && view.crab.position) || (view.guide && view.guide.position);
      if(leader){
        var tx = leader.x - 0.95, tz = leader.z - 0.85, ty = leader.y || 0;
        ctx.buddyGroup.position.x += (tx - ctx.buddyGroup.position.x) * Math.min(1, step * 5);
        ctx.buddyGroup.position.z += (tz - ctx.buddyGroup.position.z) * Math.min(1, step * 5);
        ctx.buddyGroup.position.y = ty + (calm ? 0 : Math.abs(Math.sin(t * 5)) * 0.06);
      }
    }

    // Kiko hint emote subtle bob
    if(view.crab && ctx.kikoEmoteUntil > (now || performance.now()) && !calm){
      view.crab.rotation.z = Math.sin(t * 14) * 0.12;
    } else if(view.crab){
      view.crab.rotation.z = 0;
    }

    // Bubble shortcut glide
    if(ctx.shortcutAnim && view.guide){
      var sa = ctx.shortcutAnim;
      sa.t += step;
      var u = Math.min(1, sa.t / sa.dur);
      view.guide.position.set(
        sa.from.x + (sa.to.x - sa.from.x) * u,
        (sa.from.y || 0) + (sa.to.y - (sa.from.y || 0)) * u + Math.sin(u * Math.PI) * 0.75,
        sa.from.z + (sa.to.z - sa.from.z) * u
      );
      if(u >= 1){
        view.at = sa.targetIdx;
        if(typeof reef3dSavePosition === 'function') reef3dSavePosition(view, sa.targetIdx);
        ctx.shortcutAnim = null;
        if(ctx.tunnelGroup && ctx.root){ ctx.root.remove(ctx.tunnelGroup); jpDisposeObj(ctx.tunnelGroup); ctx.tunnelGroup = null; }
      }
    }

    // Scenic ride glide
    if(ctx.rideAnim && ctx.rideGroup){
      var ra = ctx.rideAnim;
      ra.t += step;
      if(!ra.calm) ctx.rideGroup.position.x = ra.startX + (ra.t / ra.dur) * 3.5;
    }

    // Clam shuffle animation
    if(ctx.clamAnim && ctx.clamGroup){
      var ca = ctx.clamAnim;
      ca.t += step;
      if(!calm && ca.t < ca.dur){
        ctx.clamGroup.children.forEach(function(c, idx){
          c.position.x += Math.sin(t * 9 + idx * 2.1) * step * 1.4;
        });
      } else {
        ctx.clamAnim = null;
      }
    }

    // Floating festival lanterns
    ctx.lanterns.forEach(function(lan){
      lan.position.y = lan.userData.baseY + (calm ? 0.1 : Math.sin(t * 1.4 + lan.userData.phase) * 0.25 + (t % 4) * 0.15);
    });
    if(ctx.parcelGroup && !calm){
      ctx.parcelGroup.position.y = (ctx.parcelGroup.userData.baseY || 1.12) + Math.sin(t * 2.6) * 0.015;
    }
  }

  function jpDispose(view){
    var ctx = view && view._jp;
    if(!ctx) return;
    jpCloseModal(view);
    if(ctx.hintEl) ctx.hintEl.remove();
    if(ctx.bannerEl) ctx.bannerEl.remove();
    clearTimeout(ctx.hintTimer);
    clearTimeout(ctx.bannerTimer);
    ctx.particles.forEach(function(pt){ jpDisposeObj(pt.mesh); });
    ctx.particles.length = 0;
    if(ctx.root){
      if(ctx.root.parent) ctx.root.parent.remove(ctx.root);
      jpDisposeObj(ctx.root);
    }
    ctx.disposables.forEach(jpDisposeObj);
    ctx.disposables.length = 0;
    view._jp = null;
  }

  window.JamboreePlay = {
    attach: jpAttach,
    tick: jpTick,
    openBokShop: jpOpenBokShop,
    useItem: jpUseItem,
    rollEffect: jpRollEffect,
    inviteBuddy: jpInviteBuddy,
    startShowtime: jpStartShowtime,
    startClamShellGame: jpStartClamShellGame,
    triggerBubbleShortcut: jpTriggerBubbleShortcut,
    playScenicRide: jpPlayScenicRide,
    kikoHint: jpKikoHint,
    applyCosmetics: jpApplyCosmetics,
    triggerFlashEvent: jpTriggerFlashEvent,
    advanceErrand: jpAdvanceErrand,
    syncParcel: jpSyncParcel,
    heartBurst: jpHeartBurst,
    showBanner: jpShowBanner,
    openShellCamera: jpOpenShellCamera,
    openHomeDecorator: jpOpenHomeDecorator,
    triggerLanternFestival: jpTriggerLanternFestival,
    dispose: jpDispose,
    getBuddyPerk: function(){
      var jp = jpState();
      return (jp.buddy && (jp.buddyTurns || 0) > 0) ? JP_BUDDIES[jp.buddy] || null : null;
    }
  };
})();
