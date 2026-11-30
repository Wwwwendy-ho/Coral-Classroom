  /* ---------- REEF art: one small drawn scene per map place (viewBox 0 0 120 120) ---------- */
  var REEF_LINE = 'stroke="#173a44" stroke-opacity=".28" stroke-width="2" stroke-linejoin="round"';
  function reefMound(fill, top){
    return '<ellipse cx="60" cy="104" rx="50" ry="13" fill="'+(fill||'#e8c987')+'"/>' +
      '<ellipse cx="54" cy="100" rx="34" ry="6" fill="'+(top||'#f6e2b0')+'" opacity=".8"/>';
  }
  var REEF_ART = {
    reading: function(){ // an open storybook standing in the sand, kelp on both sides
      return reefMound() +
        '<path d="M22 100C14 82 28 70 20 52C14 40 22 30 18 20" fill="none" stroke="#3f9c6d" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M100 100C108 84 96 72 102 58C106 48 100 40 104 30" fill="none" stroke="#2f7d58" stroke-width="6" stroke-linecap="round"/>' +
        '<path d="M60 96L28 88V40L60 48Z" fill="#fff8e7" '+REEF_LINE+'/>' +
        '<path d="M60 96L92 88V40L60 48Z" fill="#fffdf6" '+REEF_LINE+'/>' +
        '<path d="M60 48V96" stroke="#c99a2e" stroke-width="3"/>' +
        '<path d="M26 92L60 100L94 92V86L60 94L26 86Z" fill="#2f9e6e"/>' +
        '<path d="M35 56l18 4M35 64l18 4M35 72l14 3M67 60l18-4M67 68l18-4M67 76l14-3" stroke="#7aa8b0" stroke-width="2.4" stroke-linecap="round"/>' +
        '<circle cx="44" cy="30" r="4" fill="#fff" opacity=".7"/><circle cx="52" cy="20" r="2.6" fill="#fff" opacity=".6"/>';
    },
    math: function(){ // a little sunken ship with a 1-2-3 porthole
      return reefMound() +
        '<path d="M14 72L104 64L94 98Q60 106 26 100Z" fill="#b8713a" '+REEF_LINE+'/>' +
        '<path d="M18 80L101 72" stroke="#8a4f1c" stroke-width="3"/><path d="M22 90L98 83" stroke="#8a4f1c" stroke-width="3"/>' +
        '<path d="M14 72L104 64L102 58L12 66Z" fill="#d08a3f"/>' +
        '<path d="M58 66L62 18" stroke="#6b3b14" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M62 22L88 30L62 40Z" fill="#ff8a6b" '+REEF_LINE+'/>' +
        '<circle cx="40" cy="84" r="11" fill="#bff3f0" stroke="#ffd166" stroke-width="4"/>' +
        '<text x="40" y="88.5" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="11" fill="#0b5d73">123</text>' +
        '<circle cx="76" cy="82" r="6" fill="#5e3410" opacity=".45"/>';
    },
    other: function(){ // a coral garden: branching coral, a sea fan and a brain coral
      return reefMound() +
        '<path d="M86 96L84 60Q84 40 96 30Q92 46 98 58Q100 70 92 96Z" fill="#ffa94d" '+REEF_LINE+'/>' +
        '<path d="M86 92L82 52M84 70L94 46M84 80L96 66M84 62L76 44" stroke="#ffd8a8" stroke-width="2" stroke-linecap="round"/>' +
        '<path d="M42 100C41 88 38 80 31 70C27 64 25 58 27 49M37 79C45 73 49 65 47 55M31 70C23 66 19 59 20 51M47 55C47 50 50 46 54 44M47 61C53 60 57 56 58 51" fill="none" stroke="#ff6f86" stroke-width="7" stroke-linecap="round"/>' +
        '<circle cx="27" cy="48" r="4" fill="#ffc2cc"/><circle cx="20" cy="50" r="4" fill="#ffc2cc"/><circle cx="54" cy="43" r="3.6" fill="#ffc2cc"/><circle cx="58" cy="50" r="3.4" fill="#ffc2cc"/>' +
        '<path d="M50 104Q50 82 66 82Q82 82 82 104Z" fill="#9b7be0" '+REEF_LINE+'/>' +
        '<path d="M56 98q4-4 0-8t4-6M64 100q-4-5 2-9t2-8M73 98q4-5-1-9" fill="none" stroke="#d7c8ff" stroke-width="2.2" stroke-linecap="round"/>';
    },
    korean: function(){ // a rock with a glowing paper lantern
      return reefMound() +
        '<path d="M24 102Q22 70 44 62Q70 54 92 70Q102 84 98 102Z" fill="#7d8f96" '+REEF_LINE+'/>' +
        '<path d="M60 58V30" stroke="#5c3a1e" stroke-width="3"/><path d="M50 30h20" stroke="#5c3a1e" stroke-width="4" stroke-linecap="round"/>' +
        '<circle cx="60" cy="46" r="20" fill="#ffd166" opacity=".35"/>' +
        '<rect x="46" y="32" width="28" height="30" rx="12" fill="#e2445c" '+REEF_LINE+'/>' +
        '<path d="M50 40h20M49 47h22M50 54h20" stroke="#ff9aa8" stroke-width="2"/>' +
        '<path d="M56 62l-2 8M60 62v9M64 62l2 8" stroke="#ffd166" stroke-width="2" stroke-linecap="round"/>';
    },
    science: function(){ // a glass flask full of bubbles
      return reefMound() +
        '<path d="M50 24h20v22l20 40q4 12-10 14H40q-14-2-10-14l20-40Z" fill="#dff6ff" fill-opacity=".85" '+REEF_LINE+'/>' +
        '<path d="M36 78h48l6 10q2 10-10 10H40q-12 0-10-10Z" fill="#4fc7cf"/>' +
        '<rect x="47" y="18" width="26" height="8" rx="4" fill="#7aa8b0"/>' +
        '<circle cx="52" cy="86" r="4" fill="#fff" opacity=".85"/><circle cx="66" cy="82" r="3" fill="#fff" opacity=".85"/><circle cx="60" cy="62" r="3.5" fill="#bff3f0"/>' +
        '<circle cx="64" cy="10" r="4" fill="#fff" opacity=".7"/><circle cx="56" cy="4" r="2.5" fill="#fff" opacity=".6"/>';
    },
    life: function(){ // a sandcastle
      return reefMound() +
        '<path d="M28 100V66h10v-6h8v6h8v-6h8v6h8v-6h8v6h10v34Z" fill="#f2cf7d" '+REEF_LINE+'/>' +
        '<path d="M48 66V40h6v-6h6v6h6v-6h6v6h-0v26" fill="#f6dc95" '+REEF_LINE+'/>' +
        '<path d="M60 100V86a8 8 0 0 1 16 0v14Z" fill="#c99a2e"/>' +
        '<path d="M60 34V14" stroke="#8a6516" stroke-width="2.5"/><path d="M60 14l14 5-14 5Z" fill="#ff8a6b"/>';
    },
    custom: function(){ // a tiny palm island
      return reefMound() +
        '<path d="M58 98Q54 70 62 44" fill="none" stroke="#a0662f" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M62 44Q40 34 26 44Q44 40 60 48ZM62 44Q84 32 98 42Q78 40 64 48ZM62 44Q56 24 40 20Q56 30 60 46ZM62 44Q72 24 88 22Q72 32 64 46Z" fill="#3f9c6d"/>' +
        '<circle cx="60" cy="48" r="4" fill="#7a4a1e"/><circle cx="66" cy="49" r="3.6" fill="#7a4a1e"/>';
    },
    treasure: function(){ // a treasure chest with gold
      return reefMound() +
        '<path d="M26 66h68v30q0 6-6 6H32q-6 0-6-6Z" fill="#a0602a" '+REEF_LINE+'/>' +
        '<path d="M24 66q0-26 36-26t36 26Z" fill="#c07a38" '+REEF_LINE+'/>' +
        '<path d="M26 66h68" stroke="#ffd166" stroke-width="5"/><path d="M40 42v58M80 42v58" stroke="#ffd166" stroke-width="4"/>' +
        '<rect x="54" y="62" width="12" height="16" rx="3" fill="#ffd166" stroke="#a8770a" stroke-width="2"/>' +
        '<circle cx="34" cy="38" r="5" fill="#ffd166"/><circle cx="88" cy="40" r="4" fill="#ffe39a"/><path d="M60 22l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1Z" fill="#fff4c2"/>';
    },
    story: function(){ // a message in a bottle
      return reefMound() +
        '<g transform="rotate(-24 60 70)">' +
          '<path d="M30 58h44q14 0 14 14t-14 14H30q-8 0-8-14t8-14Z" fill="#8fd3e8" fill-opacity=".85" '+REEF_LINE+'/>' +
          '<path d="M88 64h12v16H88Z" fill="#8fd3e8" '+REEF_LINE+'/>' +
          '<rect x="100" y="62" width="8" height="20" rx="3" fill="#b8713a"/>' +
          '<rect x="36" y="64" width="38" height="16" rx="4" fill="#fff4d6" stroke="#c99a2e" stroke-width="2"/>' +
          '<path d="M42 70h26M42 75h18" stroke="#c99a2e" stroke-width="2" stroke-linecap="round"/>' +
          '<path d="M30 62q10-2 18 0" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>' +
        '</g>';
    }
  };
  function reefArtSVG(id){
    var f = REEF_ART[id] || REEF_ART.custom;
    return '<svg class="reef-art-svg" viewBox="0 0 120 120" aria-hidden="true">' + f() + '</svg>';
  }

  /* ============ REEF: the child's cove map, silly deck transitions, treasure rewards ============ */
  // Child Mode only (Adult Mode screens never use any of this). Every animation here is skipped
  // when "Calm motion" is on in Settings or the device asks for reduced motion -- the screen just
  // changes, the same as before.
  function reefKid(){ return !!(S.profile && S.profile.mode === 'child' && !S.managingDecks); }
  // The game experience (3D board, transitions, music, praise) for every profile; grown-up tools stay
  // reachable through Edit Mode. Child-only rules (no countdowns, the math question to leave) use reefKid().
  function reefGame(){ return !!(S.profile && (S.profile.mode === 'adult' || reefKid())); }
  function reefCalm(){
    if(S.settings && S.settings.calmMotion) return true;
    try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch(e){ return false; }
  }
  function reefSyncBody(){
    document.body.classList.toggle('reef-kid', reefKid());
    document.body.classList.toggle('reef-calm', reefCalm());
  }

  // One place on the map per subject. Each keeps the same spot every time.
  var REEF_PLACES = {
    reading: { name:'Kelp Library', art:'📚', hue:'#2f9e6e', ink:'#1d6b49' },
    math:    { name:'Number Wreck', art:'⚓', hue:'#d9735a', ink:'#a24a33' },
    korean:  { name:'Lantern Reef', art:'🏮', hue:'#c2477a', ink:'#8f2c58' },
    science: { name:'Bubble Lab',   art:'🔬', hue:'#3a7bd5', ink:'#2558a0' },
    life:    { name:'Sandy Town',   art:'🏖️', hue:'#c99a2e', ink:'#8a6516' },
    other:   { name:'Coral Garden', art:'🪸', hue:'#7a5cc2', ink:'#56409a' }
  };
  function reefPlaceFor(id, label){
    var p = REEF_PLACES[id] || { name: (label || 'Secret') + ' Cove', art:'🏝️', hue:'#1c8c93', ink:'#0d5262' };
    return Object.assign({ artId: REEF_PLACES[id] ? id : 'custom' }, p);
  }
  function reefWireSay(root){
    root.querySelectorAll('[data-reef-say]').forEach(function(b){
      b.addEventListener('click', function(e){ e.stopPropagation(); try { Speech.speak(b.dataset.reefSay); } catch(err){} });
    });
  }

  /* ---------- transitions: a silly splash into a deck, a pop back up out of it ---------- */
  var reefBusy = false;
  function reefTxHTML(kind){
    var bubbles = '';
    for(var i = 0; i < 40; i++){   // a flurry of bubbles (these used to share the screen with three fish)
      var x = Math.round(Math.random() * 100), s = 10 + Math.round(Math.pow(Math.random(), 1.5) * 50), d = (0.05 + Math.random() * 0.5).toFixed(2);
      bubbles += '<span class="tx-bub" style="--x:'+x+'%;--s:'+s+'px;--d:'+d+'s"></span>';
    }
    return '' +
      '<div class="tx-water"><svg class="tx-crest" viewBox="0 0 1200 120" preserveAspectRatio="none"><path d="M0 70 C150 10 300 10 450 60 S750 120 900 50 S1100 0 1200 50 V120 H0 Z"/></svg></div>' +
      '<div class="tx-bubbles">'+bubbles+'</div>' +
      '<div class="tx-shelly">'+mascotTurtleSVG('tx-shelly-svg')+'</div>' +
      '<canvas class="tx-splash"></canvas>';
  }
  // An animated water splash drawn on a canvas: a crown of droplets thrown up and falling back with
  // gravity, a ripple ring, and spray. 'surface' sends the spray up from the bottom edge instead.
  function reefSplash(cv, cx, cy, kind){
    if(!cv || !cv.getContext) return;
    var dpr = Math.min(devicePixelRatio || 1, 2), W = innerWidth, H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; var g = cv.getContext('2d'); g.scale(dpr, dpr);
    var up = kind === 'surface', drops = [], n = up ? 70 : 90, t0 = performance.now(), k = Math.max(.8, Math.min(W, H) / 520);
    if(up){ cx = W / 2; cy = H + 10; }
    for(var i = 0; i < n; i++){
      var a = up ? (-Math.PI / 2 + (Math.random() - .5) * 1.6) : (-Math.PI / 2 + (Math.random() - .5) * 2.4);
      var sp = ((up ? 10 : 9) + Math.random() * (up ? 10 : 11)) * k, r = (4 + Math.random() * (up ? 10 : 9)) * k;
      drops.push({ x: cx + (up ? (Math.random() - .5) * W : (Math.random() - .5) * 30), y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: r, life: .75 + Math.random() * .5 });
    }
    // One drop is painted once (gradient and glint) and then stamped for every drop, stretched along its direction
    // of travel: far cheaper than building a gradient per drop per frame, which made the dive stutter on phones.
    var spr = reefSplash.spr;
    if(!spr){
      spr = reefSplash.spr = document.createElement('canvas'); spr.width = 96; spr.height = 48; var sg = spr.getContext('2d');
      var gr = sg.createRadialGradient(38, 17, 0, 48, 24, 48); gr.addColorStop(0, '#ffffff'); gr.addColorStop(.45, '#c9f2f2'); gr.addColorStop(1, '#4fc7cf');
      sg.fillStyle = gr; sg.beginPath(); sg.ellipse(48, 24, 47, 23, 0, 0, Math.PI * 2); sg.fill();
      sg.fillStyle = 'rgba(255,255,255,.85)'; sg.beginPath(); sg.arc(34, 16, 7, 0, Math.PI * 2); sg.fill();
    }
    function drop(d, alpha){ // a teardrop stretched along its direction of travel
      var v = Math.sqrt(d.vx * d.vx + d.vy * d.vy), ang = Math.atan2(d.vy, d.vx), len = d.r * (1 + Math.min(2.2, v / 6));
      var c = Math.cos(ang), s = Math.sin(ang);
      g.globalAlpha = alpha; g.setTransform(c * dpr, s * dpr, -s * dpr, c * dpr, d.x * dpr, d.y * dpr);
      g.drawImage(spr, -len, -d.r, len * 2, d.r * 2);
    }
    (function frame(now){
      var e = (now - t0) / 1000; g.clearRect(0, 0, W, H);
      if(!up && e < .7){ // ripple rings spreading out from the splash point
        for(var q = 0; q < 2; q++){ var re = Math.max(0, e - q * .12); g.globalAlpha = Math.max(0, .8 - re * 1.3); g.strokeStyle = "#ffffff"; g.lineWidth = 5 - q * 2;
          g.beginPath(); g.ellipse(cx, cy + 10, (40 + re * 420) * k, (12 + re * 110) * k, 0, 0, Math.PI * 2); g.stroke(); }
      }
      if(!up && e < .35){ // the crown: a sheet of water thrown up in a ring
        var c = e / .35, ch = Math.sin(c * Math.PI) * 190 * k, cw = (50 + c * 130) * k; g.globalAlpha = .85 * (1 - c * .6);
        var cg = g.createLinearGradient(0, cy - ch, 0, cy); cg.addColorStop(0, 'rgba(255,255,255,.95)'); cg.addColorStop(1, 'rgba(79,199,207,.8)');
        g.fillStyle = cg; g.beginPath(); g.moveTo(cx - cw, cy);
        for(var s = 0; s <= 8; s++){ var px = cx - cw + s / 8 * cw * 2; g.lineTo(px, cy - ch * (s % 2 ? 1 : .55)); }
        g.lineTo(cx + cw, cy); g.closePath(); g.fill();
      }
      if(!up && e > .18 && e < .75){ // the jet that shoots up from the middle after the crown
        var j = (e - .18) / .57, jh = Math.sin(j * Math.PI) * 300 * k, jw = 22 * k * (1 - j * .5);
        g.globalAlpha = .9 * (1 - j * .7); var jg = g.createLinearGradient(0, cy - jh, 0, cy); jg.addColorStop(0, '#ffffff'); jg.addColorStop(1, 'rgba(79,199,207,.85)');
        g.fillStyle = jg; g.beginPath(); g.moveTo(cx - jw, cy); g.quadraticCurveTo(cx - jw * .4, cy - jh * .6, cx, cy - jh); g.quadraticCurveTo(cx + jw * .4, cy - jh * .6, cx + jw, cy); g.closePath(); g.fill();
        g.beginPath(); g.arc(cx, cy - jh, jw * .9, 0, Math.PI * 2); g.fill();
      }
      drops.forEach(function(d){
        if(e > d.life) return;
        d.vy += .5 * k; d.x += d.vx; d.y += d.vy; drop(d, Math.min(1, (d.life - e) * 3));
      });
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.globalAlpha = 1;
      if(e < 1.3) requestAnimationFrame(frame);
    })(t0);
  }
  // Plays a transition and calls fn while the screen is covered. With Calm motion (or in Adult
  // Mode) fn just runs straight away.
  function reefGo(kind, fromEl, fn, always){   // always: play it even outside a profile (the title screen's dive)
    if((!always && !reefGame()) || reefCalm() || reefBusy){ fn(); return; }
    reefBusy = true; window.__reefTx = true;   // the 3D board pauses underneath while the water covers it
    var ov = document.createElement('div');
    ov.className = 'reef-tx reef-tx-' + kind;
    ov.setAttribute('aria-hidden', 'true');
    if(kind === 'swim'){
      var r = fromEl && fromEl.getBoundingClientRect ? fromEl.getBoundingClientRect() : null;
      var cx = r ? r.left + r.width / 2 : innerWidth / 2, cy = r ? r.top + r.height / 2 : innerHeight / 2;
      ov.style.setProperty('--cx', cx + 'px'); ov.style.setProperty('--cy', cy + 'px');
      ov.innerHTML = '<span class="tx-iris"></span>';
    } else {
      ov.innerHTML = reefTxHTML(kind);
      try { Sound.bubbles(5); Sound.bloop(kind === 'dive' ? 300 : 520, 0.35, 0.09); } catch(e){}
    }
    document.body.appendChild(ov);
    if(kind !== 'swim'){
      reefSplash(ov.querySelector('.tx-splash'), innerWidth / 2, innerHeight * .58, kind); // always in the middle of the screen
    }
    var mid = kind === 'swim' ? 230 : 450, end = kind === 'swim' ? 560 : 1050;   // the dive is quick: the new screen is in (and takes taps) under half a second
    setTimeout(function(){ try { fn(); } catch(e){ console.error('[Coral Classroom] transition', e); } ov.style.pointerEvents = 'none'; }, mid);   // once the new screen is in, its buttons take taps while the water clears
    setTimeout(function(){ ov.remove(); reefBusy = false; window.__reefTx = false; }, end);
  }
  function reefInDeck(){
    return ['study','summary','feed','story','equationFeed','langFeed','readAlong','flashFeed','miniStory','wordBank','lagoon','lagoonRead','town','townTalk','caves','patterns','beach','light','captain'].indexOf(S.view) !== -1;
  }
  // Every way out of a deck goes through goHome(), so this is the one place that adds the pop-up.
  // A region opened from a leg of Captain's Deck's voyage goes back there instead (deckBackHome, deck.js).
  function goHome(){
    if(deckBackHome()) return;
    if(reefGame() && reefInDeck()) reefGo('surface', null, goHomeNow);
    else goHomeNow();
  }

  /* ---------- a short tutor line on a miss: the answer, then what to try next time ---------- */
  function reefTip(answer){
    var a = String(answer || '').trim(), tip;
    if(/^-?\d+([.,]\d+)?$/.test(a)) tip = 'Next time, count up on your fingers to check.';
    else if(/[가-힣]/.test(a)) tip = 'Next time, say each block out loud, one at a time.';
    else if(/\s/.test(a)) tip = 'Next time, read it one word at a time, out loud.';
    else if(/^[A-Za-z]/.test(a)) tip = 'Next time, look at the first letter, ' + esc(a.charAt(0)) + ', and say the word slowly.';
    else tip = 'Next time, say it out loud with Shelly.';
    return '<span class="reef-tip"><span class="reef-tip-face" aria-hidden="true">🐢</span><span>' + tip + ' Shelly will bring this one back soon.</span></span>';
  }
  function reefSayAnswer(answer){
    if(!reefGame()) return;
    setTimeout(function(){ try { Speech.speak('It\'s ' + answer + '.'); } catch(e){} }, 1000);
  }

  /* ---------- treasure: one sea friend for every finished round ---------- */
  var REEF_FRIENDS = [
    { id:'octopus', e:'🐙', name:'Octopus', fact:'An octopus has eight arms and three hearts.' },
    { id:'puffer', e:'🐡', name:'Pufferfish', fact:'A pufferfish puffs up into a ball when it feels scared.' },
    { id:'dolphin', e:'🐬', name:'Dolphin', fact:'A dolphin breathes air through a blowhole on top of its head.' },
    { id:'turtle', e:'🐢', name:'Sea Turtle', fact:'A sea turtle can stay under water for a long time.' },
    { id:'crab', e:'🦀', name:'Crab', fact:'A crab walks sideways.' },
    { id:'jelly', e:'🪼', name:'Jellyfish', fact:'A jellyfish has no brain and no bones.' },
    { id:'shark', e:'🦈', name:'Shark', fact:'A shark grows new teeth again and again.' },
    { id:'humpback', e:'🐳', name:'Humpback Whale', fact:'Humpback whales sing long songs.' },
    { id:'bluewhale', e:'🐋', name:'Blue Whale', fact:'The blue whale is the biggest animal ever.' },
    { id:'seal', e:'🦭', name:'Seal', fact:'A seal can sleep in the water.' },
    { id:'squid', e:'🦑', name:'Squid', fact:'A squid squirts ink to hide.' },
    { id:'lobster', e:'🦞', name:'Lobster', fact:'A lobster has blue blood.' },
    { id:'shrimp', e:'🦐', name:'Shrimp', fact:'Some shrimp clean other fish.' },
    { id:'shell', e:'🐚', name:'Seashell', fact:'A hermit crab can move into an empty shell.' },
    { id:'coral', e:'🪸', name:'Coral', fact:'Coral is made of tiny animals.' },
    { id:'otter', e:'🦦', name:'Sea Otter', fact:'Sea otters hold hands while they sleep.' },
    { id:'penguin', e:'🐧', name:'Penguin', fact:'A penguin is a bird that swims but cannot fly.' },
    { id:'tropical', e:'🐠', name:'Reef Fish', fact:'Bright reef fish live near coral.' },
    { id:'fish', e:'🐟', name:'Fish', fact:'A fish breathes through its gills.' },
    { id:'oyster', e:'🦪', name:'Oyster', fact:'An oyster can make a pearl.' }
  ];
  function reefFriend(id){ return REEF_FRIENDS.find(function(f){ return f.id === id; }) || null; }
  function reefTally(){
    var c = (S.stats && S.stats.collection) || {};
    return { found: REEF_FRIENDS.filter(function(f){ return c[f.id]; }).length, total: REEF_FRIENDS.length };
  }
  // Adds a sea friend to newStats.collection and remembers it for the summary screen.
  function reefAward(stats, newStats){
    S.reefFind = null;
    if(!reefGame() || !S.sessionReviewed) return;
    reefWinSound(true); // finished the deck: the celebration music
    var have = Object.assign({}, stats.collection || {});
    var fresh = REEF_FRIENDS.filter(function(f){ return !have[f.id]; });
    var pool = fresh.length ? fresh : REEF_FRIENDS;
    var pick = pool[Math.floor(Math.random() * pool.length)];
    have[pick.id] = (have[pick.id] || 0) + 1;
    newStats.collection = have;
    S.reefFind = { id: pick.id, again: !fresh.length };
  }
  function reefSummary(){
    var deck = deckOrMyWords(S.currentDeckId) || { name:'Deck', emoji:'🌊' };
    var find = S.reefFind ? reefFriend(S.reefFind.id) : null;
    var earnedHTML = '';
    if(S.justEarnedBadges && S.justEarnedBadges.length){
      earnedHTML = '<div class="badge-earned-banner">' + BADGES.filter(function(b){ return S.justEarnedBadges.indexOf(b.id) !== -1; }).map(function(b){
        return '<div class="badge-earned-item"><span class="badge-earned-icon">'+b.icon+'</span><span>New badge: <strong>'+esc(b.name)+'</strong></span></div>';
      }).join('') + '</div>';
    }
    var head = find ? (S.reefFind.again ? 'Another ' + find.name + '!' : 'You found ' + (/^[AEIOU]/.test(find.name) ? 'an ' : 'a ') + find.name + '!') : 'Nice swimming!';
    app.innerHTML = '' +
      '<div class="reef-sum">' +
        '<div class="summary-card reef-sum-card">' +
          errorBannerHTML() +
          '<div class="reef-sum-deck">'+deck.emoji+' '+esc(deck.name)+' · All done!</div>' +
          (find ? '' +
            '<button type="button" class="reef-chest" data-reef-friend="'+find.id+'" aria-label="'+esc(head+' '+find.fact)+'">' +
              '<span class="reef-chest-rays" aria-hidden="true"></span>' +
              '<span class="reef-chest-friend" aria-hidden="true">'+find.e+'</span>' +
              '<span class="reef-chest-box" aria-hidden="true"><span class="lid"></span><span class="body"></span></span>' +
            '</button>' : '') +
          '<h2>'+esc(head)+'</h2>' +
          (find ? '<p class="reef-fact">'+esc(find.fact)+'</p><p class="reef-sum-note">It\'s in your aquarium now.</p>' : '') +
          earnedHTML +
          planNextHTML() +
          (S.planRun ? '' : '<div class="reef-sum-actions">' +
            '<button class="btn btn-primary" data-act="play-again">🔁 Play Again</button>' +
            '<button class="btn btn-ghost" data-act="back-home">'+(reefNight() ? '🌙 Back to the midnight reef' : '🪸 Back to the reef')+'</button>' +
            '<button class="btn btn-ghost" data-act="reef-treasure">🐠 My Aquarium</button>' +
          '</div>') +
        '</div>' +
      '</div>';
    wireErrorBanner();
    wirePlanNext();
    var chest = app.querySelector('[data-reef-friend]');
    if(chest){
      var sayIt = function(){ try { Speech.speak(head + ' ' + find.fact); } catch(e){} };
      chest.addEventListener('click', sayIt);
      if(!S.reefSaid || S.reefSaid !== S.reefFind){ S.reefSaid = S.reefFind; setTimeout(sayIt, reefCalm() ? 200 : 900); }
    }
    if(S.planRun) return;
    app.querySelector('[data-act="back-home"]').addEventListener('click', function(){ S.reefPlace = null; S.subjectFilter = 'all'; goHome(); });
    app.querySelector('[data-act="play-again"]').addEventListener('click', function(){ reefGo('dive', null, function(){ startStudy(S.currentDeckId); }); });
    app.querySelector('[data-act="reef-treasure"]').addEventListener('click', function(){ goHomeNow(); S.view = 'collection'; render(); });
  }
  /* ---------- My Aquarium: the sea friends she has found live in a glass tank ----------
     Swimmers cross the tank and turn at the glass, bottom-dwellers creep along the sand, jellyfish drift up and
     down. Tap one to hear its fact. Friends not found yet wait as shadows on the shelf below. */
  var REEF_AQ_BOTTOM = { crab: 1, lobster: 1, shrimp: 1, shell: 1, coral: 1, oyster: 1, octopus: 1 }, REEF_AQ_DRIFT = { jelly: 1 };
  var REEF_AQ_BIG = { humpback: 1, bluewhale: 1, shark: 1, dolphin: 1, turtle: 1, seal: 1 };
  function reefCollection(){
    var c = (S.stats && S.stats.collection) || {};
    var t = reefTally(), night = reefNight();
    var found = REEF_FRIENDS.filter(function(f){ return c[f.id]; });
    var rnd = function(i, k){ var x = Math.sin((i + 1) * 9301 + k * 49297) * 233280; return x - Math.floor(x); };   // steady per friend, so the tank looks the same each visit
    var bottomN = 0;
    var swimmers = found.map(function(f, i){
      var kind = REEF_AQ_BOTTOM[f.id] ? 'bottom' : REEF_AQ_DRIFT[f.id] ? 'drift' : 'swim';
      var dur = kind === 'bottom' ? 26 + rnd(i, 1) * 14 : kind === 'drift' ? 9 + rnd(i, 1) * 5 : 14 + rnd(i, 1) * 12;
      var top = kind === 'bottom' ? null : kind === 'drift' ? 12 + rnd(i, 2) * 30 : 8 + rnd(i, 2) * 52;
      var left = kind === 'bottom' ? 6 + (bottomN++ * 19) % 80 : 8 + rnd(i, 3) * 70;
      var style = '--dur:' + dur.toFixed(1) + 's;--del:-' + (rnd(i, 4) * dur).toFixed(1) + 's;' + (top != null ? 'top:' + top.toFixed(0) + '%;' : '') + '--x0:' + left.toFixed(0) + '%';
      return '<button type="button" class="aq-friend ' + kind + (REEF_AQ_BIG[f.id] ? ' big' : '') + '" style="' + style + '" data-reef-friend="' + f.id + '" aria-label="' + esc(f.name + '. ' + f.fact) + '">' +
        '<span class="aq-swim"><span class="aq-e">' + f.e + '</span></span>' + (c[f.id] > 1 ? '<small class="aq-n">×' + c[f.id] + '</small>' : '') + '</button>';
    }).join('');
    var bubbles = ''; for(var i = 0; i < 14; i++) bubbles += '<i style="left:' + (4 + rnd(i, 5) * 92).toFixed(0) + '%;--s:' + (5 + rnd(i, 6) * 10).toFixed(0) + 'px;--d:-' + (rnd(i, 7) * 7).toFixed(1) + 's;--t:' + (5 + rnd(i, 8) * 4).toFixed(1) + 's"></i>';
    var plants = '<span class="aq-weed" style="left:4%"></span><span class="aq-weed b" style="left:11%"></span><span class="aq-weed" style="left:88%"></span><span class="aq-weed b" style="left:93%"></span>' +
      '<span class="aq-rock" style="left:20%"></span><span class="aq-rock s" style="left:70%"></span><span class="aq-coral" style="left:78%">🪸</span>';
    var who = (S.profile && S.profile.name) ? S.profile.name + '\'s' : 'My';
    app.innerHTML = '' +
      '<div class="nav-row">' +
        '<button class="back-btn" data-act="reef-back">⟵ Reef</button>' +
      '</div>' +
      '<section class="reef-aquarium' + (night ? ' night' : '') + (reefCalm() ? ' calm' : '') + '">' +
        '<div class="aq-head"><h2><button type="button" class="aq-title" data-aq-lib>' + esc(who) + ' Aquarium</button></h2><p>' + t.found + ' of ' + t.total + ' sea friends live here. Finish a deck to find another one.</p></div>' +
        '<div class="reef-fact-box" id="reefFactBox" hidden></div>' +
        '<div class="aq-tank">' +
          '<div class="aq-water"><div class="aq-rays" aria-hidden="true"></div><div class="aq-bubbles" aria-hidden="true">' + bubbles + '</div>' +
            '<div class="aq-sand" aria-hidden="true"></div>' + plants + swimmers +
            (found.length ? '' : '<p class="aq-empty">Your aquarium is waiting for its first friend. Finish a deck to find one!</p>') +
          '</div><div class="aq-glass" aria-hidden="true"></div>' +
        '</div>' +
        '<div class="aq-stand"><button type="button" class="aq-plaque" data-aq-lib aria-label="Open the sea friends library">' + esc(who) + ' Aquarium <small>' + t.found + ' / ' + t.total + ' friends</small></button></div>' +
      '</section>';
    app.querySelector('[data-act="reef-back"]').addEventListener('click', function(){
      reefGo('swim', null, function(){ S.view = 'home'; S.reefPlace = null; S.subjectFilter = 'all'; render(); });
    });
    var box = app.querySelector('#reefFactBox');
    app.querySelectorAll('[data-aq-lib]').forEach(function(b){ b.addEventListener('click', function(){ try { Sound.bubbles(2); } catch(e){} reefFriendsLibrary(c, who); }); });
    function tell(id){
      var f = reefFriend(id); if(!f) return;
      box.hidden = false;
      box.innerHTML = '<span class="reef-fact-e">'+f.e+'</span><span><b>'+esc(f.name)+'</b><br>'+esc(f.fact)+'</span>';
      try { Sound.bubbles(2); } catch(e){}
      try { Speech.speak(f.name + '. ' + f.fact); } catch(e){}
    }
    reefAquarium3D(app.querySelector('.aq-water'), found, tell);   // the friends come alive in 3D when the device can draw it
    app.querySelectorAll('[data-reef-friend]').forEach(function(b){
      b.addEventListener('click', function(){
        var f = reefFriend(b.dataset.reefFriend);
        box.hidden = false;
        box.innerHTML = '<span class="reef-fact-e">'+f.e+'</span><span><b>'+esc(f.name)+'</b><br>'+esc(f.fact)+'</span>';
        app.querySelectorAll('.aq-friend.on').forEach(function(x){ x.classList.remove('on'); });
        b.classList.remove('on'); void b.offsetWidth; b.classList.add('on');
        try { Sound.bubbles(2); } catch(e){}
        try { Speech.speak(f.name + '. ' + f.fact); } catch(e){}
      });
    });
  }

  /* ---------- The sea friends library: every friend, found or not, opened from the aquarium's name ----------
     Found friends show their picture, name and how many times they've been found; tap one for its fact (read
     aloud) and it waves in the tank. Friends still to find are dark shapes with a question mark. */
  function reefFriendsLibrary(c, who){
    var old = document.querySelector('.aq-lib'); if(old) old.remove();
    var found = REEF_FRIENDS.filter(function(f){ return c[f.id]; }).length;
    var ov = document.createElement('div'); ov.className = 'aq-lib' + (reefNight() ? ' night' : ''); ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Sea friends library');
    ov.innerHTML = '<div class="aq-lib-card"><div class="aq-lib-head"><div><h2>' + esc(who) + ' Sea Friends</h2><p>' + found + ' of ' + REEF_FRIENDS.length + ' found</p></div>' +
      '<button type="button" class="aq-lib-x" data-close aria-label="Close the library">' + ccIcon('close') + '</button></div>' +
      '<div class="aq-lib-bar" aria-hidden="true"><i style="width:' + Math.round(found / REEF_FRIENDS.length * 100) + '%"></i></div>' +
      '<div class="aq-lib-detail" hidden></div>' +
      '<div class="aq-lib-grid">' + REEF_FRIENDS.map(function(f){
        var n = c[f.id] || 0;
        return n ? '<button type="button" class="aq-lib-f found" data-f="' + f.id + '"><img src="friend-pics/' + f.id + '.webp" alt=""><b>' + esc(f.name) + '</b>' + (n > 1 ? '<small>×' + n + '</small>' : '') + '</button>'
                 : '<div class="aq-lib-f locked" aria-label="Not found yet"><img src="friend-pics/' + f.id + '.webp" alt=""><b>???</b><small>Not found yet</small></div>';
      }).join('') + '</div><p class="aq-lib-tip">Finish a deck to find a new friend.</p></div>';
    document.body.appendChild(ov);
    var det = ov.querySelector('.aq-lib-detail');
    function close(){ ov.remove(); }
    ov.addEventListener('click', function(e){
      if(e.target === ov || e.target.closest('[data-close]')) return close();
      var b = e.target.closest('.aq-lib-f.found'); if(!b) return;
      var f = reefFriend(b.dataset.f); ov.querySelectorAll('.aq-lib-f.on').forEach(function(x){ x.classList.remove('on'); }); b.classList.add('on');
      det.hidden = false;
      det.innerHTML = '<img src="friend-pics/' + f.id + '.webp" alt=""><div><b>' + esc(f.name) + '</b><p>' + esc(f.fact) + '</p><small>Found ' + (c[f.id] === 1 ? 'once' : c[f.id] + ' times') + '</small></div>';
      try { Speech.speak(f.name + '. ' + f.fact); } catch(err){}
      try { if(AQ.view) AQ.view.friends.forEach(function(cr){ if(cr.userData.id === f.id) cr.userData.happyAt = performance.now(); }); } catch(err){}   // it waves in the tank
    });
    ov.addEventListener('keydown', function(e){ if(e.key === 'Escape') close(); });
    var x = ov.querySelector('[data-close]'); if(x) x.focus();
  }

  /* ---------- Settings: Calm motion ---------- */
  function reefCalmHTML(){
    var on = !!(S.settings && S.settings.calmMotion);
    return '' +
      '<div class="stats-section">' +
        '<h3>🌊 Calm motion</h3>' +
        '<button type="button" class="algo-opt'+(on?' active':'')+'" data-act="toggle-calm-motion">' +
          '<span class="algo-name">'+(on ? '✅ On' : '⬜ Off')+'</span>' +
          '<span class="algo-blurb">Turns off the splash animations when a deck opens or closes, the moving map and the treasure chest animation. Screens change straight away instead. The device\'s own "Reduce Motion" setting does the same.</span>' +
        '</button>' +
      '</div>';
  }
  function reefWireCalm(){
    var b = app.querySelector('[data-act="toggle-calm-motion"]');
    if(!b) return;
    b.addEventListener('click', function(){
      var newSettings = Object.assign({}, S.settings, { calmMotion: !(S.settings && S.settings.calmMotion) });
      S.settings = newSettings;
      S.store.setSettings(newSettings);
      render();
    });
  }

  /* ---------- Shelly on the study screen: cheers after a right answer, encourages after a miss ---------- */
  function reefStudyBuddy(){
    if(!reefGame() || S.view !== 'study') return;
    var stage = app.querySelector('.stage');
    if(!stage || stage.classList.contains('stage-exit')) return;
    var mood = app.querySelector('.choice-feedback.ok') ? 'yay' : (app.querySelector('.choice-feedback.no') ? 'hmm' : 'idle');
    var say = mood === 'yay' ? 'Yay! 🎉' : (mood === 'hmm' ? 'Let\'s look together.' : '');
    var bud = stage.querySelector('.reef-buddy');
    if(!bud){
      bud = document.createElement('div');
      bud.className = 'reef-buddy';
      bud.setAttribute('aria-hidden', 'true');
      var night = false; try { night = coveSwimName() === 'Lumi'; } catch(e){}
      bud.innerHTML = '<div class="reef-seabed"></div>' + (night ? lumiSVG('reef-buddy-turtle lumi') : mascotTurtleSVG('reef-buddy-turtle')) + '<span class="reef-buddy-say"></span>';
      stage.appendChild(bud);
      stage.classList.add('has-buddy');
    }
    if(bud.dataset.mood !== mood){
      bud.dataset.mood = mood;
      bud.querySelector('.reef-buddy-say').textContent = say;
    }
  }
  afterRender('study buddy', reefStudyBuddy);
  afterRender('praise', reefPraiseCheck);
  afterRender('music', reefMusicUpdate);

  /* ---------- The board's menu ----------
     Clean, grouped, zero-redundancy menu: quick toggles (Music, Sound, Day/Night) at the top,
     followed by concise Learn/Explore, Extras, and Account sections. Duplicate map/travel/shop
     buttons that already live in the top bar or Map are omitted so the menu stays calm & scannable. */
  var BOARD_MENU = [
    ['.r3 [data-music-toggle]', null, function(b){ return b.getAttribute('aria-pressed') === 'true' ? 'Music: on' : 'Music: off'; }, 'quick'],
    ['[data-act="toggle-sound"]', null, function(b){ return /off/.test(b.getAttribute('aria-label') || '') ? 'Sounds: on' : 'Sounds: off'; }, 'quick'],
    ['[data-r3-theme]', null, function(){ return R3.view && R3.view.region ? (reefNight() ? 'Day view' : 'Night view') : reefNight() ? 'Sunlit reef' : 'Midnight reef'; }, 'quick'],
    ['[data-rb-home]', 'map', function(b){ return 'Back to ' + b.getAttribute('aria-label'); }, 'learn'],
    ['[data-rb-list]', 'cards', 'Island lessons', 'learn'],
    ['[data-act="open-library"]', 'library', 'All decks', 'learn'],
    ['[data-act="open-stats"]', 'progress', 'Progress', 'learn'],
    ['[data-act="toggle-edit-mode"]', 'edit', 'Edit decks', 'learn'],
    ['[data-jmb-news]', 'story', 'Reef Daily', 'learn'],
    ['[data-jmb-shop]', 'bag', 'Item shop', 'play'],
    ['[data-r3-games]', 'games', 'Minigames', 'play'],
    ['[data-jmb-friends]', 'heart', 'Friends & errands', 'play'],
    ['[data-jmb-decor]', 'island', 'Wardrobe & decor', 'play'],
    ['[data-jmb-special]', 'sun', function(){ return (typeof R3 !== 'undefined' && R3.view && R3.view.region && R3.view.region.id === 'light') ? 'Cycle weather' : 'Island activity'; }, 'play'],
    ['[data-jmb-radio]', 'headphones', 'Reef Radio', 'play'],
    ['[data-jmb-festival]', 'sparkle', 'Lantern Festival', 'play'],
    ['[data-jmb-cam]', 'sparkle', 'Shell camera', 'play'],
    ['#askBtn', 'ask', function(b){ return b.getAttribute('aria-label') || 'Ask Shelly'; }, 'play'],
    ['[data-jmb-tune]', 'settings', 'Tune', 'util'],
    ['[data-act="open-settings"]', 'settings', 'Settings', 'util'],
    ['[data-act="switch-profile"]', 'profiles', 'Switch profile', 'util'],
    ['.done-btn[data-act="exit-manager"]', 'check', 'Done editing', 'util']
  ];
  function reefBoardMenuClose(){
    var m = document.querySelector('.r3-menu'); if(!m) return;
    var btn = document.querySelector('.r3-menubtn'); if(btn) btn.setAttribute('aria-expanded', 'false');
    m.classList.remove('open'); setTimeout(function(){ m.remove(); }, 160);
    document.removeEventListener('pointerdown', reefBoardMenuOutside, true);
  }
  function reefBoardMenuOutside(e){ if(!e.target.closest('.r3-menu, .r3-menubtn')) reefBoardMenuClose(); }
  function reefBoardMenuOpen(btn){
    if(document.querySelector('.r3-menu')) return reefBoardMenuClose();
    var m = document.createElement('div'); m.className = 'r3-menu' + (reefNight() ? ' night' : ''); m.setAttribute('role', 'menu'); m.setAttribute('aria-label', 'Menu');
    var buckets = { quick: [], learn: [], play: [], util: [] };
    var tileColors = {
      '[data-act="open-library"]': 't-teal',
      '[data-act="open-stats"]': 't-gold',
      '[data-act="toggle-edit-mode"]': 't-coral',
      '[data-r3-shop]': 't-rose',
      '[data-r3-games]': 't-plum',
      '[data-jmb-friends]': 't-rose',
      '[data-jmb-decor]': 't-amber',
      '[data-jmb-news]': 't-teal',
      '[data-jmb-radio]': 't-sky',
      '[data-jmb-festival]': 't-coral',
      '[data-jmb-camera]': 't-mint',
      '#askBtn': 't-sky',
      '[data-r3-voy]': 't-gold',
      '[data-r3-mode]': 't-teal',
      '.rb-guide > summary': 't-sky',
      '[data-whats-new]': 't-amber'
    };
    var seen = {};
    BOARD_MENU.forEach(function(it){
      if(seen[it[0]]) return;
      var orig = document.querySelector(it[0]); if(!orig) return;
      if(orig.hasAttribute('data-r3-voy') && orig.hidden) return;
      if(orig.hasAttribute('data-r3-mode') && orig.hidden) return;
      seen[it[0]] = true;
      var sec = it[3] || (it[0] === '#askBtn' ? 'play' : 'learn');
      var label = typeof it[2] === 'function' ? it[2](orig) : it[2];
      var svg = it[1] ? ccIcon(it[1]) : (orig.querySelector('svg') ? orig.querySelector('svg').outerHTML : '');
      var isOn = (it[0].indexOf('music-toggle') >= 0 && orig.getAttribute('aria-pressed') === 'true') ||
                 (it[0].indexOf('toggle-sound') >= 0 && /off/.test(orig.getAttribute('aria-label') || '')) ||
                 (it[0] === '[data-r3-theme]' && reefNight());
      var tone = tileColors[it[0]] || (/shop/i.test(label) ? 't-rose' : /camera/i.test(label) ? 't-mint' : /ask /i.test(label) ? 't-sky' : /game/i.test(label) ? 't-plum' : 't-teal');
      buckets[sec].push({ orig: orig, label: label, svg: svg, isOn: isOn, sec: sec, tone: tone });
    });
    if(!seen['[data-act="toggle-sound"]'] && typeof Sound !== 'undefined' && Sound && typeof Sound.isEnabled === 'function'){
      var sndOn = !!Sound.isEnabled();
      buckets.quick.splice(1, 0, {
        label: sndOn ? 'Sounds: on' : 'Sounds: off',
        svg: ccIcon(sndOn ? 'sound' : 'sound-off'),
        isOn: sndOn,
        sec: 'quick',
        tone: 't-teal',
        onClick: function(){ Sound.setEnabled(!Sound.isEnabled()); }
      });
    }
    function addRow(parent, entry, cls){
      var row = document.createElement('button'); row.type = 'button';
      row.className = 'r3-menu-row' + (cls ? ' ' + cls : '') + (entry.tone && cls.indexOf('r3-menu-tile') >= 0 ? ' ' + entry.tone : '') + (entry.isOn ? ' on' : '');
      row.setAttribute('role', 'menuitem');
      row.innerHTML = '<i class="r3-menu-ic" aria-hidden="true">' + entry.svg + '</i><span>' + esc(entry.label) + '</span>';
      row.addEventListener('click', function(){
        reefBoardMenuClose();
        if(entry.onClick){ entry.onClick(); return; }
        entry.orig.click();
        if(entry.orig.tagName === 'SUMMARY' && entry.orig.parentElement.open) entry.orig.focus({preventScroll:true});
      });
      parent.appendChild(row);
    }
    // Handcrafted Adventure Satchel / NookPhone Pause Menu Header (Shelly/Lumi medallion + explorer name!)
    var profName = (S && S.profile && S.profile.name) ? S.profile.name : 'Explorer';
    var head = document.createElement('div'); head.className = 'r3-menu-banner';
    head.innerHTML = '<span class="r3-menu-ava" aria-hidden="true">' + (typeof reefGuideMini === 'function' ? reefGuideMini(reefNight()) : '🐢') + '</span>' +
      '<div class="r3-menu-who"><b>' + esc(profName) + '</b><small>' + (reefNight() ? 'Midnight Reef' : 'Coral Classroom') + '</small></div>';
    m.appendChild(head);
    if(buckets.quick.length){
      var qBar = document.createElement('div'); qBar.className = 'r3-menu-quick';
      buckets.quick.forEach(function(e){ addRow(qBar, e, 'r3-menu-pill'); });
      m.appendChild(qBar);
    }
    // Colorful tactile 3D game-app squircle tile grid (span last orphan tile full-width so the grid is 100% symmetrical!)
    var allTiles = buckets.learn.concat(buckets.play);
    if(allTiles.length){
      var grid = document.createElement('div'); grid.className = 'r3-menu-grid';
      var spanLast = (allTiles.length % 3 === 1);
      allTiles.forEach(function(e, idx){
        addRow(grid, e, (spanLast && idx === allTiles.length - 1) ? 'r3-menu-tile wide' : 'r3-menu-tile');
      });
      m.appendChild(grid);
    }
    if(buckets.util.length){
      var foot = document.createElement('div'); foot.className = 'r3-menu-foot';
      buckets.util.forEach(function(e){ addRow(foot, e, 'r3-menu-sub'); });
      m.appendChild(foot);
    }
    var r = btn.getBoundingClientRect();
    m.style.top = Math.round(r.bottom + 8) + 'px'; m.style.right = Math.max(10, Math.round(innerWidth - r.right)) + 'px';
    document.body.appendChild(m); btn.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(function(){ m.classList.add('open'); });
    var first = m.querySelector('.r3-menu-row'); if(first) first.focus({ preventScroll: true });
    m.addEventListener('keydown', function(e){ if(e.key === 'Escape'){ reefBoardMenuClose(); btn.focus(); } });
    document.addEventListener('pointerdown', reefBoardMenuOutside, true);
  }
  function reefBoardMenuSync(){
    reefBoardMenuClose();
    var bar = document.querySelector('.cv3-hero .topbar > :last-child') || document.querySelector('.rb-actions'); if(!bar || bar.querySelector('.r3-menubtn')) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'icon-btn r3-menubtn'; b.setAttribute('aria-label', 'Menu'); b.setAttribute('aria-haspopup', 'menu'); b.setAttribute('aria-expanded', 'false'); b.title = 'Menu';
    b.innerHTML = ccIcon('menu'); b.addEventListener('click', function(){ reefBoardMenuOpen(b); });
    bar.appendChild(b);
    var wn = document.createElement('button'); wn.type = 'button'; wn.hidden = true; wn.setAttribute('data-whats-new', ''); wn.setAttribute('aria-label', 'What\'s new');
    wn.addEventListener('click', function(){ reefWhatsNew(true); }); bar.appendChild(wn);   // played from the menu (see whats-new.js)
  }
  afterRender('board menu', reefBoardMenuSync);

  /* ---------- No parent/grown-up password gate: profiles, settings, and edit mode open directly. ---------- */
  function reefNoPin(){ return true; }
  /* Inside a grown-up profile nothing asks again: the password was entered on the way in.
     Opening the profile and Manage Profiles (on the profile screen, outside any profile) still ask. */
  function reefInsideAdult(kind){
    return kind !== 'enterAdult' && kind !== 'manageProfiles' && !!(S.activeProfileId && S.profile && S.profile.mode === 'adult');
  }
  function reefSkipPin(kind){
    S.pinPromptFor = null;
    setTimeout(function(){ grownUpPassed(kind); }, 0);
  }
  // The configured password stays out of source and saved learner data. Only
  // its digest is compared; this local household gate shares the existing flow.
  function reefCheckGrownUpPassword(value){
    if(typeof value !== 'string' || !value) return Promise.resolve(false);
    if(!window.crypto || !window.crypto.subtle || typeof TextEncoder !== 'function') return Promise.reject(new Error('Password verification unavailable'));
    return window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(value)).then(function(buffer){
      var hex = Array.prototype.map.call(new Uint8Array(buffer), function(n){ return ('0' + n.toString(16)).slice(-2); }).join('');
      var target = String(BAKED_PIN_HASH || ''), len = Math.max(hex.length, target.length), diff = hex.length ^ target.length;
      for(var i = 0; i < len; i++) diff |= (hex.charCodeAt(i) || 0) ^ (target.charCodeAt(i) || 0);
      return diff === 0;
    });
  }
  window.CoralCoveVerifyGrownUpPassword = reefCheckGrownUpPassword;
  function reefGrownUpGate(kind){
    var g = S.adultGate = { kind:kind, pending:false }, t = pinPadTitles(kind);
    app.innerHTML = '' +
      '<div class="lock-screen reef-gate reef-password">' +
        '<h2>' + esc(t[0]) + '</h2><p>' + esc(t[1]) + '</p>' +
        '<form class="pin-wrap reef-password-form" novalidate>' +
          '<div class="field"><label for="adultGateInput">Password</label>' +
            '<input id="adultGateInput" name="grown-up-password" type="password" autocomplete="current-password" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="go" aria-describedby="adultGateMsg"></div>' +
          '<div id="adultGateMsg" class="reef-gate-msg" role="status" aria-live="polite"></div>' +
          '<div class="reef-gate-row"><button type="submit" class="btn btn-primary" data-gate="check">Unlock</button><button type="button" class="btn btn-ghost" data-gate="cancel">Cancel</button></div>' +
        '</form>' +
      '</div>';
    var inp = app.querySelector('#adultGateInput'), form = app.querySelector('.reef-password-form');
    var button = app.querySelector('[data-gate="check"]'), message = app.querySelector('#adultGateMsg');
    var gate = window.CoralCoveGate || {
      checkLock: function(){
        try {
          if(typeof localStorage === 'undefined') return { locked:false, waitSecs:0, fails:0, until:0 };
          var r = localStorage.getItem('cc-gate-lock');
          var o = r ? JSON.parse(r, function(k, v){ return (k === '__proto__' || k === 'constructor' || k === 'prototype') ? undefined : v; }) : null;
          var fails = o && typeof o.fails === 'number' && o.fails >= 0 ? Math.floor(o.fails) : 0;
          var until = o && typeof o.until === 'number' && o.until >= 0 ? o.until : 0;
          var now = Date.now(), locked = until > now;
          return { locked:locked, waitSecs: locked ? Math.ceil((until - now) / 1000) : 0, fails:fails, until:until };
        } catch(e){ return { locked:false, waitSecs:0, fails:0, until:0 }; }
      },
      recordFailure: function(){
        var cur = this.checkLock(), nf = cur.fails + 1;
        var secs = nf >= 5 ? Math.min(300, 15 * Math.pow(2, Math.min(nf - 5, 10))) : 0;
        var until = secs ? Date.now() + secs * 1000 : 0;
        try { if(typeof localStorage !== 'undefined') localStorage.setItem('cc-gate-lock', JSON.stringify({ fails:nf, until:until })); } catch(e){}
        return { fails:nf, secs:secs, until:until };
      },
      resetLock: function(){
        try { if(typeof localStorage !== 'undefined') localStorage.setItem('cc-gate-lock', JSON.stringify({ fails:0, until:0 })); } catch(e){}
      }
    };
    function current(){ return S.adultGate === g && S.pinPromptFor === kind && inp.isConnected; }
    function ready(text){ g.pending=false; inp.disabled=false; button.disabled=false; form.removeAttribute('aria-busy'); message.textContent=text; inp.focus(); }
    function check(){
      if(g.pending || !current()) return;
      var lk = gate.checkLock();
      if(lk.locked){
        inp.value='';
        message.textContent = 'Too many attempts. Wait ' + lk.waitSecs + 's and try again.';
        return;
      }
      var value=inp.value; inp.value='';
      if(!value){ message.textContent='Enter the password.'; inp.focus(); return; }
      g.pending=true; inp.disabled=true; button.disabled=true; form.setAttribute('aria-busy','true'); message.textContent='Checking password…';
      Promise.resolve().then(function(){ return reefCheckGrownUpPassword(value); }).then(function(ok){
        if(!current()) return;
        if(ok){ gate.resetLock(); S.adultGate=null; grownUpPassed(kind); }
        else {
          var failRes = gate.recordFailure();
          inp.setAttribute('aria-invalid','true');
          ready(failRes.secs ? 'Incorrect password. Too many attempts — wait ' + failRes.secs + 's.' : 'Incorrect password. Try again.');
        }
      },function(){ if(current()) ready('Password verification is unavailable. Reload and try again.'); });
    }
    function cancel(){ if(S.adultGate !== g) return; inp.value=''; S.adultGate=null; cancelPinPrompt(kind); }
    form.addEventListener('submit', function(e){ e.preventDefault(); check(); });
    app.querySelector('[data-gate="cancel"]').addEventListener('click', cancel);
    inp.addEventListener('input', function(){ inp.removeAttribute('aria-invalid'); message.textContent=''; });
    inp.addEventListener('keydown', function(e){ if(e.key === 'Enter'){ e.preventDefault(); check(); } else if(e.key === 'Escape'){ e.preventDefault(); cancel(); } });
    setTimeout(function(){ if(current()) try { inp.focus({ preventScroll:true }); } catch(e){} }, 50);
  }
  /* ---------- Leaving a deck early returns directly to the board (no math gate) ---------- */
  /* ---------- "Say it with me!": in the reading decks (Phonics Words and the other word feeds, and word cards
     she flips) a little Shelly swims in every few cards, says "Say it with me!" and reads the word again, then
     swims away. Child profile only; with Calm motion she fades in and out instead. ---------- */
  function reefSayWord(){
    if(!reefKid()) return null;
    var el = S.view === 'feed' ? document.querySelector('.feed-card-current .feed-word')
      : S.view === 'study' ? document.querySelector('.stage .flip-card:not(.flipped) .face-front .card-text') : null;
    var t = el && el.textContent.replace(/\s+/g, ' ').trim();
    return t && t.length <= 30 && /[a-z]/i.test(t) ? t : null;
  }
  afterRender('say it with me', function(){
    var word = reefSayWord();
    var old = document.querySelector('.cc-sayit');
    if(!word){ if(old && !reefSayWord.keep) old.remove(); return; }
    var sig = S.view + '|' + word, st = S.sayIt || (S.sayIt = { last: null, n: 0, next: 2, at: 0 });
    if(sig === st.last) return;
    st.last = sig; st.n++;
    if(st.n < st.next || Date.now() - st.at < 40000) return;
    st.n = 0; st.next = 4 + Math.floor(Math.random() * 3); st.at = Date.now();
    setTimeout(function(){
      if(reefSayWord() !== word || document.querySelector('.cc-sayit')) return;
      var d = document.createElement('div');
      d.className = 'cc-sayit' + (reefCalm() ? ' calm' : ''); d.setAttribute('aria-hidden', 'true');
      d.innerHTML = '<div class="cc-sayit-shelly">' + mascotTurtleSVG('cc-sayit-svg') + '</div><div class="cc-sayit-say">Say it with me!</div>';
      document.body.appendChild(d);
      var gone = function(){ if(!d.parentNode) return; d.classList.add('out'); setTimeout(function(){ d.remove(); }, 900); };
      setTimeout(function(){
        try { if(reefSayWord() === word) Speech.speak(word); } catch(e){}
        setTimeout(gone, 2400);
      }, 700);
      setTimeout(gone, 9000);   // never stays on screen
    }, 1800);   // after the card has been read once
  });

  var REEF_PRAISE = ['You got it right!', 'Great thinking!', 'You worked it out!', 'Nice careful work!', 'That\'s right! Good checking.', 'Awesome effort!', 'You did it! Great focus.', 'Yes! Good work.'];
  function reefPraiseLine(){ return REEF_PRAISE[Math.floor(Math.random() * REEF_PRAISE.length)]; }

  /* ---------- Praise after a right answer: a spoken line that names the effort, any deck type ---------- */
  var reefWasOk = false;
  function reefPraiseCheck(){
    var ok = reefGame() && !!app.querySelector('.choice-feedback.ok');
    if(ok && !reefWasOk){
      var line = reefPraiseLine();
      S.reefPraise = line;
      var bubble = app.querySelector('.reef-buddy-say');
      if(bubble) bubble.textContent = line + ' 🎉';
      // after the card's own answer has been read aloud
      clearTimeout(reefPraiseCheck.t);
      reefPopBubbles();
      reefWinSound(false);
    }
    if(ok && S.reefPraise){ var bub = app.querySelector('.reef-buddy-say'); if(bub) bub.textContent = S.reefPraise + ' 🎉'; }
    if(!ok) S.reefPraise = null;
    reefWasOk = ok;
  }

  /* ---------- Celebration bubbles after a right answer: they float up and pop when tapped ---------- */
  function reefPopsDone(layer){ if(!layer.children.length){ layer.classList.remove('active'); clearTimeout(layer._safety); } }
  function reefPopBubbles(){
    if(reefCalm() || !reefGame()) return;
    var layer = document.getElementById('reefPops');
    if(!layer){ layer = document.createElement('div'); layer.id = 'reefPops'; layer.className = 'reef-pops'; layer.setAttribute('aria-hidden', 'true'); document.body.appendChild(layer); }
    if(layer.children.length) return;
    // The bubbles can be popped, but taps anywhere else go straight through: the buttons under them work at once.
    layer.classList.add('active');
    clearTimeout(layer._safety); layer._safety = setTimeout(function(){ layer.textContent = ''; reefPopsDone(layer); }, 6500);
    for(var i = 0; i < 6; i++){
      var b = document.createElement('button');
      b.type = 'button'; b.tabIndex = -1; b.className = 'reef-pop';
      var size = 46 + Math.round(Math.random() * 38);
            var x = 4 + Math.random() * 82;
      b.style.cssText = '--x:' + x.toFixed(1) + 'vw;--s:' + size + 'px;--d:' + (3.2 + Math.random()).toFixed(2) + 's;--w:' + ((Math.random() - .5) * 60).toFixed(0) + 'px;animation-delay:' + (i * .12).toFixed(2) + 's';
      b.addEventListener('pointerdown', function(e){
        e.preventDefault(); e.stopPropagation();
        var me = e.currentTarget; if(me.classList.contains('popped')) return;
        var r = me.getBoundingClientRect();
        me.classList.add('popped'); me.style.left = r.left + 'px'; me.style.top = r.top + 'px';
        try { Sound.bloop(880 + Math.random() * 500, 0, .05); } catch(err){}
        setTimeout(function(){ me.remove(); reefPopsDone(layer); }, 320);
      });
      b.addEventListener('animationend', function(e){ if(e.animationName === 'reefPopRise'){ e.currentTarget.remove(); reefPopsDone(layer); } });
      layer.appendChild(b);
    }
  }

  /* ---------- Celebration music (Wendy's clip, win.mp3):
     the first four seconds after a right answer, the whole clip after finishing a deck. Played
     through Web Audio so it can fade out on the iPad too. Without the file, the usual chime plays. ---------- */
  var reefWinBuf = null, reefWinLoading = null, reefWinNode = null;
  function reefWinStop(){
    if(reefWinNode){
      try { reefWinNode.stop(); } catch(e){}
      try { reefWinNode.disconnect(); } catch(e){}
      reefWinNode = null;
    }
  }
  function reefWinLoad(){
    try { if(!Sound.isEnabled()) return null; } catch(e){ return null; }
    if(reefWinBuf || reefWinLoading) return reefWinLoading;
    var ctx = null; try { ctx = Sound.getCtx(); } catch(e){}
    if(!ctx || !window.fetch) return null;
    reefWinLoading = fetch('win.mp3').then(function(r){ if(!r.ok) throw new Error('no music file'); return r.arrayBuffer(); })
      .then(function(b){ return new Promise(function(res, rej){ ctx.decodeAudioData(b, res, rej); }); })
      .then(function(buf){ reefWinBuf = buf; return buf; })
      .catch(function(){ reefWinLoading = 'none'; return null; });
    return reefWinLoading;
  }
  function reefWinSound(full){
    try { if(!Sound.isEnabled()) return; } catch(e){ return; }
    if(!(S.profile && S.profile.mode === 'child')){ try { Sound.correct(); } catch(e){} return; }   // the "I Like to Move It" clip is just for the child's profile
    var ctx = null; try { ctx = Sound.getCtx(); } catch(e){}
    if(!ctx) return;
    if(!reefWinBuf){ var p = reefWinLoad(); if(p && p.then) p.then(function(buf){ if(buf && full && Sound.isEnabled()) reefWinSound(true); }); else { try { if(Sound.isEnabled()) Sound.correct(); } catch(e){} } return; }
    try {
      if(ctx.state === 'suspended' && ctx.resume) ctx.resume();
      reefWinStop();
      var src = ctx.createBufferSource(), gain = ctx.createGain(), t = ctx.currentTime;
      var dur = Math.min(reefWinBuf.duration, full ? 14 : 4), vol = full ? .7 : .5;
      src.buffer = reefWinBuf; src.connect(gain); gain.connect(ctx.destination);
      gain.gain.setValueAtTime(vol, t); gain.gain.setValueAtTime(vol, t + Math.max(0, dur - (full ? 1.5 : .6))); gain.gain.linearRampToValueAtTime(0.0001, t + dur);
      src.start(t, 0, dur + .05); reefWinNode = src;
      try { reefMusicDuck(dur + .3); } catch(e){}
    } catch(e){}
  }

  /* ---------- No "is resting" page: a child profile starts its session straight away, and after a
     session ends (results, then Done) it goes back to the profile lobby. ---------- */
  var reefEnded = false, reefStarting = false;
  function reefSkipResting(){
    if(reefEnded){ reefEnded = false; goToPicker(); return true; }
    app.innerHTML = '';
    if(!reefStarting){ reefStarting = true; beginSession(); setTimeout(function(){ reefStarting = false; }, 2000); }
    return true;
  }
  /* ---------- Ask Shelly offline: Korean word parts a beginner wonders about ----------
     No internet needed. Splits Korean into the main word plus common particles and endings, and can
     spell out the letters in each syllable. Anything else still needs Claude (online). */
  var KO_L = ['g','kk','n','d','tt','r','m','b','pp','s','ss','','j','jj','ch','k','t','p','h'];
  var KO_V = ['a','ae','ya','yae','eo','e','yeo','ye','o','wa','wae','oe','yo','u','wo','we','wi','yu','eu','ui','i'];
  var KO_T = ['','k','k','k','n','n','n','t','l','k','m','l','l','l','p','l','m','p','p','t','t','ng','t','t','k','t','p','t'];
  var KO_LJ = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ', KO_VJ = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ';
  var KO_TJ = ['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
  function koSyl(ch){ var c = ch.charCodeAt(0) - 0xAC00; if(c < 0 || c > 11171) return null; return { l: Math.floor(c / 588), v: Math.floor(c % 588 / 28), t: c % 28 }; }
  function koRom(s){ return Array.prototype.map.call(s, function(ch){ var j = koSyl(ch); return j ? KO_L[j.l] + KO_V[j.v] + KO_T[j.t] : ch; }).join(''); }
  function koHasFinal(ch){ var j = koSyl(ch); return !!(j && j.t); }
  function koPart(p){ return p + ' (' + koRomSaid(p) + ')'; }
  // Endings and particles, longest first. need: 'C' = only after a final consonant, 'V' = only after a vowel.
  var KO_ENDS = [
    ['고 싶어요', 'want to (polite)'], ['지 않아요', 'do not (polite)'], ['었어요', 'did — past, polite'], ['았어요', 'did — past, polite'], ['였어요', 'was / did — past, polite'], ['했어요', 'did — past, polite'],
    ['습니다', 'formal polite ending'], ['입니다', 'is / am / are (formal)'], ['이에요', 'is / am / are (polite)', 'C'], ['예요', 'is / am / are (polite)', 'V'], ['주세요', 'please give / please do it for me'],
    ['으세요', 'please do (polite)', 'C'], ['세요', 'please do (polite)'], ['해요', 'does (polite)'], ['어요', 'does / is (polite)'], ['아요', 'does / is (polite)'], ['니다', 'formal polite ending'],
    ['에서', 'at / from (where it happens)'], ['에게', 'to (a person)'], ['한테', 'to (a person)'], ['하고', 'and / with'], ['이랑', 'and / with', 'C'], ['랑', 'and / with', 'V'],
    ['으로', 'by / with / toward', 'C'], ['로', 'by / with / toward'], ['부터', 'from (a time)'], ['까지', 'until / up to'], ['처럼', 'like (the same as)'], ['보다', 'more than'],
    ['은', 'topic marker: what we are talking about', 'C'], ['는', 'topic marker: what we are talking about', 'V'], ['이', 'subject marker: who or what does it', 'C'], ['가', 'subject marker: who or what does it', 'V'],
    ['을', 'object marker: the thing the action is done to', 'C'], ['를', 'object marker: the thing the action is done to', 'V'], ['과', 'and', 'C'], ['와', 'and', 'V'],
    ['에', 'to / at / in (a place or time)'], ['의', '\'s (belongs to)'], ['도', 'also / too'], ['만', 'only'], ['요', 'makes it polite'], ['고', 'and then']
  ];
  // Common beginner words. Verbs are listed by the stem the endings attach to.
  var KO_WORDS = {
    '나':'I / me','저':'I / me (polite)','너':'you','우리':'we / our','엄마':'mom','아빠':'dad','언니':'older sister (said by a girl)','누나':'older sister (said by a boy)','오빠':'older brother (said by a girl)','형':'older brother (said by a boy)',
    '동생':'younger brother or sister','친구':'friend','선생님':'teacher','학생':'student','사람':'person','이름':'name','학교':'school','집':'home / house','방':'room','교실':'classroom','책':'book','연필':'pencil','가방':'bag',
    '물':'water','밥':'rice / a meal','우유':'milk','커피':'coffee','주스':'juice','빵':'bread','사과':'apple','바나나':'banana','김치':'kimchi','고기':'meat','과자':'snack / cookie','음식':'food',
    '고양이':'cat','개':'dog','강아지':'puppy','새':'bird','물고기':'fish','거북이':'turtle','바다':'sea','하늘':'sky','꽃':'flower','나무':'tree','비':'rain','눈':'snow / eye',
    '오늘':'today','내일':'tomorrow','어제':'yesterday','지금':'now','아침':'morning','저녁':'evening','밤':'night','시간':'time','한국':'Korea','한국어':'Korean (language)','영어':'English (language)',
    '이것':'this thing','그것':'that thing','저것':'that thing over there','이거':'this','그거':'that','뭐':'what','무엇':'what','누구':'who','어디':'where','언제':'when','왜':'why','어떻게':'how',
    '네':'yes','아니요':'no','안녕':'hi / bye (to a friend)','안녕하세요':'hello (polite)','감사합니다':'thank you (formal)','고마워요':'thank you (polite)','미안해요':'I am sorry (polite)','죄송합니다':'I am sorry (formal)',
    '안':'not','못':'cannot','아주':'very','정말':'really','많이':'a lot','조금':'a little','같이':'together','다시':'again',
    '하':'do','먹':'eat','마시':'drink','가':'go','오':'come','보':'see / watch','읽':'read','쓰':'write / use','듣':'listen','말하':'speak','공부하':'study','좋':'good / like','싫':'dislike','크':'big','작':'small',
    '있':'there is / have','없':'there is not / do not have','자':'sleep','놀':'play','사':'buy','주':'give','알':'know','모르':'not know','좋아하':'like','사랑하':'love','배우':'learn','앉':'sit','일어나':'get up',
    '공부':'study','사랑':'love','숙제':'homework','게임':'game','노래':'song','그림':'picture'
  };
  // Some everyday verb forms that join two sounds together (가 + 아요 = 가요).
  var KO_FORMS = { '가요':['가','go','아요'], '와요':['오','come','아요'], '봐요':['보','see / watch','아요'], '해요':['하','do','여요'], '마셔요':['마시','drink','어요'], '자요':['자','sleep','아요'], '사요':['사','buy','아요'],
    '줘요':['주','give','어요'], '배워요':['배우','learn','어요'], '써요':['쓰','write / use','어요'], '커요':['크','big','어요'], '좋아요':['좋','good / like','아요'], '있어요':['있','there is / have','어요'], '없어요':['없','there is not / do not have','어요'],
    '먹어요':['먹','eat','어요'], '읽어요':['읽','read','어요'], '들어요':['듣','listen','어요'], '몰라요':['모르','not know','아요'], '알아요':['알','know','아요'], '놀아요':['놀','play','아요'], '앉아요':['앉','sit','아요'], '갔어요':['가','go','았어요'], '했어요':['하','do','였어요'], '먹었어요':['먹','eat','었어요'], '봤어요':['보','see / watch','았어요'], '왔어요':['오','come','았어요'], '마셨어요':['마시','drink','었어요'] };
  function koEndMeaning(e){ for(var i = 0; i < KO_ENDS.length; i++) if(KO_ENDS[i][0] === e) return KO_ENDS[i][1]; return e === '여요' ? 'does (polite)' : ''; }
  function koSplitWord(w){
    if(KO_WORDS[w]) return [{ part: koPart(w), meaning: KO_WORDS[w] }];
    if(KO_FORMS[w]){ var f = KO_FORMS[w]; return [{ part: koPart(f[0]) + ' + ' + f[2], meaning: f[1] + ', joined with ' + f[2] + ' — ' + koEndMeaning(f[2]) }]; }
    for(var i = 0; i < KO_ENDS.length; i++){
      var e = KO_ENDS[i][0], need = KO_ENDS[i][2];
      if(e.indexOf(' ') !== -1 || w.length <= e.length || w.slice(-e.length) !== e) continue;
      var stem = w.slice(0, -e.length), last = stem.slice(-1);
      if(need === 'C' && !koHasFinal(last)) continue;
      if(need === 'V' && koHasFinal(last)) continue;
      // a two-syllable word like 포도 (grape) is only split when the first part is a word we know
      if(w.length <= 2 && !KO_WORDS[stem] && !KO_FORMS[stem]) continue;
      var head = koSplitWord(stem);
      return head.concat([{ part: koPart(e), meaning: KO_ENDS[i][1] }]);
    }
    return [{ part: koPart(w), meaning: 'the main word', unknown: true }];
  }
  function koLetters(text){
    var out = [];
    Array.prototype.forEach.call(text.replace(/[^가-힣]/g, ''), function(ch){
      var j = koSyl(ch); if(!j || out.length >= 8) return;
      var bits = [KO_LJ[j.l] + ' (' + (KO_L[j.l] || 'silent at the start') + ')', KO_VJ[j.v] + ' (' + KO_V[j.v] + ')'];
      if(j.t) bits.push(KO_TJ[j.t] + ' (' + KO_T[j.t] + ', at the bottom)');
      out.push({ part: ch + ' (' + koRom(ch) + ')', meaning: bits.join(' + ') });
    });
    return out;
  }
  // Returns an answer in Ask Shelly's shape, or null when the question has no Korean in it.
  function koLocalAnswer(q, card){
    var ko = (String(q).match(/[가-힣]+(?:\s+[가-힣]+)*/g) || []).join(' ').trim();
    if(!ko) return koRomanAnswer(q, card);   // "what is meonje?": Korean typed in English letters
    var words = ko.split(/\s+/).slice(0, 6), wantLetters = /letter|spell|sound|read|syllable|글자|자모/i.test(q) || (words.length === 1 && ko.length === 1);
    var parts = [];
    if(wantLetters) parts = koLetters(ko);
    else {
      for(var i = 0; i < words.length; i++){
        if(words[i] === '싶어요' && i > 0) continue;
        var w = words[i] + (words[i + 1] === '싶어요' && /고$/.test(words[i]) ? ' 싶어요' : '');
        if(w.indexOf(' 싶어요') !== -1){ var st = w.replace(/고 싶어요$/, ''); parts = parts.concat(koSplitWord(st), [{ part: koPart('고 싶어요'), meaning: 'want to (polite)' }]); }
        else parts = parts.concat(koSplitWord(words[i]));
      }
    }
    var whole = card && card.front && card.front.replace(/[^가-힣\s]/g, '').trim() === ko && card.back ? card.back : '';
    var answer = wantLetters ? '“' + ko + '” is written with these letters. Each block is one syllable.'
      : (whole ? '“' + ko + '” (' + koRom(ko) + ') means: ' + whole + '. ' : '“' + ko + '” (' + koRom(ko) + ') ') + (parts.length > 1 ? 'Here are its parts.' : '');
    var unknown = parts.some(function(p){ return p.unknown; });
    if(unknown && !whole) answer += ' I know the parts that are listed. For the meaning of the main word, ask again when you are online.';
    return { answer: answer.trim(), parts: parts.map(function(p){ return { part: p.part, meaning: p.meaning }; }).slice(0, 8), example: '', offline: true };
  }

  /* ---------- Korean typed in English letters ("what is meonje?") ----------
     Learners often ask about a word they heard, spelled the way it sounds, and not quite right. Every Korean word
     Shelly knows (her word list, the beginner words below, and every card in this profile's decks) is romanised
     two ways, as spelled and as said (한국어: hangukeo / hangugeo), and compared loosely: sounds learners mix up count
     as the same (eo/o/u, ae/e, g/k, d/t, b/p, j/ch, r/l, s/ss, doubled letters), and a letter or two may be off.
     Shelly explains the closest word and offers the next closest ("Or did you mean…?"). Online, the same guesses go
     to Claude as hints (askGo in ask.js). */
  var KO_MORE = {
    '먼저':'first; before anyone or anything else','먼지':'dust','나중에':'later','지금':'now','오늘':'today','내일':'tomorrow','어제':'yesterday','언제':'when','어디':'where','누구':'who',
    '무엇':'what','뭐':'what','왜':'why','어떻게':'how','얼마':'how much','몇':'how many','여기':'here','거기':'there (near you)','저기':'over there','이거':'this (thing)','그거':'that (thing near you)',
    '저거':'that (thing over there)','네':'yes','아니요':'no','감사합니다':'thank you (polite)','고마워요':'thanks','미안해요':'sorry','죄송합니다':'I am sorry (very polite)','괜찮아요':'it is okay; I am fine',
    '안녕하세요':'hello','안녕히 가세요':'goodbye (to someone who is leaving)','안녕히 계세요':'goodbye (said when you leave)','반가워요':'nice to meet you','잘 먹겠습니다':'thank you for the food (before eating)',
    '잘 먹었습니다':'thank you for the food (after eating)','맛있어요':'it is delicious','주세요':'please give me','화장실':'restroom; toilet','물':'water','밥':'rice; a meal','커피':'coffee','차':'tea; car',
    '우유':'milk','빵':'bread','고기':'meat','김치':'kimchi','메뉴':'menu','계산서':'the bill','영수증':'receipt','카드':'card','현금':'cash','돈':'money','원':'won (Korean money)','가게':'shop',
    '시장':'market','편의점':'convenience store','식당':'restaurant','카페':'café','호텔':'hotel','방':'room','예약':'reservation','열쇠':'key','지하철':'subway','버스':'bus','택시':'taxi',
    '기차':'train','역':'station','공항':'airport','표':'ticket','길':'road; way','오른쪽':'right side','왼쪽':'left side','앞':'front','뒤':'back; behind','옆':'beside; next to','위':'up; above',
    '아래':'down; below','안':'inside','밖':'outside','가까워요':'it is close','멀어요':'it is far','많이':'a lot','조금':'a little','너무':'too; very','정말':'really','아주':'very','같이':'together',
    '혼자':'alone','다시':'again','천천히':'slowly','빨리':'quickly','잠깐만요':'just a moment','도와주세요':'please help me','몰라요':'I do not know','알아요':'I know','이해해요':'I understand',
    '한국어':'the Korean language','영어':'the English language','한국':'Korea','미국':'the United States','사람':'person','친구':'friend','가족':'family','엄마':'mom','아빠':'dad','이름':'name',
    '시간':'time; hour','분':'minute','시':"o'clock",'날씨':'weather','비':'rain','눈':'snow; eye','더워요':'it is hot','추워요':'it is cold','좋아요':'good; I like it','싫어요':'I do not like it',
    '비싸요':'it is expensive','싸요':'it is cheap','있어요':'there is; I have','없어요':'there is not; I do not have','가요':'go','와요':'come','먹어요':'eat','마셔요':'drink','봐요':'see; watch',
    '사요':'buy','해요':'do','공부해요':'study','일해요':'work','자요':'sleep','생일':'birthday','아침':'morning; breakfast','점심':'lunch','저녁':'evening; dinner','밤':'night','주말':'weekend',
    '하나':'one (native)','둘':'two (native)','셋':'three (native)','넷':'four (native)','다섯':'five (native)','일':'one (Sino); work; day','이':'two (Sino); this','삼':'three (Sino)','사':'four (Sino)',
    '오':'five (Sino)','물어봐도 돼요':'may I ask?','얼마예요':'how much is it?','어디예요':'where is it?','뭐예요':'what is it?','배고파요':'I am hungry','목말라요':'I am thirsty','피곤해요':'I am tired',
    '아파요':'it hurts; I am sick','병원':'hospital','약국':'pharmacy','경찰':'police','사진':'photo','핸드폰':'mobile phone','와이파이':'Wi-Fi','비밀번호':'password','충전':'charging','출구':'exit',
    '사랑해':'I love you (casual)','사랑해요':'I love you (polite)','고마워':'thanks (casual)','미안해':'sorry (casual)','알겠어요':'I see; got it','진짜':'really; for real','대박':'awesome; wow',
    '아이고':'oh my! (surprise or sympathy)','화이팅':'you can do it!','어서 오세요':'welcome (said by shop staff)','물론이죠':'of course','잘 자요':'sleep well','잘 지내요':'I am doing well',
    '입구':'entrance','문':'door','창문':'window','의자':'chair','책':'book','선물':'gift','옷':'clothes','신발':'shoes','가방':'bag','모자':'hat','우산':'umbrella','바다':'sea','산':'mountain','강':'river'
  };
  var KO_LINK = { 1:'g', 2:'kk', 4:'n', 7:'d', 8:'r', 16:'m', 17:'b', 19:'s', 20:'ss', 22:'j', 23:'ch', 24:'k', 25:'t', 26:'p', 27:'' };   // a final consonant read onto a following ㅇ
  function koRomSaid(w){   // as it sounds: linking onto ㅇ, and k/t/p before n/m becoming ng/n/m
    var cs = Array.from(w), out = '';
    cs.forEach(function(ch, i){
      var j = koSyl(ch); if(!j){ out += ch; return; }
      var nx = koSyl(cs[i + 1] || ''), init = KO_L[j.l], fin = KO_T[j.t];
      if(i > 0){ var pv = koSyl(cs[i - 1]); if(pv && pv.t && j.l === 11 && KO_LINK[pv.t] != null) init = KO_LINK[pv.t]; }
      if(nx && j.t && nx.l === 11 && KO_LINK[j.t] != null) fin = '';
      else if(nx && j.t && (nx.l === 2 || nx.l === 6)) fin = fin === 'k' ? 'ng' : fin === 't' ? 'n' : fin === 'p' ? 'm' : fin;
      out += init + KO_V[j.v] + fin;
    });
    return out;
  }
  function koLoose(r){
    return String(r || '').toLowerCase().replace(/[^a-z]/g, '')
      .replace(/eo|oo/g, 'o').replace(/eu/g, 'u').replace(/ae|ai|ay/g, 'e').replace(/ui/g, 'i').replace(/ee/g, 'i')
      .replace(/ch|jj|tch/g, 'j').replace(/z/g, 'j').replace(/sh/g, 's').replace(/kk|gg|g|ck|c|q/g, 'k').replace(/tt|dd|d/g, 't').replace(/pp|bb|b|f|v/g, 'p').replace(/ss/g, 's').replace(/r/g, 'l')
      .replace(/(.)\1+/g, '$1');
  }
  function koEdit(a, b){
    var m = a.length, n = b.length, d = []; for(var i = 0; i <= m; i++){ d[i] = [i]; } for(var j = 1; j <= n; j++) d[0][j] = j;
    for(i = 1; i <= m; i++) for(j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[m][n];
  }
  var KO_LEX = { pid: null, list: [] };
  function koLexAdd(map, ko, en, own){ ko = String(ko || '').replace(/[^가-힣 ]/g, '').trim(); if(!ko || ko.length > 12 || map[ko] && !own) return; map[ko] = { ko: ko, en: en, own: !!own }; }
  function koLexWarm(){   // her decks' Korean, read once per profile when Ask Shelly opens
    var pid = S.profile && S.profile.id; if(KO_LEX.pid === pid && KO_LEX.list.length) return;
    var map = {}; Object.keys(KO_WORDS).forEach(function(k){ koLexAdd(map, k, KO_WORDS[k]); }); Object.keys(KO_MORE).forEach(function(k){ koLexAdd(map, k, KO_MORE[k]); });
    var done = function(){ KO_LEX = { pid: pid, list: Object.keys(map).map(function(k){ var e = map[k], a = koLoose(koRom(k)), b = koLoose(koRomSaid(k)); e.keys = a === b ? [a] : [a, b]; return e; }) }; };
    done();
    if(!S.store || !S.decks) return;
    Promise.all(S.decks.filter(function(d){ return !d.archived; }).map(function(d){ return Promise.resolve(S.store.getCardsOnce(d.id)).catch(function(){ return []; }); })).then(function(lists){
      lists.forEach(function(cs){ (cs || []).forEach(function(c){
        var f = askPlainText(c.front), b = askPlainText(c.back), hk = /[가-힣]/;
        if(hk.test(f) && !hk.test(b)) koLexAdd(map, f, b, true); else if(hk.test(b) && !hk.test(f)) koLexAdd(map, b, f, true);
      }); });
      done();
    });
  }
  function askPlainText(h){ return safePlainText(h); }
  var KO_EN_STOP = /^(what|whats|is|are|does|do|mean|means|meaning|the|a|an|how|say|said|in|korean|word|words|of|to|i|it|this|that|can|could|you|please|tell|me|about|explain|translate|hear|heard|someone|someones|sound|sounds|like|thing|again|and|or|for|my|was|by|with|use|using|when|hey|hi|shelly|lumi)$/;
  // The closest Korean words to Korean typed in English letters, best first: [{ ko, en, rom, typed, d }]
  function koRomanCandidates(q){
    if(/[가-힣]/.test(q)) return [];
    var toks = (String(q).toLowerCase().match(/[a-z']+/g) || []).map(function(t){ return t.replace(/'/g, ''); }).filter(function(t){ return t.length >= 2 && !KO_EN_STOP.test(t); });
    var mentionsKo = /korean|hangul|한국/i.test(q), eng = window.CoralWords && window.CoralWords.isEnglish;
    if(!toks.length) return [];
    if(!KO_LEX.list.length) koLexWarm();
    var tries = [];
    for(var i = 0; i < toks.length; i++) for(var n = 1; n <= 4 && i + n <= toks.length; n++){
      var raw = toks.slice(i, i + n).join('');
      if(n === 1 && !mentionsKo && eng && eng(raw) && raw.length > 2) continue;   // an English word, not Korean
      tries.push({ typed: toks.slice(i, i + n).join(' '), loose: koLoose(raw) });
    }
    var best = [];
    tries.forEach(function(t){
      var L = t.loose.length; if(L < 2) return;
      var allow = L <= 3 ? 0 : L <= 5 ? 1 : L <= 8 ? 2 : 3;
      KO_LEX.list.forEach(function(e){
        var d = Math.min.apply(null, e.keys.map(function(k){ return koEdit(t.loose, k); }));
        if(d > allow) return;
        var rawT = t.typed.replace(/[^a-z]/g, ''), raws = [koRom(e.ko), koRomSaid(e.ko)];
        // "meonje" is the start of meonjeo: a strong hint; and the first sound is the one people hear best
        var pre = raws.some(function(k){ return rawT.length >= 4 && k.indexOf(rawT) === 0; }) || e.keys.some(function(k){ return k.indexOf(t.loose) === 0 || t.loose.indexOf(k) === 0; }) ? -.5 : 0;
        var first = e.keys[0].charAt(0) !== t.loose.charAt(0) ? .45 : 0;
        best.push({ ko: e.ko, en: String(e.en).replace(/[.!\s]+$/, ''), rom: koRomSaid(e.ko), typed: t.typed, d: d, score: d + pre + first - (e.own ? .15 : 0) - Math.min(L, 8) * .01 });
      });
    });
    best.sort(function(a, b){ return a.score - b.score; });
    var seen = {}; return best.filter(function(b){ if(seen[b.ko]) return false; seen[b.ko] = 1; return true; }).slice(0, 3);
  }
  function koRomanAnswer(q, card){
    var c = koRomanCandidates(q); if(!c.length) return null;
    var top = c[0], res = koLocalAnswer(top.ko, { front: top.ko, back: top.en }) || { parts: [] };
    var exact = top.d === 0 ? '' : ', the closest word I know';
    var answer = '“' + top.typed + '” sounds like ' + top.ko + ' (' + top.rom + exact + '). It means: ' + top.en + '.';
    var alt = c.slice(1).filter(function(x){ return x.d <= top.d + 1; });
    if(alt.length) answer += ' Or did you mean ' + alt.map(function(x){ return x.ko + ' (' + x.rom + ', ' + x.en.split(';')[0] + ')'; }).join(' or ') + '?';
    var parts = (res.parts || []).map(function(p){ return p.meaning === 'the main word' && p.part.indexOf(top.ko) === 0 ? { part: p.part, meaning: top.en } : p; });
    return { answer: answer, parts: parts, example: '', offline: true };
  }

  /* ---------- Never stuck (child profile) ----------
     After ten seconds without a tap, the next thing to do glows and Shelly says it at most once per screen state
     (never during an encounter dialog or talk sheet). A non-encounter board pop-up that is still waiting fifteen
     seconds after the first nudge closes itself, so she's back on the board. */
  var REEF_NUDGES = [
    // [what to find, what Shelly says]; the first one on screen wins
    ['.r3-mini-play .r3-tile:not(.up):not(.got)', 'Tap a card to turn it over!'],
    ['.r3-mini-play .r3-bub.want:not(.pop)', 'Pop the bubbles with the number!'],
    ['.r3-mini-play [data-odd="1"]', 'Tap the one that is different!'],
    ['.r3-panel .r3-btn.main', 'Tap the glowing button!'],
    ['.r3-panel [data-ok], .r3-panel [data-done], .r3-panel [data-close]', 'Tap the glowing button!'],
    ['.r3-dice-tip', 'Tap to roll the dice!'],
    ['.grade-row:not([hidden]) button', 'Did you get it right? Tap a button!'],
    ['.choice-row .choice-btn:not(:disabled)', 'Tap an answer!'],
    ['.blend-slider-handle', 'Slide the shell to sound it out!'],
    ['#flipCard:not(.flipped)', 'Tap the card to flip it!'],
    ['.feed-stage', 'Swipe up for the next one!'],
    ['.btn-primary', 'Tap the glowing button!']
  ];
  var reefNudge = { touch: Date.now(), last: 0, first: 0, view: '', spoken: {} };
  ['pointerdown', 'keydown', 'touchstart'].forEach(function(t){
    document.addEventListener(t, function(){ reefNudge.touch = Date.now(); reefNudge.first = 0; }, true);
  });
  function reefNudgeEncounterOpen(){
    if(typeof S !== 'undefined' && S.view === 'townTalk') return true;
    if(document.body && document.body.classList.contains('rpg-lesson')) return true;
    if(document.querySelector('.r3-person-panel, .rpg-dialogue, .rpg-stage-host, .tw-page, [data-person-practice]')) return true;
    if(typeof regionEncounterActive === 'function' && typeof R3 !== 'undefined' && R3.view && regionEncounterActive(R3.view)) return true;
    return false;
  }
  function reefNudgeStateKey(){
    var c = document.querySelector('.feed-card-current, .stage .face-front');
    var panel = document.querySelector('.r3-panel');
    var miniAsk = document.querySelector('.r3-mini-play .r3-mini-ask');
    var dice = document.querySelector('.r3-dice-tip');
    var v = (typeof S !== 'undefined' ? (S.view || '') + '|' + (S.pinPromptFor || '') : '');
    var at = (typeof R3 !== 'undefined' && R3.view) ? ('|' + (R3.view.region ? R3.view.region.id : 'cove') + '@' + R3.view.at) : '';
    var pKey = panel ? ('|panel:' + panel.className + ':' + (panel.querySelector('h3, h2') ? panel.querySelector('h3, h2').textContent.trim() : '')) : '';
    var mKey = miniAsk ? ('|mini:' + miniAsk.textContent.trim()) : '';
    var dKey = dice ? '|dice' : '';
    var cKey = c ? ('|card:' + c.textContent.trim().slice(0, 60)) : '';
    return v + at + pKey + mKey + dKey + cKey;
  }
  // a new screen or card starts the ten seconds again
  afterRender('never stuck', function(){ var c = document.querySelector('.feed-card-current, .stage .face-front'), v = S.view + '|' + (S.pinPromptFor || '') + '|' + (c ? c.textContent : ''); if(v !== reefNudge.view){ reefNudge.view = v; reefNudge.touch = Date.now(); reefNudge.first = 0; } });
  function reefVisible(el){ var r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight && getComputedStyle(el).visibility !== 'hidden'; }
  setInterval(function(){
    if(!reefKid() || document.hidden || window.__reefTx || reefBusy || document.querySelector('.reef-gate')) return;
    if(reefNudgeEncounterOpen()) return;
    var now = Date.now(), idle = now - reefNudge.touch;
    if(idle < 10000 || now - reefNudge.last < 12000) return;
    // a board pop-up that's still waiting after a nudge: close it (never an encounter/person dialog)
    var panel = document.querySelector('.r3-panel');
    if(panel && !panel.classList.contains('r3-person-panel') && reefNudge.first && now - reefNudge.first > 15000 && !panel.querySelector('.r3-mini-play')){
      var leave = panel.querySelector('[data-skip], [data-back], [data-close], [data-done], [data-no], [data-ok]');
      if(leave){ leave.click(); reefNudge.touch = now; reefNudge.first = 0; return; }
    }
    var ask = document.querySelector('.r3-mini-play .r3-mini-ask b');
    if(ask) document.querySelectorAll('.r3-bub').forEach(function(b){ b.classList.toggle('want', b.dataset.n === ask.textContent.trim()); });
    var stateKey = reefNudgeStateKey();
    for(var i = 0; i < REEF_NUDGES.length; i++){
      var el = Array.prototype.find.call(document.querySelectorAll(REEF_NUDGES[i][0]), reefVisible);
      if(!el) continue;
      reefNudge.last = now; if(!reefNudge.first) reefNudge.first = now;
      el.classList.remove('cc-nudge'); void el.offsetWidth; el.classList.add('cc-nudge');
      setTimeout(function(){ el.classList.remove('cc-nudge'); }, 4200);
      if(!reefNudgeEncounterOpen() && !reefNudge.spoken[stateKey]){
        if(Object.keys(reefNudge.spoken).length > 80) reefNudge.spoken = {};
        reefNudge.spoken[stateKey] = true;
      }
      return;
    }
  }, 1000);

  // Shelly (or Lumi at night) as a small picture, where an emoji turtle or fish used to stand in for her.
  function reefGuideMini(night, cls){ return '<span class="cc-guide-mini' + (cls ? ' ' + cls : '') + '" aria-hidden="true">' + (night ? lumiSVG('cc-guide-svg') : mascotTurtleSVG('cc-guide-svg')) + '</span>'; }
  // The loading cover's guide: Shelly by day, Lumi at night, bobbing in the middle while body.r3-loading is on.
  function reefLoadGuide(){
    var on = document.body.classList.contains('r3-loading'), el = document.querySelector('.r3-load-guide');
    if(on && !el){
      var night = false; try { night = reefNight(); } catch(e){}
      el = document.createElement('div'); el.className = 'r3-load-guide' + (night ? ' lumi' : ''); el.setAttribute('aria-hidden', 'true');
      el.innerHTML = night ? lumiSVG('r3-load-svg') : mascotTurtleSVG('r3-load-svg');
      document.body.appendChild(el);
    } else if(!on && el) el.remove();
  }
  new MutationObserver(reefLoadGuide).observe(document.body, { attributes: true, attributeFilter: ['class'] });

  /* ---------- A picture for each vocabulary word (child profile) ----------
     The story decks' words (and Word Feed: All Vocab, and the sight words) each have a picture in vocab-pics/:
     a Fluent 3D illustration (MIT) chosen to show what the word means, with a small second picture where one helps
     ("under": a crab and a down arrow). It sits above the word on the card's front and in the word feed. */
  var REEF_VOCAB_PICS = ["after", "afternoon", "already", "always", "aquarium", "around", "arrive", "because", "before", "bought", "bounce-house", "bright", "bring", "bucket", "bumpy", "campfire", "carefully", "catch", "check-out", "chocolate", "clown", "coach", "cones", "counts", "cover", "covered", "crackling", "crunch", "decided", "deep", "dig", "digging", "distance", "earthworm", "evening", "everyone", "extra", "feels", "field-trip", "finds", "finish", "first", "flour", "fluffy", "fresh", "friend", "fuzzy", "gently", "glowing", "golden-brown", "guide", "hard", "hardly", "hold", "including", "jerseys", "laugh", "librarian", "lining-up", "lobby", "moat", "net", "once", "outside", "penalty", "picks", "pile", "porch", "puffs", "puppet", "rainy", "roaring", "roasting", "roll", "row", "sandcastle", "scoop", "scores", "scratch", "season", "shady", "shelf", "shore", "sledding", "smells", "soft", "soil", "splashing", "stack", "sticks", "still", "stir", "straight", "stuffed", "through", "toast", "together", "tour", "turns", "twists", "under", "until", "visit", "water", "week", "wiggling", "zookeeper"];
  function reefVocabSlug(t){ return String(t || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  afterRender('vocab pictures', function(){
    if(!reefKid()) return;
    document.querySelectorAll('.stage .face-front .card-text, .feed-card .feed-word').forEach(function(el){
      var host = el.parentNode; if(!host || host.querySelector(':scope > .vocab-pic')) return;
      var slug = reefVocabSlug(el.textContent); if(REEF_VOCAB_PICS.indexOf(slug) < 0) return;
      var img = document.createElement('img'); img.className = 'vocab-pic'; img.alt = ''; img.decoding = 'async'; img.src = 'vocab-pics/' + slug + '.webp';
      host.insertBefore(img, el);
    });
  });
