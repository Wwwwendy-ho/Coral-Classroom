/* ============================================================================
   world-signs.js — Universal Tap-Any-Word Korean Lookup (WorldWords)
   and Living English -> Korean FSRS-Driven 3D Signboards (WorldSigns).
   ============================================================================ */
(function(){
  'use strict';

  var root = typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this);

  function wsEsc(s){
    if(typeof esc === 'function') return esc(s);
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function safeSpeakKo(ko){
    if(!ko) return;
    try {
      if(typeof Sound !== 'undefined' && Sound && typeof Sound.isEnabled === 'function' && !Sound.isEnabled()) return;
      if(typeof Speech !== 'undefined' && Speech && typeof Speech.speak === 'function') Speech.speak(ko);
    } catch(_e){}
  }

  /* ---- 1A. Universal Tap-Any-Word Lookup (WorldWords) ---- */
  function parseGloss(gloss){
    return String(gloss || '').split(';').filter(Boolean).map(function(seg){
      var parts = seg.split('=');
      return { ko: (parts[0] || '').trim(), en: (parts[1] || '').trim(), base: (parts[2] || '').trim() };
    });
  }

  function renderWords(ko, gloss, cls){
    var text = String(ko || '').trim();
    if(!text) return '';
    var tokens = text.split(/\s+/);
    var entries = parseGloss(gloss);
    var extraCls = cls ? (' ' + wsEsc(cls)) : '';
    return tokens.map(function(tok, idx){
      var clean = tok.replace(/[.,!?~]+$/, '');
      var g = entries[idx] || entries.find(function(x){ return x.ko === clean; }) || null;
      var wordKo = (g && g.ko) || clean || tok;
      var wordEn = (g && g.en) || '';
      var wordBase = (g && g.base) || '';
      return '<button type="button" class="ww-tok' + extraCls + '" lang="ko" data-ww-ko="' + wsEsc(wordKo) + '" data-ww-en="' + wsEsc(wordEn) + '" data-ww-base="' + wsEsc(wordBase) + '">' + wsEsc(tok) + '</button>';
    }).join(' ');
  }

  function closeLookupPill(){
    if(typeof document === 'undefined' || !document.querySelectorAll) return;
    document.querySelectorAll('.ww-pop').forEach(function(el){ el.remove(); });
  }

  function showLookupPill(ko, en, base){
    if(typeof document === 'undefined' || !document.body) return;
    closeLookupPill();
    var pop = document.createElement('div');
    pop.className = 'ww-pop';
    pop.setAttribute('role', 'status');
    pop.innerHTML =
      '<button type="button" class="ww-pop-say" data-ww-say aria-label="Hear ' + wsEsc(ko) + '">🔊</button>' +
      '<div class="ww-pop-body">' +
        '<b lang="ko">' + wsEsc(ko) + '</b>' +
        (en ? '<span>' + wsEsc(en) + '</span>' : '') +
        (base && base !== ko ? '<small>From <span lang="ko">' + wsEsc(base) + '</span></small>' : '') +
      '</div>' +
      '<button type="button" class="ww-pop-save" data-ww-save>⭐ Save to My Words</button>' +
      '<button type="button" class="ww-pop-x" data-ww-close aria-label="Close">×</button>';
    document.body.appendChild(pop);

    pop.addEventListener('pointerdown', function(ev){ ev.stopPropagation(); });
    pop.addEventListener('click', function(ev){
      ev.stopPropagation();
      if(ev.target.closest('[data-ww-say]')){ safeSpeakKo(ko); return; }
      if(ev.target.closest('[data-ww-close]')){ pop.remove(); return; }
      var saveBtn = ev.target.closest('[data-ww-save]');
      if(saveBtn && !saveBtn.disabled){
        saveBtn.disabled = true;
        if(typeof myWordsAdd === 'function'){
          try {
            Promise.resolve(myWordsAdd(ko, en || ko, 'world')).then(function(){
              saveBtn.textContent = '✓ Saved';
            }).catch(function(){ saveBtn.textContent = '✓ Saved'; });
          } catch(_e){ saveBtn.textContent = '✓ Saved'; }
        } else {
          saveBtn.textContent = '✓ Saved';
        }
      }
    });
  }

  if(typeof document !== 'undefined' && typeof document.addEventListener === 'function' && !root.__worldWordsWired){
    root.__worldWordsWired = true;
    document.addEventListener('click', function(ev){
      var tok = ev.target && ev.target.closest && ev.target.closest('.ww-tok');
      if(!tok) return;
      ev.stopPropagation();
      var ko = tok.getAttribute('data-ww-ko') || tok.textContent || '';
      var en = tok.getAttribute('data-ww-en') || '';
      var base = tok.getAttribute('data-ww-base') || '';
      safeSpeakKo(ko);
      if(typeof Learner !== 'undefined' && typeof Learner.record === 'function'){
        try { Learner.record(ko, 'read', 'hard', { mode: 'world-lookup' }); } catch(_e){}
      }
      showLookupPill(ko, en, base);
    }, true);
  }

  root.WorldWords = {
    parseGloss: parseGloss,
    render: renderWords,
    showLookup: showLookupPill,
    closeLookup: closeLookupPill
  };

  /* ---- 1B. Living English -> Korean 3D Signboards (WorldSigns) ---- */
  var WORLD_SIGN_DEFS = [
    {
      id: 'town-cafe', region: 'town', matchTarget: 'cafe',
      en: 'Café', ko: '카페',
      phrase: '어서 오세요! 아이스 커피 있어요.',
      phraseEn: 'Welcome! We have iced coffee.',
      gloss: '어서=welcome=어서 오세요;오세요=come in=어서 오세요;아이스=iced;커피=coffee=커피;있어요=we have=있어요',
      keywords: ['카페', '커피', '아메리카노'], color: '#1f6f68'
    },
    {
      id: 'town-restaurant', region: 'town', matchTarget: 'restaurant',
      en: 'Restaurant', ko: '식당',
      phrase: '맛있는 비빔밥 하나 주세요.',
      phraseEn: 'One delicious bibimbap, please.',
      gloss: '맛있는=delicious=맛있어요;비빔밥=bibimbap=비빔밥;하나=one=하나;주세요=please give me=주세요',
      keywords: ['식당', '비빔밥', '김치'], color: '#c44d38'
    },
    {
      id: 'town-shop', region: 'town', matchTarget: 'shop',
      en: 'Clothes Shop', ko: '옷 가게',
      phrase: '예쁜 옷 여기서 입어 보세요!',
      phraseEn: 'Try on nice clothes right here!',
      gloss: '예쁜=pretty=예뻐요;옷=clothes=옷;여기서=here=여기;입어=try on=입어요;보세요=please try',
      keywords: ['가게', '옷', '셔츠'], color: '#734c9e'
    },
    {
      id: 'town-taxi', region: 'town', matchTarget: 'taxi',
      en: 'Taxi Stand', ko: '택시',
      phrase: '안녕하세요! 어디로 가세요?',
      phraseEn: 'Hello! Where are you going?',
      gloss: '안녕하세요=hello=안녕하세요;어디로=where to=어디;가세요=are you going=가요',
      keywords: ['택시', '어디', '가요'], color: '#c98c1e'
    },
    {
      id: 'town-subway', region: 'town', matchTarget: 'subway',
      en: 'Subway', ko: '지하철',
      phrase: '교통카드 여기서 살 수 있어요.',
      phraseEn: 'You can buy a transit card here.',
      gloss: '교통카드=transit card;여기서=here=여기;살=buy=사요;수=can;있어요=can=있어요',
      keywords: ['지하철', '역', '교통카드'], color: '#2a6fb0'
    },
    {
      id: 'town-hotel', region: 'town', matchTarget: 'hotel',
      en: 'Hotel', ko: '호텔',
      phrase: '체크인하고 싶어요. 방 있어요?',
      phraseEn: 'I want to check in. Is there a room?',
      gloss: '체크인하고=check in;싶어요=I want to;방=room=방;있어요=is there=있어요',
      keywords: ['호텔', '방', '체크인'], color: '#2d5678'
    },
    {
      id: 'town-pharmacy', region: 'town', matchTarget: 'pharmacy',
      en: 'Pharmacy', ko: '약국',
      phrase: '어서 오세요. 어디가 불편하세요?',
      phraseEn: 'Welcome. What seems to be the trouble?',
      gloss: '어서=welcome=어서 오세요;오세요=come in=어서 오세요;어디가=where=어디;불편하세요=bothers you',
      keywords: ['약국', '약', '머리'], color: '#2b8a62'
    },
    {
      id: 'cove-dock', region: 'cove', matchTarget: 'dock',
      en: 'Harbor Dock', ko: '항구',
      phrase: '다른 섬으로 함께 항해해요!',
      phraseEn: 'Let us sail to another island together!',
      gloss: '다른=another;섬으로=to island;함께=together;항해해요=let us sail',
      keywords: ['항구', '바다', '섬'], color: '#1b6e8c'
    },
    {
      id: 'cove-shop', region: 'cove', matchTarget: 'shop',
      en: 'Bok\'s Shop', ko: '복이 가게',
      phrase: '필요한 물건 여기서 골라 보세요!',
      phraseEn: 'Pick the items you need right here!',
      gloss: '필요한=needed=필요해요;물건=item;여기서=here=여기;골라=pick;보세요=please try',
      keywords: ['가게', '얼마', '주세요'], color: '#b85442'
    },
    {
      id: 'cove-bulletin', region: 'cove', matchTarget: 'bulletin',
      en: 'Reef Daily', ko: '산호 신문',
      phrase: '오늘의 산호 신문을 읽어 보세요!',
      phraseEn: 'Read today\'s Reef Daily newspaper!',
      gloss: '오늘의=today\'s=오늘;산호=coral=산호;신문을=newspaper=신문;읽어=read=읽다;보세요=try=보다',
      keywords: ['신문', '오늘', '읽다'], color: '#1b6e8c'
    },
    {
      id: 'beach-dock', region: 'beach', matchTarget: 'dock',
      en: 'Bottle Beach', ko: '유리병 해변',
      phrase: '바다에 편지를 띄워 보세요!',
      phraseEn: 'Try sending a letter out to sea!',
      gloss: '바다에=to the sea=바다;편지를=letter=편지;띄워=float, send;보세요=please try',
      keywords: ['바다', '편지', '해변'], color: '#2a8c8f'
    },
    {
      id: 'patterns-dock', region: 'patterns', matchTarget: 'dock',
      en: 'Pattern Pier', ko: '문장 부두',
      phrase: '자연스러운 한국어 문장을 만들어요!',
      phraseEn: 'Build natural Korean sentences!',
      gloss: '자연스러운=natural;한국어=Korean=한국어;문장을=sentence;만들어요=build, make',
      keywords: ['한국어', '문장', '만들어요'], color: '#6a52a8'
    }
  ];

  function townDoneMap(){
    try {
      var pid = (typeof S !== 'undefined' && S && S.profile && S.profile.id) ? S.profile.id : 'guest';
      var raw = typeof localStorage !== 'undefined' && localStorage.getItem('cc-town-done-' + pid);
      var parsed = raw ? JSON.parse(raw) : null;
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch(_e){ return {}; }
  }

  function stageFor(def){
    if(!def) return 0;
    try {
      if(typeof TuningStudio !== 'undefined' && TuningStudio && typeof TuningStudio.get === 'function'){
        var ov = TuningStudio.get().signStage;
        if(ov === '0' || ov === 0) return 0;
        if(ov === '1' || ov === 1) return 1;
        if(ov === '2' || ov === 2) return 2;
      }
    } catch(_e){}
    var maxR = 0, knownCount = 0;
    if(typeof Learner !== 'undefined' && typeof Learner.retrievability === 'function'){
      (def.keywords || []).forEach(function(kw){
        try {
          var rr = Learner.retrievability(kw, 'read');
          var rh = Learner.retrievability(kw, 'hear');
          var best = Math.max(rr == null ? 0 : rr, rh == null ? 0 : rh);
          if(best > maxR) maxR = best;
          if(best >= 0.78) knownCount++;
        } catch(_e){}
      });
    }
    var done = townDoneMap();
    if(maxR >= 0.78 || knownCount >= 2) return 2;
    if(maxR >= 0.40 || (def.matchTarget && done[def.matchTarget])) return 1;
    return 0;
  }

  function paintAtlas(defs, canvas){
    if(!canvas) return;
    var ctx = canvas.getContext('2d');
    if(!ctx) return;
    var W = canvas.width = 512, H = canvas.height = 512;
    var cw = 256, ch = 128;
    ctx.clearRect(0, 0, W, H);
    (defs || []).slice(0, 8).forEach(function(def, idx){
      var col = idx % 2, row = Math.floor(idx / 2);
      var x = col * cw, y = row * ch;
      var stage = stageFor(def);
      // Warm wooden outer bevel frame
      ctx.fillStyle = '#6b4226';
      ctx.fillRect(x + 2, y + 2, cw - 4, ch - 4);
      // Enamel interior
      ctx.fillStyle = def.color || '#1f6f68';
      ctx.fillRect(x + 10, y + 10, cw - 20, ch - 20);
      // Inner trim by stage
      ctx.strokeStyle = stage === 2 ? '#ffd45a' : stage === 1 ? '#f4d57b' : '#f7edd2';
      ctx.lineWidth = stage === 2 ? 4 : 2.5;
      ctx.strokeRect(x + 14, y + 14, cw - 28, ch - 28);
      // Corner brass rivets
      ctx.fillStyle = '#f2c968';
      [[x + 18, y + 18], [x + cw - 18, y + 18], [x + 18, y + ch - 18], [x + cw - 18, y + ch - 18]].forEach(function(pt){
        ctx.beginPath(); ctx.arc(pt[0], pt[1], 3.2, 0, Math.PI * 2); ctx.fill();
      });
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#fffaf0';
      if(stage === 0){
        ctx.font = '800 30px "Baloo 2", system-ui, sans-serif';
        ctx.fillText(def.en, x + cw / 2, y + ch / 2 - 4);
        ctx.fillStyle = 'rgba(255, 248, 226, 0.72)';
        ctx.fillRect(x + cw / 2 - 28, y + ch / 2 + 22, 56, 3);
      } else if(stage === 1){
        ctx.font = '800 32px "Baloo 2", system-ui, sans-serif';
        ctx.fillText(def.ko, x + cw / 2, y + ch / 2 - 14);
        ctx.fillStyle = '#ffe9a8';
        ctx.font = '700 18px "Nunito", system-ui, sans-serif';
        ctx.fillText(def.en, x + cw / 2, y + ch / 2 + 20);
      } else {
        ctx.font = '800 36px "Baloo 2", system-ui, sans-serif';
        ctx.fillText(def.ko, x + cw / 2, y + ch / 2 + 2);
        ctx.fillStyle = '#ffd45a';
        ctx.font = '800 15px system-ui, sans-serif';
        ctx.fillText('★', x + cw - 30, y + 30);
      }
    });
  }

  function findSpaceForSign(view, def){
    var spaces = view && view.spaces;
    if(!spaces || !spaces.length) return null;
    if(def.matchTarget === 'dock') return spaces[0] || null;
    if(def.matchTarget === 'bulletin') return spaces[Math.min(spaces.length - 1, 2)] || spaces[0] || null;
    if(def.matchTarget === 'shop'){
      return spaces.find(function(s){ return s.kind === 'shop'; }) || null;
    }
    return spaces.find(function(s){
      var act = s.item && s.item.d && s.item.d.regionActivity;
      return (act && act.id === def.matchTarget) || (s.item && s.item.d && s.item.d.id === def.matchTarget);
    }) || null;
  }

  function attach(view){
    var THREE = root.THREE;
    if(!THREE || !view || !view.scene || !view.spaces || !view.spaces.length) return;
    dispose(view);
    var rid = view.region ? view.region.id : 'cove';
    var defs = WORLD_SIGN_DEFS.filter(function(d){ return d.region === rid; });
    if(!defs.length) return;

    // Compute board center for outward placement
    var cx = 0, cz = 0;
    view.spaces.forEach(function(s){ cx += s.x; cz += s.z; });
    cx /= view.spaces.length; cz /= view.spaces.length;

    var placed = [];
    defs.forEach(function(def){
      var sp = findSpaceForSign(view, def);
      if(!sp) return;
      var ox = sp.x - cx, oz = sp.z - cz;
      var len = Math.hypot(ox, oz) || 1;
      var ux = ox / len, uz = oz / len;
      var sx = sp.x + ux * 2.45, sz = sp.z + uz * 2.45;
      var clear = view.spaces.every(function(t){ return Math.hypot(sx - t.x, sz - t.z) >= 2.1; });
      if(!clear){
        // Try slightly further outward
        sx = sp.x + ux * 2.85; sz = sp.z + uz * 2.85;
        clear = view.spaces.every(function(t){ return Math.hypot(sx - t.x, sz - t.z) >= 2.1; });
      }
      if(!clear) return;
      placed.push({ def: def, x: sx, y: (sp.y || 0) - 0.18, z: sz, yaw: Math.atan2(-ux, -uz) });
    });
    if(!placed.length) return;

    var grp = new THREE.Group();
    grp.name = 'world-signs';
    var woodMat = new THREE.MeshLambertMaterial({ color: view.night ? '#4d3220' : '#7c4c2a' });
    var postGrp = new THREE.Group();
    var facePos = [], faceUv = [], faceIdx = [];
    var hitMeshes = [];

    placed.forEach(function(p, idx){
      var post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 1.35, 7), woodMat);
      post.position.set(p.x, p.y + 0.65, p.z);
      postGrp.add(post);

      var back = new THREE.Mesh(new THREE.BoxGeometry(1.46, 0.78, 0.10), woodMat);
      back.position.set(p.x, p.y + 1.38, p.z);
      back.rotation.y = p.yaw;
      postGrp.add(back);

      // Enamel face quad offset +0.056 along sign normal
      var hw = 0.68, hh = 0.34, offZ = 0.056;
      var sinY = Math.sin(p.yaw), cosY = Math.cos(p.yaw);
      function xf(lx, ly){
        return [p.x + lx * cosY + offZ * sinY, p.y + 1.38 + ly, p.z - lx * sinY + offZ * cosY];
      }
      var v0 = xf(-hw, -hh), v1 = xf(hw, -hh), v2 = xf(hw, hh), v3 = xf(-hw, hh);
      var baseV = facePos.length / 3;
      facePos.push(v0[0], v0[1], v0[2], v1[0], v1[1], v1[2], v2[0], v2[1], v2[2], v3[0], v3[1], v3[2]);

      var col = idx % 2, row = Math.floor(idx / 2);
      var u0 = col * 0.5 + 0.008, u1 = (col + 1) * 0.5 - 0.008;
      var vTop = 1.0 - row * 0.25 - 0.008, vBot = 1.0 - (row + 1) * 0.25 + 0.008;
      faceUv.push(u0, vBot, u1, vBot, u1, vTop, u0, vTop);
      faceIdx.push(baseV, baseV + 1, baseV + 2, baseV, baseV + 2, baseV + 3);

      var hit = new THREE.Mesh(new THREE.BoxGeometry(1.65, 1.35, 0.55), new THREE.MeshBasicMaterial({ visible: false }));
      hit.position.set(p.x, p.y + 1.15, p.z);
      hit.rotation.y = p.yaw;
      hit.userData.worldSignId = p.def.id;
      grp.add(hit);
      hitMeshes.push(hit);
      if(view.hitables) view.hitables.push(hit);
      if(p.def.id === 'cove-bulletin' && root.HeroPropsLoader && typeof root.HeroPropsLoader.spawn === 'function'){
        (function(pos){
          root.HeroPropsLoader.spawn('bulletin-board', {
            scale: 0.78,
            pos: { x: pos.x, y: pos.y, z: pos.z },
            rotY: pos.yaw
          }).then(function(inst){
            if(inst && view._worldSigns && view._worldSigns.group === grp){
              grp.add(inst);
            }
          });
        })(p);
      }
    });

    var postsMerged = typeof reef3dMerge === 'function' && view.rig
      ? reef3dMerge(postGrp, view.rig, view.bake || {})
      : postGrp;
    grp.add(postsMerged);

    var canvas = document.createElement('canvas');
    var placedDefs = placed.map(function(p){ return p.def; });
    paintAtlas(placedDefs, canvas);
    var tex = new THREE.CanvasTexture(canvas);
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;

    var faceGeo = new THREE.BufferGeometry();
    faceGeo.setAttribute('position', new THREE.Float32BufferAttribute(facePos, 3));
    faceGeo.setAttribute('uv', new THREE.Float32BufferAttribute(faceUv, 2));
    faceGeo.setIndex(faceIdx);
    faceGeo.computeVertexNormals();
    var faceMat = new THREE.MeshBasicMaterial({ map: tex });
    var faceMesh = new THREE.Mesh(faceGeo, faceMat);
    faceMesh.frustumCulled = false;
    grp.add(faceMesh);

    view.scene.add(grp);
    view._worldSigns = {
      group: grp,
      defs: placedDefs,
      canvas: canvas,
      tex: tex,
      faceGeo: faceGeo,
      faceMat: faceMat,
      woodMat: woodMat,
      hitMeshes: hitMeshes,
      recorded: {}
    };
  }

  function refreshAtlas(view){
    var st = view && view._worldSigns;
    if(!st || !st.canvas || !st.tex) return;
    paintAtlas(st.defs, st.canvas);
    st.tex.needsUpdate = true;
  }

  function openSignCard(view, signId){
    var def = WORLD_SIGN_DEFS.find(function(d){ return d.id === signId; });
    if(!def || typeof document === 'undefined') return;
    var st = view && view._worldSigns;
    if(st && !st.recorded[signId]){
      st.recorded[signId] = true;
      if(typeof Learner !== 'undefined' && typeof Learner.record === 'function'){
        try { Learner.record(def.ko, 'read', 'good', { mode: 'world-sign' }); } catch(_e){}
      }
      refreshAtlas(view);
    }
    safeSpeakKo(def.ko);

    document.querySelectorAll('.ws-card-wrap').forEach(function(n){ n.remove(); });
    var stage = stageFor(def);
    var badge = stage === 2 ? 'Korean Mastered ★' : stage === 1 ? 'Bilingual · Learning' : 'English Sign';
    var wrap = document.createElement('div');
    wrap.className = 'ws-card-wrap';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-label', def.en + ' sign');
    wrap.innerHTML =
      '<div class="ws-card">' +
        '<div class="ws-card-head">' +
          '<span class="ws-stage s' + stage + '">' + wsEsc(badge) + '</span>' +
          '<button type="button" class="ws-close" data-ws-close aria-label="Close">×</button>' +
        '</div>' +
        '<div class="ws-title"><b lang="ko">' + wsEsc(def.ko) + '</b><span>' + wsEsc(def.en) + '</span></div>' +
        '<div class="ws-phrase">' + renderWords(def.phrase, def.gloss) + '</div>' +
        '<p class="ws-en" hidden>' + wsEsc(def.phraseEn) + '</p>' +
        '<div class="ws-actions">' +
          '<button type="button" class="r3-btn" data-ws-say>🔊 Hear</button>' +
          '<button type="button" class="r3-btn" data-ws-en>English</button>' +
        '</div>' +
      '</div>';
    (view && view.wrap ? view.wrap : document.body).appendChild(wrap);
    wrap.addEventListener('click', function(ev){
      if(ev.target === wrap || ev.target.closest('[data-ws-close]')){ wrap.remove(); return; }
      if(ev.target.closest('[data-ws-say]')){ safeSpeakKo(def.phrase); return; }
      var enBtn = ev.target.closest('[data-ws-en]');
      if(enBtn){
        var pEn = wrap.querySelector('.ws-en');
        if(pEn){ pEn.hidden = !pEn.hidden; enBtn.textContent = pEn.hidden ? 'English' : 'Hide English'; }
      }
    });
  }

  function dispose(view){
    var st = view && view._worldSigns;
    if(!st) return;
    if(view.hitables && st.hitMeshes){
      st.hitMeshes.forEach(function(h){
        var i = view.hitables.indexOf(h);
        if(i >= 0) view.hitables.splice(i, 1);
        if(h.geometry) h.geometry.dispose();
        if(h.material) h.material.dispose();
      });
    }
    if(st.group && view.scene) view.scene.remove(st.group);
    if(st.faceGeo) st.faceGeo.dispose();
    if(st.faceMat) st.faceMat.dispose();
    if(st.tex) st.tex.dispose();
    if(st.woodMat) st.woodMat.dispose();
    delete view._worldSigns;
  }

  root.WORLD_SIGN_DEFS = WORLD_SIGN_DEFS;
  root.WorldSigns = {
    defs: WORLD_SIGN_DEFS,
    stageFor: stageFor,
    paintAtlas: paintAtlas,
    attach: attach,
    refreshAtlas: refreshAtlas,
    openSignCard: openSignCard,
    dispose: dispose
  };
})();
