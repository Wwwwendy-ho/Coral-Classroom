  /* ---------- HARBOR TOWN: talk with the townsfolk ----------
     The second new region of the sea chart (seamap.js), for conversation. A list of the townsfolk (town-talks.js),
     the best fit first, then one conversation as chat bubbles:
       the townsperson's line appears and plays in the natural Korean voice (tap a word for its meaning, or
       English for the whole line)
       the player answers: taps one of two or three Korean answers, or types one (Hangul, or Korean spelled in
       English letters, matched loosely as Ask Shelly does it: koLoose and koRomSaid in reef.js)
       a good answer moves the talk on, and different answers can lead to different lines; a gentle mistake
       gets a hint and another try
       a debrief at the end: what went well, up to two things to fix, and the phrases she needed, which go in
       My words
     It looks and behaves like Story Lagoon (lagoon.js) and reuses its word-knowledge helpers (lagoonKnows,
     lagoonMiss, lagoonDeckWords), so "best fit" means the same in both: about 90–95% of the words known.
     The learner model hears about it all: 'hear' for each townsperson line (hard if she needed the English),
     'use' for each answer (good when right the first time, again when she first slipped), 'read' for a looked-up
     word. Screens: S.view 'town' (the list) and 'townTalk' (one conversation), state in S.town. Which talks she
     has finished is kept per profile in localStorage (cc-town-done-<profile id>); losing it only loses the ticks. */
  function townFolk(id){ return TOWN_FOLK.find(function(f){ return f.id === id; }) || null; }
  function townActiveNodes(f, T){
    if(T && T.tier === 3 && window.TOWN_TIER3 && f && window.TOWN_TIER3[f.id]) return window.TOWN_TIER3[f.id];
    if(T && T.tier === 2 && f && f.tier2) return f.tier2;
    return { start: f.start, nodes: f.nodes };
  }
  function townWarmupWords(f, tier, deck){
    var act = townActiveNodes(f, { tier: tier }), nodes = (act && act.nodes) || {};
    var skip = { '네': 1, '아니요': 1, '감사합니다': 1, '안녕하세요': 1, '여기요': 1 };
    var seen = {}, out = [];
    function tryAdd(gloss){
      townWords(gloss).forEach(function(w){
        if(out.length >= 5) return;
        var clean = String(w.ko || '').replace(/[.?!~]+$/, '').trim();
        if(!clean || skip[clean] || clean.replace(/[^가-힣]/g, '').length < 2 || !w.en) return;
        var k = typeof learnerKey === 'function' ? learnerKey(clean) : clean;
        if(!k || seen[k]) return;
        seen[k] = 1;
        if(typeof lagoonKnows === 'function' && lagoonKnows({ ko: clean, base: w.base }, deck)) return;
        out.push({ ko: clean, en: w.en, base: w.base || '' });
      });
    }
    Object.keys(nodes).forEach(function(nid){
      var nd = nodes[nid];
      if(nd && nd.t && nd.t[2]) tryAdd(nd.t[2]);
      (nd && nd.c || []).forEach(function(c){ if(c.g === 'best' && c.w) tryAdd(c.w); });
    });
    return out;
  }
  function townBuildChunks(n){
    if(!n || !n.c) return [];
    var best = townBest(n) || n.c[0];
    if(!best || !best.ko) return [];
    var tokens = best.ko.replace(/[.?!~]+$/, '').trim().split(/\s+/).filter(Boolean);
    var inBest = {}; tokens.forEach(function(t){ inBest[t] = 1; });
    var decoys = [];
    n.c.forEach(function(c){
      if(c === best || !c.ko) return;
      c.ko.replace(/[.?!~]+$/, '').trim().split(/\s+/).forEach(function(tok){
        if(tok && !inBest[tok] && decoys.indexOf(tok) === -1 && decoys.length < 2) decoys.push(tok);
      });
    });
    var all = tokens.concat(decoys).map(function(txt, idx){ return { id: idx, text: txt }; });
    for(var i = all.length - 1; i > 0; i--){
      var j = (i * 7 + tokens.length * 3) % (i + 1);
      var tmp = all[i]; all[i] = all[j]; all[j] = tmp;
    }
    return all;
  }
  function townDiagnoseTypedSlip(text){
    var raw = String(text || '').trim();
    if(!raw || !/[가-힣]/.test(raw)) return '';
    if(/(하나|둘|셋|넷)\s*(명|잔|개|병|권|번)/.test(raw)){
      return 'Before counters like 명/잔/개/번, 하나/둘/셋/넷 shorten to 한/두/세/네.';
    }
    var skipP = {
      '은': /^(작은|좋은|같은|많은|다른|큰|높은|낮은|넓은|좁은|짧은|깊은|밝은|어두운|추운|더운|매운|쉬운|어려운|가까운|새로운|즐거운|반가운|고마운|아름다운|귀여운|차가운|뜨거운)$/,
      '이': /^(고양이|어린이|아이|종이|오이|나이|사이|차이|파이|호랑이|거북이|개구리|이야기)$/,
      '가': /^(누가|휴가|추가|불가|물가|평가|허가|작가|국가|가격|가족)$/,
      '을': /^(가을|마을|거울|서울|겨울)$/
    };
    var words = raw.match(/[가-힣]{2,}/g) || [];
    for(var wi = 0; wi < words.length; wi++){
      var w = words[wi], p = w.charAt(w.length - 1);
      if('은는이가을를'.indexOf(p) === -1) continue;
      if(skipP[p] && skipP[p].test(w)) continue;
      var prev = w.charCodeAt(w.length - 2);
      if(prev < 0xAC00 || prev > 0xD7A3) continue;
      var hasBatchim = ((prev - 0xAC00) % 28) !== 0;
      var stem = w.slice(0, -1);
      if(p === '은' && !hasBatchim) return 'After a vowel, use 는 instead of 은 (try ' + stem + '는).';
      if(p === '는' && hasBatchim) return 'After a final consonant (batchim), use 은 instead of 는 (try ' + stem + '은).';
      if(p === '이' && !hasBatchim) return 'After a vowel, use 가 instead of 이 (try ' + stem + '가).';
      if(p === '가' && hasBatchim) return 'After a final consonant (batchim), use 이 instead of 가 (try ' + stem + '이).';
      if(p === '을' && !hasBatchim) return 'After a vowel, use 를 instead of 을 (try ' + stem + '를).';
      if(p === '를' && hasBatchim) return 'After a final consonant (batchim), use 을 instead of 를 (try ' + stem + '을).';
    }
    if(/(?:^|\s)있어요[.?!~\s]*$/.test(raw) && !/(어디|누가|뭐|얼마|시간|약|열|이름)/.test(raw)){
      return '있어요 means "there is". To ask for something, use 주세요 (please give me).';
    }
    return '';
  }
  // "여권=passport;좀=please" -> [{ ko, en, base }]
  function townWords(gloss){
    return String(gloss || '').split(';').map(function(p){ var b = p.split('='); return { ko: b[0], en: b[1] || '', base: b[2] || '' }; });
  }
  function townDoneKey(){ return 'cc-town-done-' + (S.profile && S.profile.id || 'guest'); }
  function townDone(){ try { var d = safeJsonParse(localStorage.getItem(townDoneKey()), null); return d && typeof d === 'object' && !Array.isArray(d) ? d : {}; } catch(e){ return {}; } }
  function townMarkDone(id, good){
    var d = townDone(); d[id] = { at: Date.now(), good: good };
    try { localStorage.setItem(townDoneKey(), JSON.stringify(d)); } catch(e){}
  }
  // The words she needs for a talk: everything the townsperson says, and the best answers (the mistakes are left out)
  function townCoverage(f, deck){
    var seen = {}, known = 0, total = 0;
    function add(gloss){ townWords(gloss).forEach(function(w){
      var k = learnerKey(w.ko); if(!k || seen[k]) return; seen[k] = 1; total++;
      if(lagoonKnows(w, deck)) known++;
    }); }
    Object.keys(f.nodes).forEach(function(id){
      var n = f.nodes[id]; add(n.t[2]);
      (n.c || []).forEach(function(c){ if(c.g === 'best') add(c.w); });
    });
    return { known: known, total: total, share: total ? known / total : 0 };
  }
  function townRanked(deck){
    var done = townDone();
    return TOWN_FOLK.map(function(f, i){
      var c = townCoverage(f, deck);
      return { f: f, i: i, c: c, done: !!done[f.id], miss: lagoonMiss(c.share) };
    }).sort(function(a, b){ return (a.done - b.done) || (a.miss - b.miss) || (a.i - b.i); });   // talks already had go last
  }

  function openTown(){
    regionBoardOpen('town');
    try { Speech.stop(); } catch(e){}
    S.currentDeckId = null;
    S.town = { deck: S.town && S.town.deck || null, slow: !!(S.town && S.town.slow) };
    S.view = 'town';
    render(); window.scrollTo(0, 0);
    var decks = (S.decks || []).filter(function(d){ return !d.archived; });
    Promise.all(decks.map(function(d){ return S.store.getCardsOnce(d.id).catch(function(){ return []; }); })).then(function(lists){
      if(!S.town) return;
      S.town.deck = lagoonDeckWords([].concat.apply([], lists));
      if(S.view === 'town') render();
    }).catch(function(){});
  }
  function renderTown(){
    if((true) && regionBoardRender('town')) return;
    var T = S.town || (S.town = {}), list = townRanked(T.deck);
    var best = list.find(function(x){ return !x.done; });
    var rows = list.map(function(x){
      var pct = Math.round(x.c.share * 100), fit = !x.miss && !x.done;
      return '<li><button type="button" class="lg-story tw-folk' + (x.done ? ' done' : '') + (x === best ? ' best' : '') + '" data-tw-open="' + x.f.id + '">' +
        '<span class="lg-ic" aria-hidden="true">' + ccIcon(x.f.icon) + '</span>' +
        '<span class="lg-st"><b>' + esc(x.f.en) + '</b><span lang="ko">' + esc(x.f.ko) + '</span><small>' + esc(x.f.place) + '</small>' +
          '<span class="lg-meter" role="img" aria-label="You know ' + x.c.known + ' of the ' + x.c.total + ' words you need"><i style="width:' + pct + '%"></i></span>' +
          '<small>' + (T.deck ? 'Words you know: ' + pct + '%' : 'Counting your words…') + '</small></span>' +
        '<span class="lg-tag">' + (x.done ? ccIcon('check') + ' Talked' : x === best ? 'Try this' : fit ? 'Good fit' : '') + '</span>' +
      '</button></li>';
    }).join('');
    app.innerHTML = '<div class="nav-row"><button class="back-btn" data-act="tw-home">⟵ Reef</button><span class="nav-title">' + ccIcon('talk') + ' Harbor Town</span></div>' +
      '<div class="lg-page">' +
        '<div class="lg-intro"><h2>Talk with the townsfolk</h2><p>Jump straight into a conversation whenever you like. Your next suggested conversation is at the top.</p>' +
        (window.SpeechLevels ? '<p style="margin-top:8px"><button type="button" class="lg-mini" data-tw-banter>🎧 Overheard Banter</button></p>' : '') + '</div>' +
        '<ul class="lg-list">' + rows + '</ul>' +
      '</div>';
    app.querySelector('[data-act="tw-home"]').addEventListener('click', function(){ goHome(); });
    var bBtn = app.querySelector('[data-tw-banter]');
    if(bBtn) bBtn.addEventListener('click', function(){ if(window.SpeechLevels && SpeechLevels.openBanter) SpeechLevels.openBanter(); });
    app.querySelectorAll('[data-tw-open]').forEach(function(b){ b.addEventListener('click', function(){ townOpenTalk(b.dataset.twOpen); }); });
  }

  function townOpenTalk(id, tierOverride){
    var f = townFolk(id); if(!f) return;
    try { Speech.stop(); } catch(e){}
    var T = S.town || (S.town = {});
    var done = townDone();
    var tier = tierOverride || (done[id] && f.tier2 ? 2 : 1);
    var act = townActiveNodes(f, { tier: tier });
    var wu = townWarmupWords(f, tier, T.deck);
    var lf = false; try { lf = !!safeJsonParse(localStorage.getItem('cc-listen-first'), false); } catch(e){}
    T.id = id; T.tier = tier; T.node = act.start; T.log = []; T.tried = {}; T.turns = {}; T.showEn = {}; T.word = null; T.typed = ''; T.typeMsg = '';
    T.warmup = wu; T.warmupDone = !wu.length; T.warmupChecked = {};
    T.inputMode = tier >= 2 ? 'build' : 'choices';
    T.chunks = {}; T.pickedChunks = {};
    T.listenFirst = lf; T.revealed = {};
    T.choiceEn = false; T.phase = 'talk'; T.speaking = false; T.waiting = false; T.debrief = null; T.pat = {};
    S.view = 'townTalk';
    try { Sound.bloop(560); } catch(e){}
    townSay(f, act.start, true);
    window.scrollTo(0, 0);
  }
  // The townsperson's next line: a moment of "typing" dots, then the line appears and plays
  function townSay(f, id, first){
    var T = S.town, n = townActiveNodes(f, T).nodes[id];
    T.node = id; T.waiting = !first;
    var token = T.token = (T.token || 0) + 1;
    function show(){
      if(token !== T.token || S.view !== 'townTalk') return;
      T.waiting = false;
      T.log.push({ who: 'them', ko: n.t[0], en: n.t[1], w: n.t[2], node: id });
      renderTownTalk(); townScrollEnd();
      townPlay(T.log.length - 1);
    }
    if(first) show();
    else { renderTownTalk(); townScrollEnd(); setTimeout(show, reefCalm() ? 250 : 650); }
  }
  function townOpts(T){ return T.slow ? { rate: 0.7, variant: 'slow' } : null; }
  function townPlay(i){
    var T = S.town, e = T.log[i]; if(!e) return;
    var token = T.token = (T.token || 0) + 1;
    T.speaking = i; townPaint();
    var vMap = { cafe: 'cafe-seahorse', restaurant: 'restaurant-otter', shop: 'shop-octopus', taxi: 'taxi-squid', subway: 'subway-ray', hotel: 'hotel-whale', pharmacy: 'pharmacy-shrimp', friend: 'friend-seal' };
    if(e.who === 'them' && window.VoiceCast && typeof window.VoiceCast.speakAs === 'function' && !T.slow){
      try {
        window.VoiceCast.speakAs(vMap[T.id] || T.id, e.ko);
        setTimeout(function(){ if(token === T.token){ T.speaking = false; townPaint(); } }, 900);
        return;
      } catch(_e){}
    }
    Speech.speakThen(e.ko, function(){ if(token === T.token){ T.speaking = false; townPaint(); } }, e.who === 'them' ? townOpts(T) : null);
  }
  function townStop(){ var T = S.town; if(T){ T.token = (T.token || 0) + 1; T.speaking = false; } try { Speech.stop(); } catch(e){} }
  // Scrolls down to the newest part of the talk: as far as the page goes (the answers sit at the bottom), but never
  // so far that the townsperson's newest line slides off the top, which on an iPhone held sideways it otherwise would
  function townScrollEnd(){
    if(regionEncounterScrollEnd()) return;
    var lines = app.querySelectorAll('.tw-log .lg-line:not(.lg-me)'), last = lines[lines.length - 1];
    var bottom = document.documentElement.scrollHeight - window.innerHeight;
    var y = last ? Math.min(bottom, last.getBoundingClientRect().top + window.scrollY - 70) : bottom;
    if(y > window.scrollY) window.scrollTo({ top: y, behavior: reefCalm() ? 'auto' : 'smooth' });
  }
  // Only the playing highlight changes while a line plays, so the page doesn't jump about
  function townPaint(){
    var T = S.town;
    app.querySelectorAll('[data-tw-line]').forEach(function(el){ el.classList.toggle('playing', +el.dataset.twLine === T.speaking); });
  }

  /* ---------- Typed answers ----------
     She can type an answer in Hangul or in English letters, roughly. Each answer (and its "also" list of other
     ways to say the same) is compared without spaces or punctuation: Hangul exactly or a letter off in a long one,
     English letters loosely, both as spelled and as said (koRom / koRomSaid), the way Ask Shelly reads them.
     Returns the matching answer, or null. */
  function townPlain(s){ return String(s || '').normalize('NFC').replace(/[^가-힣a-zA-Z]/g, '').toLowerCase(); }
  function townMatch(typed, choices){
    var raw = String(typed || '').trim(); if(!raw) return null;
    var hangul = /[가-힣]/.test(raw), t = townPlain(raw), best = null;
    if(!t) return null;
    var loose = hangul ? '' : koLoose(raw), L = loose.length;
    var allow = hangul ? (t.length >= 6 ? 1 : 0) : L <= 3 ? 0 : L <= 5 ? 1 : L <= 8 ? 2 : Math.ceil(L / 4);
    choices.forEach(function(c, ci){
      [c.ko].concat(c.also || []).forEach(function(say){
        var p = townPlain(say), d;
        if(hangul) d = koEdit(t, p);
        else d = Math.min(koEdit(loose, koLoose(koRom(p))), koEdit(loose, koLoose(koRomSaid(p))));
        if(d > allow) return;
        // a closer match wins; on a tie the better answer does
        var score = d + (c.g === 'best' ? 0 : c.g === 'ok' ? .1 : .2);
        if(!best || score < best.score) best = { i: ci, score: score };
      });
    });
    if(!best && hangul) choices.forEach(function(c, ci){ if(!best && c.re && c.re.test(raw.replace(/[.,!?~\s]+$/, ''))) best = { i: ci }; });
    return best ? best.i : null;
  }

  function townBest(n){ return n.c.find(function(c){ return c.g === 'best'; }); }
  function townAnswer(f, i, typed){
    var T = S.town, id = T.node, n = townActiveNodes(f, T).nodes[id], c = n && n.c && n.c[i];
    if(!c || T.phase !== 'talk' || T.waiting || (T.tried[id] || []).indexOf(i) !== -1) return;
    townStop();
    T.word = null; T.typeMsg = ''; T.typed = '';
    T.revealed = T.revealed || {};
    T.log.forEach(function(e, li){ if(e.who === 'them') T.revealed[li] = true; });
    var turn = T.turns[id] || (T.turns[id] = { slipped: false, hints: [] });
    T.log.push({ who: 'me', ko: c.ko, en: c.en, w: c.w, g: c.g, typed: typed || '' });
    var mine = T.log.length - 1;
    if(c.g === 'oops'){
      (T.tried[id] = T.tried[id] || []).push(i);
      turn.slipped = true; turn.hints.push(c.hint);
      T.log.push({ who: 'hint', text: c.hint });
      if(!townPatCheck(T, c.ko, { self: true }).length && typed) townPatCheck(T, typed, { typed: true });
      try { if(window.JamboreeRooms && typeof window.JamboreeRooms.react === 'function' && typeof R3 !== 'undefined' && R3.view) window.JamboreeRooms.react(R3.view, 'curious'); } catch(e){}
      try { Sound.wrong(); } catch(e){}
      renderTownTalk(); townScrollEnd();
      return;
    }
    turn.said = c.ko; turn.en = c.en; turn.g = c.g; turn.typed = !!typed;
    // a typed answer close enough to count can still hold a slip the rules know (물를 for 물을): say so, gently
    if(typed) townPatCheck(T, typed, { typed: true }).slice(0, 1).forEach(function(x){ T.log.push({ who: 'hint', text: 'You typed ' + x.word + '. ' + x.why }); });
    if(c.g === 'ok'){ var b = townBest(n); turn.better = b; if(b) T.log.push({ who: 'note', ko: b.ko, en: b.en }); }
    // 'use': right the first time is good (typed from memory, easy); after a slip, the phrase she needed is missed
    try { Learner.record(c.ko, 'use', turn.slipped ? 'again' : typed && c.g === 'best' ? 'easy' : 'good'); } catch(e){}
    try { if(window.JamboreeRooms && typeof window.JamboreeRooms.react === 'function' && typeof R3 !== 'undefined' && R3.view) window.JamboreeRooms.react(R3.view, 'happy'); } catch(e){}
    try { if(!turn.slipped) Sound.correct(); } catch(e){}
    // she hears her answer said well, then the townsperson replies; the answers are put away meanwhile
    var token = T.token = (T.token || 0) + 1;
    T.waiting = 'me'; T.speaking = mine;
    renderTownTalk(); townScrollEnd();
    Speech.speakThen(c.ko, function(){ if(token === T.token && S.view === 'townTalk'){ T.speaking = false; townSay(f, c.to); } });
  }
  function townTyped(f, overrideText){
    var T = S.town, n = townActiveNodes(f, T).nodes[T.node], inp = app.querySelector('#twType');
    var text = typeof overrideText === 'string' ? overrideText : (inp ? inp.value : '');
    if(!text.trim() || !n || !n.c) return;
    var tried = T.tried[T.node] || [];
    // a mistake she has already made is out of the running, so typing it again isn't matched to it
    var i = townMatch(text, n.c.map(function(c, ci){ return tried.indexOf(ci) === -1 ? c : { ko: '', g: 'oops' }; }));
    if(i == null){
      T.typed = text;
      var slip = townPatCheck(T, text, { typed: true })[0];
      var regDiag = '';
      if(!slip && window.SpeechLevels && typeof window.SpeechLevels.diagnoseRegister === 'function'){
        var regMap = { cafe: 'cafe-seahorse', restaurant: 'restaurant-otter', shop: 'shop-octopus', taxi: 'taxi-squid', subway: 'subway-ray', hotel: 'hotel-whale', pharmacy: 'pharmacy-shrimp', friend: 'friend-seal' };
        var regInfo = window.SpeechLevels.canUseBanmal ? window.SpeechLevels.canUseBanmal(regMap[f.id] || f.id) : null;
        var rd = window.SpeechLevels.diagnoseRegister(text, (regInfo && regInfo.allowed) ? 'casual' : 'polite');
        if(rd && rd.slip && rd.messageEn) regDiag = rd.messageEn + (rd.suggestion ? ' ' + rd.suggestion : '');
      }
      var diag = !slip ? (regDiag || townDiagnoseTypedSlip(text)) : '';
      T.typeMsg = 'I did not quite catch that. ' + (slip ? 'Check ' + slip.word + ': ' + slip.why + ' ' : diag ? (diag + ' ') : '') + 'Try again, or tap one of the answers.';
      renderTownTalk();
      var again = app.querySelector('#twType'); if(again){ again.focus(); }
      return;
    }
    townAnswer(f, i, text.trim());
  }

  function townFinish(f){
    var T = S.town;
    townStop();
    var turns = Object.keys(T.turns).map(function(k){ return T.turns[k]; }).filter(function(t){ return t.said; });
    var well = turns.filter(function(t){ return !t.slipped && t.g === 'best'; });
    var fixes = [];
    turns.forEach(function(t){ t.hints.forEach(function(h){ if(fixes.length < 2) fixes.push({ hint: h }); }); });
    turns.forEach(function(t){ if(fixes.length < 2 && t.better) fixes.push({ said: t.said, better: t.better }); });
    // the phrases she needed: the answer she reached after a slip, and the better one where hers only worked
    var need = [], seen = {};
    turns.forEach(function(t){
      var p = t.slipped ? { ko: t.said, en: t.en } : t.better ? { ko: t.better.ko, en: t.better.en } : null;
      if(p && !seen[p.ko]){ seen[p.ko] = 1; need.push(p); }
    });
    need.forEach(function(p){ try { myWordsAdd(p.ko.replace(/[.?!]+$/, ''), p.en, 'town'); } catch(e){} });
    // 'hear' for every line of hers she heard: good, or hard if she needed the English
    T.log.forEach(function(e, i){ if(e.who === 'them') try { Learner.record(e.ko, 'hear', T.showEn[i] ? 'hard' : 'good'); } catch(x){} });
    T.debrief = { well: well, fixes: fixes, need: need, turns: turns.length, pat: Object.keys(T.pat || {}) };
    T.phase = 'done';
    townMarkDone(f.id, well.length);
    regionBoardActivityCompleted('town', f.id);
    deckTick('talk', f.id);   // a leg of Captain's Deck's voyage, if today's has this talk
    try { reefWinSound(true); } catch(e){}
    try { if(!reefCalm()) Ocean.bubbles(10); } catch(e){}
    renderTownTalk(); window.scrollTo(0, 0);
  }

  function renderTownTalk(){
    var T = S.town || {}, f = townFolk(T.id);
    if(!f){ S.view = 'town'; return renderTown(); }
    var head = '<div class="nav-row"><button class="back-btn" data-act="tw-back">⟵ Town</button><span class="nav-title">' + ccIcon(f.icon) + ' ' + esc(f.en) + '</span></div>';
    var title = '<section class="tw-character" data-person-region="town" data-person-id="' + esc(f.id) + '" aria-label="' + esc(f.en + ', ' + f.place) + '">' +
      '<div class="tw-character-art">' + regionPersonPortrait('town', f.id) + '</div>' +
      '<div class="tw-character-title"><span>' + esc(f.place) + '</span><h2 lang="ko">' + esc(f.ko) + '</h2><p>' + esc(f.en) + '</p></div></section>';
    app.innerHTML = head + '<div class="lg-page tw-page">' + title + (T.phase === 'done' ? townDebriefHTML(f, T) : townChatHTML(f, T)) + '</div>';
    regionEncounterAttach(app);
    townWire(f, T);
  }
  function townWordsHTML(e, li){
    return '<span class="lg-ko" lang="ko">' + e.ko.split(/\s+/).map(function(tok, wi){
      return '<button type="button" class="lg-w' + (S.town.word && S.town.word[0] === li && S.town.word[1] === wi ? ' on' : '') + '" data-tw-w="' + li + ':' + wi + '">' + esc(tok) + '</button>'; }).join(' ') + '</span>';
  }
  function townChatHTML(f, T){
    var n = townActiveNodes(f, T).nodes[T.node];
    var regMap2 = { cafe: 'cafe-seahorse', restaurant: 'restaurant-otter', shop: 'shop-octopus', taxi: 'taxi-squid', subway: 'subway-ray', hotel: 'hotel-whale', pharmacy: 'pharmacy-shrimp', friend: 'friend-seal' };
    var wsNow = window.WorldState && typeof window.WorldState.get === 'function' ? window.WorldState.get() : null;
    var banmalInfo = (window.SpeechLevels && typeof window.SpeechLevels.canUseBanmal === 'function') ? window.SpeechLevels.canUseBanmal(regMap2[f.id] || f.id, wsNow) : null;
    var banmalOk = !!(banmalInfo && banmalInfo.allowed);
    var hasT3 = !!(window.TOWN_TIER3 && window.TOWN_TIER3[f.id]);
    var tierBar = '<div class="tw-tier-bar" role="group" aria-label="Conversation controls">' +
      ((f.tier2 || hasT3) ? ('<button type="button" class="lg-mini' + (T.tier === 1 ? ' on' : '') + '" data-tw-tier="1" aria-pressed="' + (T.tier === 1) + '">Visit 1</button>' +
        (f.tier2 ? '<button type="button" class="lg-mini' + (T.tier === 2 ? ' on' : '') + '" data-tw-tier="2" aria-pressed="' + (T.tier === 2) + '">Visit 2 · Regular</button>' : '') +
        (hasT3 ? '<button type="button" class="lg-mini' + (T.tier === 3 ? ' on' : '') + '" data-tw-tier="3" aria-pressed="' + (T.tier === 3) + '">Visit 3 · Twist</button>' : '')) : '') +
      '<button type="button" class="lg-mini' + (T.listenFirst ? ' on' : '') + '" data-tw-listen aria-pressed="' + !!T.listenFirst + '">👂 Listen first</button>' +
      (banmalOk ? '<span class="lg-mini on" title="4+ hearts peer casual speech unlocked">말 놓을까요? (4♥)</span>' : '') +
      (T.warmup && T.warmup.length && T.warmupDone ? '<button type="button" class="lg-mini" data-tw-wu-open>✨ Warm-up</button>' : '') +
    '</div>';
    var warmupHTML = '';
    if(T.warmup && T.warmup.length && !T.warmupDone){
      warmupHTML = '<section class="tw-warmup" aria-label="Quick word warm-up">' +
        '<div class="tw-wu-head"><b>✨ Quick word warm-up · Tap to hear</b><button type="button" class="lg-mini" data-tw-wu-skip>Start →</button></div>' +
        '<div class="tw-wu-grid">' + T.warmup.map(function(w, wi){
          var ok = !!(T.warmupChecked && T.warmupChecked[wi]);
          return '<div class="tw-wu-card' + (ok ? ' done' : '') + '">' +
            '<button type="button" class="tw-wu-say" data-tw-wu-say="' + wi + '"><b lang="ko">' + esc(w.ko) + '</b><small>' + esc(w.en) + '</small></button>' +
            '<button type="button" class="lg-mini tw-wu-ok" data-tw-wu-ok="' + wi + '" aria-label="Got ' + esc(w.ko) + '" aria-pressed="' + ok + '">' + (ok ? '✓' : 'Got it') + '</button></div>';
        }).join('') + '</div></section>';
    }
    var hasMic = typeof window !== 'undefined' && !!(window.SpeechRecognition || window.webkitSpeechRecognition);
    var lastThem = -1;
    T.log.forEach(function(e, i){ if(e.who === 'them') lastThem = i; });
    var log = T.log.map(function(e, i){
      if(e.who === 'hint') return '<li class="tw-hint" role="status">' + ccIcon('bulb') + '<span>' + esc(e.text) + '</span></li>';
      if(e.who === 'note') return '<li class="tw-hint tw-note" role="status">' + ccIcon('sparkle') + '<span>That works. You could also say <b lang="ko">' + esc(e.ko) + '</b> (' + esc(e.en) + ').</span></li>';
      var me = e.who === 'me';
      var masked = !!(T.listenFirst && !me && i === lastThem && !(T.revealed && T.revealed[i]));
      return '<li class="lg-line' + (me ? ' lg-me' : '') + (me && e.g === 'oops' ? ' tw-oops' : '') + (T.speaking === i ? ' playing' : '') + '" data-tw-line="' + i + '">' +
        '<span class="lg-who">' + esc(me ? 'You' : f.en) + '</span>' +
        '<div class="lg-bubble">' + (masked ? '<button type="button" class="tw-mask-btn" data-tw-reveal="' + i + '">👂 Listen first · Tap to show Hangul</button>' : townWordsHTML(e, i)) +
          (e.typed ? '<span class="tw-typed">You typed: ' + esc(e.typed) + '</span>' : '') +
          (T.showEn[i] ? '<span class="lg-en">' + esc(e.en) + '</span>' : '') +
          '<span class="lg-tools"><button type="button" class="lg-mini" data-tw-say="' + i + '" aria-label="Hear this line">' + ccIcon('sound') + '</button>' +
            '<button type="button" class="lg-mini" data-tw-en="' + i + '" aria-pressed="' + !!T.showEn[i] + '">' + (T.showEn[i] ? 'Hide English' : 'English') + '</button></span>' +
        '</div></li>';
    }).join('');
    if(T.waiting === true) log += '<li class="lg-line tw-dots" aria-label="' + esc(f.en) + ' is answering"><div class="lg-bubble"><i></i><i></i><i></i></div></li>';
    var wordBox = '';
    if(T.word){
      var e = T.log[T.word[0]], w = e && townWords(e.w)[T.word[1]];
      if(w) wordBox = '<div class="lg-word" role="status"><button type="button" class="lg-mini lg-wsay" data-tw-wsay aria-label="Hear ' + esc(w.ko) + '">' + ccIcon('sound') + '</button>' +
        '<div><b lang="ko">' + esc(w.ko) + '</b><span>' + esc(w.en) + '</span>' + (w.base && w.base !== w.ko ? '<small>From <span lang="ko">' + esc(w.base) + '</span></small>' : '') +
        (T.wordAdded ? '<small class="lg-added">' + ccIcon('sparkle') + ' Added to My words</small>' : '') + '</div>' +
        '<button type="button" class="lg-mini lg-wclose" data-tw-wclose aria-label="Close">' + ccIcon('close') + '</button></div>';
    }
    var turn = '';
    if(!T.waiting && n && n.end){
      turn = '<div class="tw-turn"><div class="lg-bar"><button type="button" class="btn btn-primary" data-tw-finish>' + ccIcon('check') + ' Finish</button></div></div>';
    } else if(!T.waiting && n && n.c){
      var tried = T.tried[T.node] || [];
      var mode = T.inputMode === 'build' ? 'build' : 'choices';
      var bodyHTML = '';
      if(mode === 'build'){
        var chunks = (T.chunks && T.chunks[T.node]) || ((T.chunks = T.chunks || {})[T.node] = townBuildChunks(n));
        var picked = (T.pickedChunks && T.pickedChunks[T.node]) || ((T.pickedChunks = T.pickedChunks || {})[T.node] = []);
        var trayHTML = picked.length
          ? picked.map(function(ci, pi){ var ch = chunks[ci]; return ch ? '<button type="button" class="tw-chip on" data-tw-unpick="' + pi + '" lang="ko">' + esc(ch.text) + '</button>' : ''; }).join('')
          : '<span class="tw-tray-hint">Tap Korean chunks below to build your reply</span>';
        var bankHTML = chunks.map(function(ch, ci){
          var used = picked.indexOf(ci) !== -1;
          return '<button type="button" class="tw-chip' + (used ? ' used' : '') + '" data-tw-chunk="' + ci + '"' + (used ? ' disabled' : '') + ' lang="ko">' + esc(ch.text) + '</button>';
        }).join('');
        bodyHTML = '<div class="tw-builder">' +
          '<div class="tw-tray" aria-live="polite">' + trayHTML + '</div>' +
          '<div class="tw-bank">' + bankHTML + '</div>' +
          '<div class="tw-build-bar"><button type="button" class="btn btn-ghost" data-tw-chunk-clear' + (!picked.length ? ' disabled' : '') + '>Clear</button>' +
            '<button type="button" class="btn btn-primary" data-tw-chunk-send' + (!picked.length ? ' disabled' : '') + '>Send reply</button></div></div>';
      } else {
        var opts = n.c.map(function(c, i){
          var off = tried.indexOf(i) !== -1;
          return '<li><button type="button" class="lg-opt tw-opt' + (off ? ' wrong' : '') + '" data-tw-opt="' + i + '"' + (off ? ' disabled aria-disabled="true"' : '') + '><span lang="ko">' + esc(c.ko) + '</span>' +
            (T.choiceEn || off ? '<small>' + esc(c.en) + '</small>' : '') + '</button></li>'; }).join('');
        bodyHTML = '<ul class="lg-opts">' + opts + '</ul>';
      }
      turn = '<div class="tw-turn" role="group" aria-label="Your answer">' +
        '<div class="tw-turn-head"><b>Your turn</b>' +
          '<div class="tw-mode-pills"><button type="button" class="lg-mini' + (mode === 'choices' ? ' on' : '') + '" data-tw-mode="choices" aria-pressed="' + (mode === 'choices') + '">Choices</button>' +
          '<button type="button" class="lg-mini' + (mode === 'build' ? ' on' : '') + '" data-tw-mode="build" aria-pressed="' + (mode === 'build') + '">Build</button>' +
          (mode === 'choices' ? '<button type="button" class="lg-mini" data-tw-cen aria-pressed="' + !!T.choiceEn + '">' + (T.choiceEn ? 'Hide English' : 'English') + '</button>' : '') +
        '</div></div>' + bodyHTML +
        '<form class="tw-type" data-tw-form autocomplete="off"><label for="twType">Or type your answer, in Korean or in English letters (like <i>gamsahamnida</i>)</label>' +
          '<span class="tw-type-row"><input id="twType" type="text" lang="ko" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="send" placeholder="Type your answer" value="' + esc(T.typed || '') + '">' +
          (hasMic ? '<button type="button" class="btn btn-ghost" data-tw-mic aria-label="Speak Korean answer" title="Speak Korean">🎙️</button>' : '') +
          '<button type="submit" class="btn btn-primary">Send</button></span>' +
          (T.typeMsg ? '<span class="tw-type-msg" role="status">' + esc(T.typeMsg) + '</span>' : '') + '</form></div>';
    }
    var bar = '<div class="lg-bar tw-bar"><button type="button" class="btn btn-ghost lg-slow" data-tw-slow aria-pressed="' + !!T.slow + '">' + ccIcon('turtle') + (T.slow ? ' Slower: on' : ' Slower') + '</button></div>';
    return tierBar + warmupHTML + '<p class="lg-hint">' + ccIcon('talk') + ' Listen, then answer. Tap any word to see what it means.</p>' +
      '<ol class="lg-lines tw-log">' + log + '</ol>' + turn + wordBox + bar;
  }
  function townDebriefHTML(f, T){
    var D = T.debrief || { well: [], fixes: [], need: [] }, perfect = !D.fixes.length;
    var nextUp = townRanked(T.deck).find(function(x){ return !x.done && x.f.id !== f.id; });
    // In a world encounter, return to the town to meet the next resident in person.
    if(regionEncounterActive(R3.view)) nextUp = null;
    var well = D.well.slice(0, 3).map(function(t){ return '<li><b lang="ko">' + esc(t.said) + '</b><small>' + esc(t.en) + (t.typed ? ' · typed from memory' : '') + '</small></li>'; }).join('');
    var fixes = D.fixes.map(function(x){
      return '<li>' + (x.hint ? esc(x.hint) : 'You said <b lang="ko">' + esc(x.said) + '</b>, which works. Also natural: <b lang="ko">' + esc(x.better.ko) + '</b> (' + esc(x.better.en) + ').') + '</li>'; }).join('');
    var need = D.need.map(function(p){ return '<li><button type="button" class="lg-mini tw-needsay" data-tw-sayko="' + esc(p.ko) + '" aria-label="Hear ' + esc(p.ko) + '">' + ccIcon('sound') + '</button><span><b lang="ko">' + esc(p.ko) + '</b><small>' + esc(p.en) + '</small></span></li>'; }).join('');
    return '<div class="summary-card reef-sum-card lg-done tw-done">' +
        '<span class="lg-done-ic" aria-hidden="true">' + ccIcon(perfect ? 'trophy' : 'star') + '</span>' +
        '<h2>' + (perfect ? 'A perfect conversation!' : 'Conversation finished!') + '</h2>' +
        '<p>' + esc(perfect ? reefPraiseLine() : 'Good talking. The phrases you needed will come back in your practice.') + '</p>' +
      '</div>' +
      '<section class="tw-sec"><h3>' + ccIcon('check') + ' What went well</h3>' +
        (well ? '<ul class="tw-phr">' + well + '</ul>' : '<p>You kept the conversation going to the end. That is the hardest part.</p>') + '</section>' +
      '<section class="tw-sec"><h3>' + ccIcon('bulb') + ' ' + (perfect ? 'Nothing to fix' : 'To work on') + '</h3>' +
        (fixes ? '<ul class="tw-fix">' + fixes + '</ul>' : '<p>Every answer was right the first time.</p>') + townPatHTML(D) + '</section>' +
      (need ? '<section class="tw-sec"><h3>' + ccIcon('sparkle') + ' Phrases you needed</h3><p>These are now in My words, to practice.</p><ul class="tw-phr tw-need">' + need + '</ul></section>' : '') +
      '<div class="reef-sum-actions tw-actions">' +
        (nextUp ? '<button type="button" class="btn btn-primary" data-tw-open="' + nextUp.f.id + '">Next: ' + esc(nextUp.f.en) + '</button>' : '') +
        '<button type="button" class="btn btn-ghost" data-tw-again>' + ccIcon('replay') + ' Talk again</button>' +
        '<button type="button" class="btn btn-ghost" data-act="tw-back">' + ccIcon('talk') + ' All townsfolk</button>' +
      '</div>';
  }

  /* Pattern Reef's mistake rules (patterns-data.js) on what she said: a slip they recognize is counted there, and
     the debrief offers to repair that pattern. Returns what they found. */
  function townPatCheck(T, text, ctx){
    var found = [];
    try { found = patNote(text, ctx, 'Harbor Town'); } catch(e){}
    found.forEach(function(x){ T.pat = T.pat || {}; T.pat[x.pat] = x; });
    return found;
  }
  function townPatHTML(D){
    var pats = (D.pat || []).map(patById).filter(Boolean).slice(0, 2);
    if(!pats.length) return '';
    return '<div class="tw-pat">' + pats.map(function(p){
      return '<button type="button" class="btn btn-ghost" data-tw-pat="' + p.id + '">' + ccIcon('sentence') + '<span>Repair this in Pattern Pier<small>' + esc(p.en) + ' <span lang="ko">' + esc(p.ko) + '</span></small></span></button>';
    }).join('') + '</div>';
  }
  function townTapWord(f, T, li, wi){
    var e = T.log[li], w = e && townWords(e.w)[wi]; if(!w) return;
    townStop();
    var known = lagoonKnows(w, T.deck);
    T.word = [li, wi]; T.wordAdded = false;
    T.looked = T.looked || {};
    // looking a word up says she wasn't sure: a word she didn't know is missed, one she did is "hard" (once per talk)
    var k = learnerKey(w.ko);
    if(k && !T.looked[k]){ T.looked[k] = 1; try { Learner.record(w.ko, 'read', known ? 'hard' : 'again'); } catch(x){} }
    if(!known) myWordsAdd(w.ko, w.en, 'asked').then(function(ok){ if(ok && T.word && T.word[0] === li && T.word[1] === wi && S.view === 'townTalk'){ T.wordAdded = true; renderTownTalk(); } }).catch(function(){});
    try { Speech.speak(w.ko); } catch(x){}
    var y = window.scrollY;
    renderTownTalk(); window.scrollTo(0, y);
    // the meaning card sits at the bottom of the screen: a word low down scrolls up so the card doesn't cover it
    var on = app.querySelector('.lg-w.on'), card = app.querySelector('.lg-word');
    if(on && card){ var gap = on.getBoundingClientRect().bottom - card.getBoundingClientRect().top + 16; if(gap > 0){
      var dialogue = app.querySelector('.rpg-dialogue');
      if(dialogue) dialogue.scrollBy({top:gap,behavior:reefCalm() ? 'auto' : 'smooth'});
      else window.scrollBy({ top: gap, behavior: reefCalm() ? 'auto' : 'smooth' });
    } }
  }
  function townWire(f, T){
    function on(sel, fn){ app.querySelectorAll(sel).forEach(function(b){ b.addEventListener('click', function(e){ fn(b, e); }); }); }
    on('[data-act="tw-back"]', function(){ townStop(); S.view = 'town'; render(); window.scrollTo(0, 0); });
    on('[data-tw-opt]', function(b){ townAnswer(f, +b.dataset.twOpt); });
    on('[data-tw-say]', function(b){ townPlay(+b.dataset.twSay); });
    on('[data-tw-en]', function(b){ var i = +b.dataset.twEn; T.showEn[i] = !T.showEn[i]; var y = window.scrollY; renderTownTalk(); window.scrollTo(0, y); });
    on('[data-tw-cen]', function(){ T.choiceEn = !T.choiceEn; var y = window.scrollY; renderTownTalk(); window.scrollTo(0, y); });
    on('[data-tw-slow]', function(b){ T.slow = !T.slow; b.setAttribute('aria-pressed', String(T.slow)); b.innerHTML = ccIcon('turtle') + (T.slow ? ' Slower: on' : ' Slower'); });
    on('[data-tw-w]', function(b){ var p = b.dataset.twW.split(':'); townTapWord(f, T, +p[0], +p[1]); });
    on('[data-tw-wsay]', function(){ var e = T.word && T.log[T.word[0]], w = e && townWords(e.w)[T.word[1]]; if(w) try { Speech.speak(w.ko); } catch(x){} });
    on('[data-tw-wclose]', function(){ T.word = null; var y = window.scrollY; renderTownTalk(); window.scrollTo(0, y); });
    on('[data-tw-finish]', function(){ townFinish(f); });
    on('[data-tw-open]', function(b){ townOpenTalk(b.dataset.twOpen); });
    on('[data-tw-tier]', function(b){ var want = +b.dataset.twTier; if(want !== T.tier) townOpenTalk(f.id, want); });
    on('[data-tw-listen]', function(){
      T.listenFirst = !T.listenFirst;
      try { localStorage.setItem('cc-listen-first', JSON.stringify(T.listenFirst)); } catch(e){}
      renderTownTalk();
    });
    on('[data-tw-reveal]', function(b){ T.revealed = T.revealed || {}; T.revealed[+b.dataset.twReveal] = true; renderTownTalk(); });
    on('[data-tw-wu-open]', function(){ T.warmupDone = false; renderTownTalk(); });
    on('[data-tw-wu-skip]', function(){ T.warmupDone = true; renderTownTalk(); });
    on('[data-tw-wu-say]', function(b){ var w = T.warmup && T.warmup[+b.dataset.twWuSay]; if(w) try { Speech.speak(w.ko); } catch(x){} });
    on('[data-tw-wu-ok]', function(b){
      var idx = +b.dataset.twWuOk, w = T.warmup && T.warmup[idx]; if(!w) return;
      T.warmupChecked = T.warmupChecked || {}; T.warmupChecked[idx] = true;
      try { Learner.record(w.ko, 'read', 'good', { mode: 'warmup' }); Learner.record(w.ko, 'hear', 'good', { mode: 'warmup' }); } catch(e){}
      if(T.warmup.every(function(_x, i){ return T.warmupChecked[i]; })) T.warmupDone = true;
      renderTownTalk();
    });
    on('[data-tw-mode]', function(b){ T.inputMode = b.dataset.twMode === 'build' ? 'build' : 'choices'; renderTownTalk(); });
    on('[data-tw-chunk]', function(b){
      var ci = +b.dataset.twChunk;
      T.pickedChunks = T.pickedChunks || {};
      var arr = T.pickedChunks[T.node] || (T.pickedChunks[T.node] = []);
      if(arr.indexOf(ci) === -1) arr.push(ci);
      var ch = T.chunks && T.chunks[T.node] && T.chunks[T.node][ci];
      if(ch) try { Speech.speak(ch.text); } catch(e){}
      renderTownTalk();
    });
    on('[data-tw-unpick]', function(b){
      var pi = +b.dataset.twUnpick, arr = T.pickedChunks && T.pickedChunks[T.node];
      if(arr && pi >= 0 && pi < arr.length) arr.splice(pi, 1);
      renderTownTalk();
    });
    on('[data-tw-chunk-clear]', function(){ if(T.pickedChunks) T.pickedChunks[T.node] = []; renderTownTalk(); });
    on('[data-tw-chunk-send]', function(){
      var chunks = T.chunks && T.chunks[T.node], arr = T.pickedChunks && T.pickedChunks[T.node];
      if(!chunks || !arr || !arr.length) return;
      var txt = arr.map(function(ci){ return chunks[ci] ? chunks[ci].text : ''; }).filter(Boolean).join(' ');
      if(txt) townTyped(f, txt);
    });
    on('[data-tw-mic]', function(b){
      var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if(!SR) return;
      try {
        var rec = new SR(); rec.lang = 'ko-KR'; rec.interimResults = false; rec.maxAlternatives = 1;
        b.disabled = true; b.textContent = '…';
        rec.onresult = function(ev){
          var said = ev && ev.results && ev.results[0] && ev.results[0][0] && ev.results[0][0].transcript;
          var inpEl = app.querySelector('#twType');
          if(said && inpEl){ inpEl.value = said; T.typed = said; townTyped(f); }
        };
        rec.onerror = function(){ b.disabled = false; b.textContent = '🎙️'; };
        rec.onend = function(){ b.disabled = false; b.textContent = '🎙️'; };
        rec.start();
      } catch(e){ b.disabled = false; b.textContent = '🎙️'; }
    });
    on('[data-tw-again]', function(){ townOpenTalk(f.id); });
    on('[data-tw-sayko]', function(b){ try { Speech.speak(b.dataset.twSayko); } catch(x){} });
    on('[data-tw-pat]', function(b){ townStop(); openPatterns(b.dataset.twPat); });
    var form = app.querySelector('[data-tw-form]');
    if(form) form.addEventListener('submit', function(e){ e.preventDefault(); townTyped(f); });
    var inp = app.querySelector('#twType');
    if(inp) inp.addEventListener('input', function(){ T.typed = inp.value; });
  }
