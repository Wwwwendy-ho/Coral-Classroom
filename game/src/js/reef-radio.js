/* ==========================================================================
   M9: Multi-Voice Cast Registry (VoiceCast) + Personalized Reef Radio (ReefRadio)
   ========================================================================== */
(function(global){
  'use strict';

  function escHtml(val){
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function soundAllowed(){
    try {
      if(typeof Sound !== 'undefined' && Sound && typeof Sound.isEnabled === 'function'){
        return !!Sound.isEnabled();
      }
      if(global.Sound && typeof global.Sound.isEnabled === 'function'){
        return !!global.Sound.isEnabled();
      }
    } catch(e){
      return false;
    }
    return true;
  }

  function duckMusic(active){
    try {
      var fn = (typeof reefMusicSpeechDuck === 'function') ? reefMusicSpeechDuck : global.reefMusicSpeechDuck;
      if(typeof fn === 'function'){
        fn(!!active, !active);
        return;
      }
      var duckFn = (typeof reefMusicDuck === 'function') ? reefMusicDuck : global.reefMusicDuck;
      if(active && typeof duckFn === 'function'){
        duckFn(3.0);
      }
    } catch(e){}
  }

  function normPhrase(text){
    return String(text || '').trim().replace(/\s+/g, ' ').replace(/[.?!~]+$/, '');
  }

  /* ---- 17-Member Cast Registry ---- */
  var CAST_LIST = [
    { id: 'shelly',           name: 'Shelly',           pitch: 1.06, rate: 0.90, timbre: 'warm-alto',       clipBase: 'assets/audio/cast/shelly/' },
    { id: 'lumi',             name: 'Lumi',             pitch: 1.18, rate: 0.96, timbre: 'bright-soprano',  clipBase: 'assets/audio/cast/lumi/' },
    { id: 'cafe-seahorse',    name: 'Cafe Seahorse',    pitch: 1.04, rate: 0.88, timbre: 'gentle-tenor',    clipBase: 'assets/audio/cast/cafe-seahorse/' },
    { id: 'restaurant-otter', name: 'Restaurant Otter', pitch: 0.96, rate: 0.94, timbre: 'lively-baritone', clipBase: 'assets/audio/cast/restaurant-otter/' },
    { id: 'shop-octopus',     name: 'Shop Octopus',     pitch: 0.92, rate: 1.00, timbre: 'brisk-alto',      clipBase: 'assets/audio/cast/shop-octopus/' },
    { id: 'taxi-squid',       name: 'Taxi Squid',       pitch: 0.86, rate: 0.95, timbre: 'steady-baritone', clipBase: 'assets/audio/cast/taxi-squid/' },
    { id: 'subway-ray',       name: 'Subway Ray',       pitch: 0.90, rate: 0.86, timbre: 'calm-announcer',  clipBase: 'assets/audio/cast/subway-ray/' },
    { id: 'hotel-whale',      name: 'Hotel Whale',      pitch: 0.78, rate: 0.82, timbre: 'deep-bass',       clipBase: 'assets/audio/cast/hotel-whale/' },
    { id: 'pharmacy-shrimp',  name: 'Pharmacy Shrimp',  pitch: 1.12, rate: 0.85, timbre: 'clear-mezzo',     clipBase: 'assets/audio/cast/pharmacy-shrimp/' },
    { id: 'friend-seal',      name: 'Friend Seal',      pitch: 1.14, rate: 0.98, timbre: 'playful-tenor',   clipBase: 'assets/audio/cast/friend-seal/' },
    { id: 'bok',              name: 'Bok',              pitch: 0.88, rate: 0.92, timbre: 'rhythmic-story',  clipBase: 'assets/audio/cast/bok/' },
    { id: 'mira',             name: 'Mira',             pitch: 1.02, rate: 0.87, timbre: 'melodic-mentor',  clipBase: 'assets/audio/cast/mira/' },
    { id: 'echo',             name: 'Echo',             pitch: 0.94, rate: 0.84, timbre: 'resonant-cavern', clipBase: 'assets/audio/cast/echo/' },
    { id: 'pip',              name: 'Pip',              pitch: 1.24, rate: 1.04, timbre: 'bubbly-treble',   clipBase: 'assets/audio/cast/pip/' },
    { id: 'jisu',             name: 'Jisu',             pitch: 1.08, rate: 0.91, timbre: 'articulate-alto', clipBase: 'assets/audio/cast/jisu/' },
    { id: 'hana',             name: 'Hana',             pitch: 1.10, rate: 0.86, timbre: 'patient-soprano', clipBase: 'assets/audio/cast/hana/' },
    { id: 'captain-bay',      name: 'Captain Bay',      pitch: 0.80, rate: 0.89, timbre: 'seasoned-bass',   clipBase: 'assets/audio/cast/captain-bay/' }
  ];

  var PROFILES = {};
  var IDS = [];
  CAST_LIST.forEach(function(p){
    PROFILES[p.id] = p;
    IDS.push(p.id);
  });

  var TOWN_TO_CAST = {
    cafe: 'cafe-seahorse',
    restaurant: 'restaurant-otter',
    shop: 'shop-octopus',
    taxi: 'taxi-squid',
    subway: 'subway-ray',
    hotel: 'hotel-whale',
    pharmacy: 'pharmacy-shrimp',
    friend: 'friend-seal'
  };

  var VoiceCast = (function(){
    var manifestCache = null;
    var manifestPromise = null;
    var activeAudio = null;

    function get(residentId){
      return PROFILES[residentId] || null;
    }

    function profileFor(residentId){
      if(residentId && PROFILES[residentId]) return PROFILES[residentId];
      if(residentId && TOWN_TO_CAST[residentId] && PROFILES[TOWN_TO_CAST[residentId]]){
        return PROFILES[TOWN_TO_CAST[residentId]];
      }
      return PROFILES.shelly;
    }

    function list(){
      return CAST_LIST.slice();
    }

    function setManifest(doc){
      manifestCache = doc && typeof doc === 'object' ? doc : null;
      return manifestCache;
    }

    function getManifest(){
      return manifestCache;
    }

    function loadManifest(url){
      if(manifestCache) return Promise.resolve(manifestCache);
      if(manifestPromise) return manifestPromise;
      var target = url || 'assets/audio/cast/manifest.json';
      if(typeof global.fetch !== 'function') return Promise.resolve(null);
      manifestPromise = global.fetch(target).then(function(res){
        if(!res || !res.ok) return null;
        return res.json();
      }).then(function(json){
        manifestCache = json && typeof json === 'object' ? json : null;
        return manifestCache;
      }).catch(function(){
        return null;
      });
      return manifestPromise;
    }

    function resolveClip(residentId, text){
      if(!manifestCache || !manifestCache.clips) return null;
      var prof = profileFor(residentId);
      var norm = normPhrase(text);
      if(!norm) return null;
      var key = prof.id + '|' + norm;
      var entry = manifestCache.clips[key] || manifestCache.clips[norm];
      if(!entry) return null;
      if(typeof entry === 'string') return entry;
      if(entry.synthesized === false && !entry.url) return null;
      if(entry.url) return entry.url;
      if(entry.file) return prof.clipBase + entry.file;
      return null;
    }

    function stopActiveAudio(){
      if(activeAudio){
        try { activeAudio.pause(); } catch(e){}
        activeAudio = null;
      }
    }

    function playClipUrl(url, profile, opts){
      if(!soundAllowed()) return Promise.resolve(false);
      var AudioCtor = global.Audio || (typeof Audio !== 'undefined' ? Audio : null);
      if(!AudioCtor) return Promise.reject(new Error('Audio unavailable'));
      stopActiveAudio();
      return new Promise(function(resolve, reject){
        try {
          var a = new AudioCtor();
          activeAudio = a;
          var rate = Math.max(0.5, Math.min(1.5, (opts && opts.rate) || profile.rate || 1));
          try {
            a.preservesPitch = true;
            a.webkitPreservesPitch = true;
            a.defaultPlaybackRate = rate;
            a.playbackRate = rate;
          } catch(e){}
          var settled = false;
          function finish(ok){
            if(settled) return;
            settled = true;
            if(activeAudio === a) activeAudio = null;
            duckMusic(false);
            if(opts && typeof opts.onEnd === 'function'){
              try { opts.onEnd(); } catch(e){}
            }
            resolve(ok);
          }
          a.onended = function(){ finish(true); };
          a.onerror = function(){
            if(settled) return;
            settled = true;
            if(activeAudio === a) activeAudio = null;
            duckMusic(false);
            reject(new Error('Clip playback error'));
          };
          a.src = url;
          duckMusic(true);
          var p = a.play();
          if(p && typeof p.then === 'function'){
            p.then(function(){
              // wait for onended unless audio doesn't fire it in headless mocks
              if(typeof a.duration === 'number' && a.duration === 0 && !a.paused){
                finish(true);
              }
            }).catch(function(err){
              if(settled) return;
              settled = true;
              if(activeAudio === a) activeAudio = null;
              duckMusic(false);
              reject(err);
            });
          }
        } catch(err){
          duckMusic(false);
          reject(err);
        }
      });
    }

    function fallbackSpeak(profile, str, opts){
      if(!soundAllowed()) return Promise.resolve(false);
      var merged = {
        pitch: (opts && typeof opts.pitch === 'number') ? opts.pitch : profile.pitch,
        rate: (opts && typeof opts.rate === 'number') ? opts.rate : profile.rate,
        residentId: profile.id,
        timbre: profile.timbre
      };
      if(opts){
        Object.keys(opts).forEach(function(k){
          if(merged[k] === undefined) merged[k] = opts[k];
        });
      }
      var speechObj = (typeof Speech !== 'undefined' && Speech) ? Speech : global.Speech;
      if(speechObj && typeof speechObj.speak === 'function'){
        try {
          speechObj.speak(str, merged);
          return Promise.resolve(true);
        } catch(e){
          return Promise.resolve(false);
        }
      }
      if(global.speechSynthesis && global.SpeechSynthesisUtterance){
        try {
          var u = new global.SpeechSynthesisUtterance(str);
          u.lang = /[가-힣]/.test(str) ? 'ko-KR' : 'en-US';
          u.pitch = merged.pitch;
          u.rate = merged.rate;
          global.speechSynthesis.speak(u);
          return Promise.resolve(true);
        } catch(e){
          return Promise.resolve(false);
        }
      }
      return Promise.resolve(false);
    }

    function speakAs(residentId, ko, opts){
      if(!soundAllowed()) return Promise.resolve(false);
      var str = String(ko == null ? '' : ko).trim();
      if(!str) return Promise.resolve(false);

      var profile = profileFor(residentId);
      var clipUrl = (opts && opts.forceSynth) ? null : resolveClip(profile.id, str);
      if(clipUrl){
        return playClipUrl(clipUrl, profile, opts).catch(function(){
          return fallbackSpeak(profile, str, opts);
        });
      }
      return fallbackSpeak(profile, str, opts);
    }

    return {
      PROFILES: PROFILES,
      IDS: IDS,
      TOWN_TO_CAST: TOWN_TO_CAST,
      get: get,
      profileFor: profileFor,
      list: list,
      loadManifest: loadManifest,
      setManifest: setManifest,
      getManifest: getManifest,
      resolveClip: resolveClip,
      speakAs: speakAs,
      stop: stopActiveAudio
    };
  })();

  /* ---- Personalized Reef Radio ---- */
  var ReefRadio = (function(){
    var STEP_ORDER = ['ko1', 'pause', 'en', 'ko2'];
    var FALLBACK_ITEMS = [
      { ko: '안녕하세요', en: 'Hello', residentId: 'shelly', source: 'town' },
      { ko: '감사합니다', en: 'Thank you', residentId: 'lumi', source: 'town' },
      { ko: '잠시만요', en: 'Just a moment', residentId: 'cafe-seahorse', source: 'town' },
      { ko: '얼마예요?', en: 'How much is it?', residentId: 'shop-octopus', source: 'town' }
    ];

    var state = {
      open: false,
      playing: false,
      playlist: [],
      index: 0,
      step: 'ko1',
      rate: 0.92,
      timer: null,
      modalEl: null
    };

    function clearTimer(){
      if(state.timer){
        clearTimeout(state.timer);
        state.timer = null;
      }
    }

    function townCastFor(folkId){
      return TOWN_TO_CAST[folkId] || 'jisu';
    }

    function lookupEnglish(ko, myWordsMap, townMap){
      var norm = normPhrase(ko);
      if(myWordsMap[norm]) return myWordsMap[norm];
      if(townMap[norm]) return townMap[norm];
      try {
        if(typeof askMeaning === 'function'){
          var m = askMeaning(norm);
          if(m) return m;
        }
      } catch(e){}
      return '';
    }

    function buildPlaylist(opts){
      var limit = (opts && opts.limit) || 24;
      var items = [];
      var seen = {};
      var myWordsMap = {};
      var townMap = {};
      var townList = [];

      // Collect S.myWords
      try {
        var sObj = (typeof S !== 'undefined' && S) ? S : global.S;
        if(sObj && Array.isArray(sObj.myWords)){
          sObj.myWords.forEach(function(w){
            if(!w || !w.ko) return;
            var k = String(w.ko).trim();
            var norm = normPhrase(k);
            if(!norm || !/[가-힣]/.test(norm)) return;
            var en = String(w.en || '').trim();
            if(en && !myWordsMap[norm]) myWordsMap[norm] = en;
          });
        }
      } catch(e){}

      // Collect TOWN_FOLK
      try {
        var folkArr = (typeof TOWN_FOLK !== 'undefined' && Array.isArray(TOWN_FOLK))
          ? TOWN_FOLK
          : (Array.isArray(global.TOWN_FOLK) ? global.TOWN_FOLK : []);
        folkArr.forEach(function(f){
          if(!f || !f.nodes) return;
          var castId = townCastFor(f.id);
          Object.keys(f.nodes).forEach(function(nid){
            var nd = f.nodes[nid];
            if(!nd) return;
            if(Array.isArray(nd.t) && nd.t[0] && nd.t[1]){
              var tKo = String(nd.t[0]).trim();
              var tEn = String(nd.t[1]).trim();
              var tNorm = normPhrase(tKo);
              if(tNorm && !townMap[tNorm]) townMap[tNorm] = tEn;
              townList.push({ ko: tKo, en: tEn, residentId: castId, source: 'town' });
            }
            if(Array.isArray(nd.c)){
              nd.c.forEach(function(ch){
                if(!ch || ch.g === 'oops' || !ch.ko) return;
                var cKo = String(ch.ko).trim();
                var cEn = String(ch.en || '').trim();
                var cNorm = normPhrase(cKo);
                if(cNorm && cEn && !townMap[cNorm]) townMap[cNorm] = cEn;
                townList.push({ ko: cKo, en: cEn, residentId: 'shelly', source: 'town' });
              });
            }
          });
        });
      } catch(e){}

      function pushItem(ko, en, residentId, source){
        var k = String(ko || '').trim();
        var norm = normPhrase(k);
        if(!norm || !/[가-힣]/.test(norm) || seen[norm]) return;
        seen[norm] = true;
        items.push({
          ko: k,
          en: String(en || lookupEnglish(k, myWordsMap, townMap) || '').trim(),
          residentId: VoiceCast.profileFor(residentId).id,
          source: source
        });
      }

      // 1. Learner.due()
      try {
        var learnerObj = (typeof Learner !== 'undefined' && Learner) ? Learner : global.Learner;
        if(learnerObj && typeof learnerObj.due === 'function'){
          var dueList = learnerObj.due() || [];
          dueList.forEach(function(d, idx){
            if(!d || !d.text) return;
            var castPick = IDS[idx % IDS.length];
            pushItem(d.text, d.en || '', castPick, 'due');
          });
        }
      } catch(e){}

      // 2. S.myWords
      try {
        var sRef = (typeof S !== 'undefined' && S) ? S : global.S;
        if(sRef && Array.isArray(sRef.myWords)){
          sRef.myWords.forEach(function(w, idx){
            if(!w || !w.ko) return;
            var castPick = (idx % 2 === 0) ? 'lumi' : 'hana';
            pushItem(w.ko, w.en || '', castPick, 'myWords');
          });
        }
      } catch(e){}

      // 3. TOWN_FOLK
      townList.forEach(function(t){
        pushItem(t.ko, t.en, t.residentId, 'town');
      });

      // Fallback if all sources empty
      if(!items.length){
        FALLBACK_ITEMS.forEach(function(f){
          pushItem(f.ko, f.en, f.residentId, f.source);
        });
      }

      state.playlist = items.slice(0, limit);
      if(state.index >= state.playlist.length) state.index = 0;
      state.step = 'ko1';
      render();
      return state.playlist.slice();
    }

    function currentItem(){
      if(!state.playlist.length) return null;
      return state.playlist[state.index] || state.playlist[0];
    }

    function stepDurationMs(step, item){
      var scale = 1 / Math.max(0.6, state.rate);
      if(step === 'pause') return Math.round(750 * scale);
      if(step === 'en') return item && item.en ? Math.round(1600 * scale) : 120;
      return Math.round(1900 * scale);
    }

    function runStep(){
      clearTimer();
      if(!state.playing) return;
      if(!state.playlist.length) buildPlaylist();
      var item = currentItem();
      if(!item){
        pause();
        return;
      }

      if(!soundAllowed()){
        pause();
        return;
      }

      duckMusic(true);

      var step = state.step;
      if(step === 'ko1' || step === 'ko2'){
        VoiceCast.speakAs(item.residentId, item.ko, { rate: state.rate });
      } else if(step === 'en' && item.en){
        VoiceCast.speakAs('shelly', item.en, { rate: Math.min(1.15, state.rate + 0.05) });
      }

      render();

      var delay = stepDurationMs(step, item);
      state.timer = setTimeout(function(){
        if(!state.playing) return;
        advanceStep();
      }, delay);
    }

    function advanceStep(){
      var idx = STEP_ORDER.indexOf(state.step);
      if(idx >= 0 && idx < STEP_ORDER.length - 1){
        state.step = STEP_ORDER[idx + 1];
      } else {
        state.step = 'ko1';
        if(state.playlist.length > 0){
          state.index = (state.index + 1) % state.playlist.length;
        }
      }
      runStep();
    }

    function play(){
      if(!soundAllowed()){
        state.playing = false;
        render();
        return false;
      }
      if(!state.playlist.length) buildPlaylist();
      if(!state.playlist.length) return false;
      state.playing = true;
      duckMusic(true);
      runStep();
      return true;
    }

    function pause(){
      clearTimer();
      state.playing = false;
      VoiceCast.stop();
      try {
        var speechObj = (typeof Speech !== 'undefined' && Speech) ? Speech : global.Speech;
        if(speechObj && typeof speechObj.stop === 'function') speechObj.stop();
      } catch(e){}
      duckMusic(false);
      render();
    }

    function next(){
      clearTimer();
      if(!state.playlist.length) buildPlaylist();
      if(state.playlist.length){
        state.index = (state.index + 1) % state.playlist.length;
      }
      state.step = 'ko1';
      if(state.playing) runStep();
      else render();
    }

    function prev(){
      clearTimer();
      if(!state.playlist.length) buildPlaylist();
      if(state.playlist.length){
        state.index = (state.index - 1 + state.playlist.length) % state.playlist.length;
      }
      state.step = 'ko1';
      if(state.playing) runStep();
      else render();
    }

    function setRate(rate){
      var r = parseFloat(rate);
      if(!isFinite(r)) return state.rate;
      state.rate = Math.max(0.6, Math.min(1.4, Math.round(r * 100) / 100));
      render();
      return state.rate;
    }

    function injectStyles(){
      if(typeof document === 'undefined' || !document.head) return;
      if(document.getElementById('reef-radio-styles')) return;
      var style = document.createElement('style');
      style.id = 'reef-radio-styles';
      style.textContent = [
        '.rr-backdrop{position:fixed;inset:0;z-index:9600;background:rgba(5,20,38,0.68);display:flex;align-items:center;justify-content:center;padding:12px;box-sizing:border-box;}',
        '.rr-card{width:100%;max-width:352px;max-height:calc(100vh - 24px);overflow:hidden;border-radius:18px;background:linear-gradient(165deg,#0d2a45 0%,#123a5c 100%);color:#f4fbff;border:1px solid rgba(130,210,255,0.28);box-shadow:0 16px 40px rgba(0,0,0,0.45);padding:14px;box-sizing:border-box;font-family:system-ui,-apple-system,sans-serif;display:flex;flex-direction:column;gap:10px;}',
        '.rr-head{display:flex;align-items:center;justify-content:space-between;gap:8px;}',
        '.rr-title{font-size:16px;font-weight:700;letter-spacing:0.2px;margin:0;display:flex;align-items:center;gap:6px;}',
        '.rr-close{background:rgba(255,255,255,0.12);border:none;color:#fff;width:32px;height:32px;border-radius:10px;font-size:16px;cursor:pointer;display:flex;align-items:center;justify-content:center;}',
        '.rr-stage{background:rgba(6,19,33,0.55);border:1px solid rgba(255,255,255,0.1);border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:6px;}',
        '.rr-meta{display:flex;align-items:center;justify-content:space-between;font-size:11px;color:#9ed4f5;gap:6px;}',
        '.rr-ko{font-size:20px;font-weight:700;line-height:1.3;color:#ffffff;word-break:keep-all;}',
        '.rr-en{font-size:13px;color:#cde8fa;min-height:18px;}',
        '.rr-steps{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-top:4px;}',
        '.rr-step{font-size:10px;text-align:center;padding:3px 4px;border-radius:6px;background:rgba(255,255,255,0.08);color:#9cc3dc;}',
        '.rr-step.active{background:#29b6f6;color:#052035;font-weight:700;}',
        '.rr-controls{display:grid;grid-template-columns:1fr 1.4fr 1fr;gap:8px;}',
        '.rr-btn{border:none;border-radius:12px;padding:10px 8px;font-size:13px;font-weight:700;cursor:pointer;background:rgba(255,255,255,0.13);color:#f4fbff;}',
        '.rr-btn-play{background:#38d399;color:#05291e;}',
        '.rr-rates{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;}',
        '.rr-rate{border:1px solid rgba(255,255,255,0.16);border-radius:8px;padding:6px 4px;font-size:11px;font-weight:600;background:transparent;color:#d6eefc;cursor:pointer;}',
        '.rr-rate.active{background:#ffd166;color:#2b1d00;border-color:#ffd166;}',
        '.rr-next{font-size:11px;color:#b2d7ee;background:rgba(255,255,255,0.06);border-radius:10px;padding:8px 10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}'
      ].join('');
      document.head.appendChild(style);
    }

    function render(){
      if(!state.modalEl) return;
      var item = currentItem();
      var prof = item ? VoiceCast.profileFor(item.residentId) : PROFILES.shelly;
      var nextItem = state.playlist.length > 1
        ? state.playlist[(state.index + 1) % state.playlist.length]
        : null;
      var total = state.playlist.length;
      var pos = total ? (state.index + 1) + ' / ' + total : '0 / 0';
      var mutedNote = !soundAllowed() ? ' (Muted)' : '';

      var stepsHtml = [
        { id: 'ko1', label: '1. KO' },
        { id: 'pause', label: '2. Pause' },
        { id: 'en', label: '3. EN' },
        { id: 'ko2', label: '4. KO' }
      ].map(function(s){
        var cls = 'rr-step' + (state.step === s.id ? ' active' : '');
        return '<div class="' + cls + '">' + escHtml(s.label) + '</div>';
      }).join('');

      var ratesHtml = [0.75, 0.92, 1.0, 1.15].map(function(r){
        var active = Math.abs(state.rate - r) < 0.03 ? ' active' : '';
        return '<button type="button" class="rr-rate' + active + '" data-rr-rate="' + r + '">' + r + 'x</button>';
      }).join('');

      state.modalEl.innerHTML =
        '<div class="rr-card" role="dialog" aria-modal="true" aria-label="Reef Radio">' +
          '<div class="rr-head">' +
            '<h2 class="rr-title">📻 Reef Radio' + escHtml(mutedNote) + '</h2>' +
            '<button type="button" class="rr-close" data-rr-action="close" aria-label="Close Reef Radio">✕</button>' +
          '</div>' +
          '<div class="rr-stage">' +
            '<div class="rr-meta">' +
              '<span>' + escHtml(prof.name + ' · ' + prof.timbre) + '</span>' +
              '<span>' + escHtml(pos) + '</span>' +
            '</div>' +
            '<div class="rr-ko">' + escHtml(item ? item.ko : 'No phrases ready') + '</div>' +
            '<div class="rr-en">' + escHtml(item && item.en ? item.en : '') + '</div>' +
            '<div class="rr-steps">' + stepsHtml + '</div>' +
          '</div>' +
          '<div class="rr-controls">' +
            '<button type="button" class="rr-btn" data-rr-action="prev">⏮ Prev</button>' +
            '<button type="button" class="rr-btn rr-btn-play" data-rr-action="toggle">' + (state.playing ? '⏸ Pause' : '▶ Play') + '</button>' +
            '<button type="button" class="rr-btn" data-rr-action="next">Next ⏭</button>' +
          '</div>' +
          '<div class="rr-rates">' + ratesHtml + '</div>' +
          '<div class="rr-next">' +
            (nextItem ? 'Up next: ' + escHtml(nextItem.ko) + (nextItem.en ? ' — ' + escHtml(nextItem.en) : '') : 'End of playlist') +
          '</div>' +
        '</div>';
    }

    function open(opts){
      state.open = true;
      if(!state.playlist.length || (opts && opts.refresh)){
        buildPlaylist(opts);
      }
      if(typeof document === 'undefined' || !document.body) return state.modalEl;
      injectStyles();
      if(!state.modalEl){
        var el = document.createElement('div');
        el.id = 'reef-radio-modal';
        el.className = 'rr-backdrop';
        el.addEventListener('click', function(ev){
          if(ev.target === el){ close(); return; }
          var btn = ev.target && ev.target.closest ? ev.target.closest('[data-rr-action],[data-rr-rate]') : null;
          if(!btn) return;
          var act = btn.getAttribute('data-rr-action');
          var rt = btn.getAttribute('data-rr-rate');
          if(act === 'close') close();
          else if(act === 'toggle') (state.playing ? pause() : play());
          else if(act === 'next') next();
          else if(act === 'prev') prev();
          else if(rt) setRate(parseFloat(rt));
        });
        document.body.appendChild(el);
        state.modalEl = el;
      }
      render();
      return state.modalEl;
    }

    function close(){
      pause();
      state.open = false;
      if(state.modalEl && state.modalEl.parentNode){
        state.modalEl.parentNode.removeChild(state.modalEl);
      }
      state.modalEl = null;
    }

    function getPlaylist(){
      return state.playlist.slice();
    }

    function getState(){
      return {
        open: state.open,
        playing: state.playing,
        index: state.index,
        step: state.step,
        rate: state.rate,
        total: state.playlist.length,
        current: currentItem()
      };
    }

    return {
      STEP_ORDER: STEP_ORDER,
      buildPlaylist: buildPlaylist,
      getPlaylist: getPlaylist,
      getState: getState,
      open: open,
      play: play,
      pause: pause,
      next: next,
      prev: prev,
      setRate: setRate,
      close: close
    };
  })();

  global.VoiceCast = VoiceCast;
  global.ReefRadio = ReefRadio;
})(typeof window !== 'undefined' ? window : globalThis);
