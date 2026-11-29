  /* ---------- Background music: a distinct sampled-instrument loop on each region board,
     day-song.mp3 on the sunlit reef, night-song.mp3 on the shipwreck,
     lobby-song.mp3 (easy jazz) on the profile screen, deck-song.mp3 (calm, quiet) inside decks, timer-song.mp3
     (a kalimba ticking every second, in step with the countdown) on Timed Choice cards, and game-song.mp3
     (bouncy) in minigames. All but the day and night songs are original loops made for Coral Cove
     (tools/compose_music.py and tools/compose_regions.py). Plays in the lobby and in every profile's game,
     dips under the celebration clip, and follows a 🎵 switch saved on this device. ---------- */
  var RM = { el: {}, cur: null, duck: 1, started: false, speechCount: 0, speechDuck: false, speechSafetyT: null };
  var RM_KEY = 'cc-music';
  var RM_REGION_IDS = ['town', 'lagoon', 'caves', 'patterns', 'beach', 'light', 'captain'];
  var RM_REGION_SONGS = [];
  RM_REGION_IDS.forEach(function(id){ RM_REGION_SONGS.push('region-' + id + '-song', 'region-' + id + '-night-song'); });
  var RM_SONGS = ['day-song', 'night-song', 'lobby-song', 'deck-song', 'timer-song', 'game-song'].concat(RM_REGION_SONGS);
  var RM_ROUTE_OVERRIDES = {};
  function reefRegionTrack(id){
    return reefNight() ? 'region-' + id + '-night-song' : 'region-' + id + '-song';
  }
  function reefMusicOn(){ try { return localStorage.getItem(RM_KEY) !== 'off'; } catch(e){ return true; } }
  function reefSoundOn(){ try { return typeof Sound === 'undefined' || !Sound || typeof Sound.isEnabled !== 'function' || Sound.isEnabled(); } catch(e){ return true; } }
  function reefMusicSet(on){ try { localStorage.setItem(RM_KEY, on ? 'on' : 'off'); } catch(e){} if(on && !RM.started) reefMusicStart(); else reefMusicUpdate(); reefMusicButtons(); }
  function reefMusicCtx(){ try { return Sound.getCtx(); } catch(e){ return null; } }
  // Each song streams from an audio element (decoded bit by bit as it plays) instead of being unpacked whole
  // into memory first (about 60 MB a song), which an iPad can quietly refuse while the 3D board is running.
  // The volume goes through Web Audio because iPads ignore an audio element's own volume setting.
  // Inside Claude the song files may come from a different web address than the page. An iPad then lets a
  // song "play" but silences it, and won't let the page download it either. Script files are exempt (that's how
  // the 3D models arrive), so each song is loaded packed in a script file first, then played from a copy made
  // inside the page, which counts as the page's own. Plain download is the backup (GitHub has no script copies),
  // and if the copy won't stream, the song is unpacked whole into memory. Hold 🎵 to see what happened.
  RM.log = [];
  function reefMusicNote(name, msg){ RM.log.push(name.replace('-song', '') + ': ' + msg); if(RM.log.length > 12) RM.log.shift(); }
  function reefMusicInline(name){
    if(RM_SONGS.indexOf(name) < 0) return null;
    var t = document.getElementById('reef-song-' + name); if(!t) return null;
    var bin = atob(t.textContent.trim()), u = new Uint8Array(bin.length); for(var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    return { bytes: u.buffer, type: t.getAttribute('data-type') || 'audio/mpeg' };
  }
  function reefMusicScript(name){
    if(RM_SONGS.indexOf(name) < 0) return Promise.reject(new Error('invalid track'));
    var inl = reefMusicInline(name); if(inl){ RM.types = RM.types || {}; RM.types[name] = inl.type; return Promise.resolve(inl.bytes); }   // carried inside the page
    return new Promise(function(res, rej){
      var s = document.createElement('script'); s.src = name + '.js'; s.async = true;
      s.onload = function(){
        var b64 = window.REEF_SONGS && window.REEF_SONGS[name]; if(!b64) return rej(new Error('script was empty'));
        var bin = atob(b64), u = new Uint8Array(bin.length); for(var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
        delete window.REEF_SONGS[name]; s.remove(); res(u.buffer);
      };
      s.onerror = function(){ rej(new Error('script blocked')); };
      document.head.appendChild(s);
    });
  }
  function reefMusicBytes(name){
    if(RM_SONGS.indexOf(name) < 0) return Promise.reject(new Error('invalid track'));
    return reefMusicScript(name).then(function(b){ reefMusicNote(name, RM.types && RM.types[name] ? 'loaded from the page' : 'loaded from script'); return b; }, function(e){
      reefMusicNote(name, 'script failed (' + (e && e.message || e) + ')');
      if(!window.fetch) throw e;
      return fetch(name + '.mp3').then(function(r){ if(!r.ok) throw new Error('status ' + r.status); reefMusicNote(name, 'downloaded'); return r.arrayBuffer(); });
    });
  }
  // Per-region studio acoustic & tonal vibe profiles so every island's designated musical identity
  // (cavernous crystal echo, heroic wooden-hull brass, breezy steel-drum beach, dry crisp puzzle pier,
  // hollow stone lighthouse rotunda, sunny accordion boardwalk vs smoky jazz lounge, dreamy lagoon) pops immediately!
  var RM_VIBES = {
    'day-song':                 { lowG: 2.2, lowF: 180, midG: 3.4, midF: 3000, midQ: .85, hiG: 2.2, hiF: 5200, lp: 18000, dly: .18, fb: .26, wet: .15 },
    'night-song':               { lowG: 4.4, lowF: 130, midG: 1.8, midF: 2400, midQ: .80, hiG: -.8, hiF: 5000, lp:  6400, dly: .34, fb: .40, wet: .28 },
    'region-caves-song':        { lowG: 3.8, lowF: 120, midG: 4.8, midF: 4000, midQ: 1.0, hiG: 3.2, hiF: 6200, lp: 18000, dly: .29, fb: .48, wet: .38 },
    'region-caves-night-song':  { lowG: 4.5, lowF: 110, midG: 5.0, midF: 4300, midQ: 1.1, hiG: 2.4, hiF: 6000, lp: 11000, dly: .38, fb: .54, wet: .44 },
    'region-captain-song':      { lowG: 4.8, lowF: 175, midG: 4.4, midF: 1350, midQ: .90, hiG: 3.0, hiF: 5000, lp: 18000, dly: .14, fb: .24, wet: .18 },
    'region-captain-night-song':{ lowG: 4.6, lowF: 150, midG: 3.0, midF: 1100, midQ: .85, hiG: -.6, hiF: 4600, lp:  7600, dly: .22, fb: .32, wet: .24 },
    'region-beach-song':        { lowG: 2.4, lowF: 165, midG: 4.6, midF: 3600, midQ: .90, hiG: 3.4, hiF: 5800, lp: 18000, dly: .21, fb: .30, wet: .22 },
    'region-beach-night-song':  { lowG: 3.8, lowF: 195, midG: 2.4, midF: 2100, midQ: .85, hiG: -.6, hiF: 4800, lp:  7200, dly: .26, fb: .34, wet: .26 },
    'region-lagoon-song':       { lowG: 3.0, lowF: 240, midG: 3.8, midF: 3400, midQ: .85, hiG: 2.6, hiF: 5600, lp: 18000, dly: .31, fb: .40, wet: .31 },
    'region-lagoon-night-song': { lowG: 3.6, lowF: 180, midG: 4.2, midF: 2900, midQ: .95, hiG: 0.4, hiF: 5200, lp:  8200, dly: .35, fb: .42, wet: .33 },
    'region-light-song':        { lowG:-1.2, lowF: 210, midG: 4.6, midF: 2800, midQ: 1.0, hiG: 2.8, hiF: 5400, lp: 18000, dly: .115,fb: .36, wet: .26 },
    'region-light-night-song':  { lowG: 4.2, lowF: 140, midG: 3.4, midF: 2200, midQ: .90, hiG: 0.6, hiF: 4800, lp:  8400, dly: .165,fb: .42, wet: .32 },
    'region-town-song':         { lowG: 2.0, lowF: 190, midG: 4.5, midF: 1900, midQ: .90, hiG: 3.2, hiF: 5400, lp: 18000, dly: .09, fb: .16, wet: .08 },
    'region-town-night-song':   { lowG: 4.6, lowF: 170, midG: 3.2, midF: 1450, midQ: .90, hiG:-1.6, hiF: 4400, lp:  5400, dly: .19, fb: .28, wet: .20 },
    'region-patterns-song':     { lowG: 2.4, lowF: 145, midG: 4.8, midF: 2650, midQ: 1.0, hiG: 3.0, hiF: 5800, lp: 18000, dly: .06, fb: .10, wet: .04 },
    'region-patterns-night-song':{ lowG: 2.8, lowF: 155, midG: 4.0, midF: 2500, midQ: .95, hiG: 1.2, hiF: 5000, lp: 11000, dly: .12, fb: .18, wet: .10 }
  };
  function reefMusicBus(ctx){
    if(RM.bus && RM.busCtx === ctx) return RM.bus;
    if(!ctx || typeof ctx.createBiquadFilter !== 'function') return null;
    try {
      var lp = ctx.createBiquadFilter();
      lp.type = 'lowpass'; lp.frequency.value = RM.speechDuck ? 2400 : 18000; lp.Q.value = 0.5;
      var low = ctx.createBiquadFilter();
      low.type = 'lowshelf'; low.frequency.value = 180; low.gain.value = 2.0;
      var eq = ctx.createBiquadFilter();
      eq.type = 'peaking'; eq.frequency.value = 2600; eq.Q.value = 0.85; eq.gain.value = 2.4;
      var hi = ctx.createBiquadFilter();
      hi.type = 'highshelf'; hi.frequency.value = 5200; hi.gain.value = 1.6;
      lp.connect(low); low.connect(eq); eq.connect(hi); hi.connect(ctx.destination);
      // Per-region spatial echo / chamber resonance send (smoothly morphs dry/wet & delay time per island!)
      var dly = null, fb = null, wet = null, wetLp = null;
      if(typeof ctx.createDelay === 'function' && typeof ctx.createGain === 'function'){
        try {
          dly = ctx.createDelay(1.0); dly.delayTime.value = 0.18;
          fb = ctx.createGain(); fb.gain.value = 0.24;
          wetLp = ctx.createBiquadFilter(); wetLp.type = 'lowpass'; wetLp.frequency.value = 3800;
          wet = ctx.createGain(); wet.gain.value = 0.12;
          hi.connect(dly); dly.connect(wetLp); wetLp.connect(fb); fb.connect(dly); wetLp.connect(wet); wet.connect(ctx.destination);
        } catch(e2){ dly = fb = wet = wetLp = null; }
      }
      RM.bus = lp; RM.busLow = low; RM.busEq = eq; RM.busHi = hi; RM.busDly = dly; RM.busFb = fb; RM.busWet = wet;
      RM.busCtx = ctx; RM._busFocus = !!RM.speechDuck; RM._busVibe = null;
      return lp;
    } catch(e){ return null; }
  }
  function reefMusicApplyVibe(name, focus){
    if(!RM.bus || !RM.busCtx) return;
    var v = RM_VIBES[name] || { lowG: 1.5, lowF: 180, midG: 2.0, midF: 2600, midQ: .85, hiG: 1.0, hiF: 5200, lp: 18000, dly: .16, fb: .20, wet: .08 };
    var key = (name || 'default') + ':' + (focus ? '1' : '0');
    if(RM._busVibe === key) return;
    RM._busVibe = key;
    try {
      var now = RM.busCtx.currentTime, dur = 0.65;
      function ramp(param, val){
        if(!param || typeof param.linearRampToValueAtTime !== 'function') return;
        param.cancelScheduledValues(now); param.setValueAtTime(param.value, now); param.linearRampToValueAtTime(val, now + dur);
      }
      ramp(RM.bus.frequency, focus ? 2400 : v.lp);
      if(RM.busLow){ ramp(RM.busLow.frequency, v.lowF); ramp(RM.busLow.gain, v.lowG); }
      if(RM.busEq){ ramp(RM.busEq.frequency, v.midF); ramp(RM.busEq.Q, v.midQ); ramp(RM.busEq.gain, v.midG); }
      if(RM.busHi){ ramp(RM.busHi.frequency, v.hiF); ramp(RM.busHi.gain, v.hiG); }
      if(RM.busDly && RM.busFb && RM.busWet){
        ramp(RM.busDly.delayTime, v.dly);
        ramp(RM.busFb.gain, focus ? v.fb * 0.45 : v.fb);
        ramp(RM.busWet.gain, focus ? v.wet * 0.35 : v.wet);
      }
    } catch(e){}
  }
  // Mario Party-inspired Board Intro Fanfares (multi-voice harmony + sparkling lead + bass swell + spatial echo,
  // in each region's exact key & instrument vibe!) paired with smooth BGM ducking during the cinematic flyover.
  var RM_FANFARE_LAST = 0;
  function reefRegionArrivalSting(name, force){
    if(!name || !RM_VIBES[name] || !reefSoundOn() || !reefMusicOn() || document.hidden) return;
    if(!force && typeof reefCalm === 'function' && reefCalm()) return;
    var nowMs = Date.now();
    if(nowMs - RM_FANFARE_LAST < 1200) return;
    RM_FANFARE_LAST = nowMs;
    var c = RM.busCtx || reefMusicCtx();
    if(!c || typeof c.createOscillator !== 'function') return;
    if(c.state === 'suspended' && c.resume){ try { c.resume(); } catch(e){} }
    if(c.state !== 'running') return;
    var fanfares = {
      // Coral Cove (Day): Sunlit marimba & steel-bell Mario Party island fanfare (C Major9)
      'day-song':                 { bass: [130.81, 196.00, 130.81], chord: [261.63, 329.63, 392.00, 493.88, 587.33], lead: [[523.25,.00,.14],[659.25,.13,.14],[783.99,.26,.16],[659.25,.42,.12],[1046.50,.56,.42],[987.77,.98,.16],[1046.50,1.15,.95]], type: 'triangle', lead2: 'sine', dly: .20, fb: .34, wet: .28, vol: .115 },
      // Midnight Reef (Night Cove): Bioluminescent celesta & harp fanfare (A Minor9)
      'night-song':               { bass: [110.00, 164.81, 110.00], chord: [220.00, 261.63, 329.63, 392.00, 493.88], lead: [[440.00,.00,.18],[523.25,.16,.18],[659.25,.32,.20],[783.99,.52,.18],[987.77,.70,.42],[880.00,1.14,1.05]], type: 'sine', lead2: 'triangle', dly: .34, fb: .42, wet: .36, vol: .105 },
      // Echo Caves: Crystalline cathedral chime cascade with dramatic cavernous echo (A Dorian)
      'region-caves-song':        { bass: [110.00, 146.83, 110.00], chord: [220.00, 261.63, 329.63, 369.99, 440.00], lead: [[440.00,.00,.16],[523.25,.14,.16],[659.25,.28,.16],[739.99,.42,.20],[880.00,.62,.42],[1046.50,1.02,.22],[1318.51,1.24,.95]], type: 'sine', lead2: 'sine', dly: .31, fb: .50, wet: .42, vol: .11 },
      'region-caves-night-song':  { bass: [110.00, 130.81, 110.00], chord: [220.00, 293.66, 329.63, 369.99, 440.00], lead: [[440.00,.00,.20],[587.33,.18,.20],[659.25,.36,.22],[739.99,.58,.24],[1046.50,.82,.42],[880.00,1.26,1.05]], type: 'sine', lead2: 'sine', dly: .38, fb: .54, wet: .46, vol: .10 },
      // Captain's Deck: Heroic galleon brass horn fifths & triumphant sea-shanty cadence (D Minor / D5)
      'region-captain-song':      { bass: [146.83, 220.00, 146.83], chord: [293.66, 349.23, 440.00, 587.33], lead: [[293.66,.00,.14],[440.00,.14,.14],[440.00,.28,.10],[523.25,.38,.14],[587.33,.52,.38],[698.46,.92,.18],[880.00,1.12,.95]], type: 'sawtooth', lead2: 'triangle', lp: 2600, dly: .16, fb: .28, wet: .24, vol: .095 },
      'region-captain-night-song':{ bass: [146.83, 174.61, 146.83], chord: [293.66, 349.23, 440.00, 523.25], lead: [[293.66,.00,.18],[349.23,.18,.18],[440.00,.36,.22],[523.25,.58,.22],[587.33,.82,1.10]], type: 'triangle', lead2: 'sine', lp: 2200, dly: .24, fb: .34, wet: .30, vol: .105 },
      // Bottle Beach: Breezy sunlit tropical steel-drum & island guitar fanfare (C Lydian)
      'region-beach-song':        { bass: [130.81, 196.00, 130.81], chord: [261.63, 329.63, 369.99, 493.88], lead: [[523.25,.00,.12],[659.25,.11,.12],[739.99,.22,.14],[783.99,.36,.12],[987.77,.48,.34],[783.99,.84,.14],[1046.50,.98,.98]], type: 'triangle', lead2: 'sine', dly: .22, fb: .32, wet: .26, vol: .115 },
      'region-beach-night-song':  { bass: [130.81, 164.81, 130.81], chord: [261.63, 329.63, 392.00, 493.88], lead: [[392.00,.00,.18],[493.88,.18,.18],[587.33,.36,.20],[739.99,.58,.32],[659.25,.94,1.05]], type: 'sine', lead2: 'triangle', dly: .28, fb: .36, wet: .32, vol: .105 },
      // Story Lagoon: Enchanted storybook harp glissando + lyrical flute duet (D Major7)
      'region-lagoon-song':       { bass: [146.83, 220.00, 146.83], chord: [293.66, 369.99, 440.00, 554.37], lead: [[293.66,.00,.12],[369.99,.10,.12],[440.00,.20,.12],[587.33,.30,.16],[739.99,.46,.32],[659.25,.80,.18],[880.00,.98,1.00]], type: 'sine', lead2: 'triangle', dly: .30, fb: .40, wet: .34, vol: .11 },
      'region-lagoon-night-song': { bass: [146.83, 185.00, 146.83], chord: [293.66, 369.99, 440.00, 587.33], lead: [[587.33,.00,.18],[739.99,.18,.18],[880.00,.36,.22],[1108.73,.60,.36],[1174.66,.98,1.05]], type: 'sine', lead2: 'sine', dly: .36, fb: .44, wet: .38, vol: .095 },
      // The Lighthouse: Majestic coastal stone-rotunda brass & harbor bell fanfare (Eb Major)
      'region-light-song':        { bass: [155.56, 233.08, 155.56], chord: [311.13, 392.00, 466.16, 622.25], lead: [[311.13,.00,.16],[466.16,.16,.16],[622.25,.32,.22],[587.33,.54,.14],[622.25,.68,.26],[932.33,.96,1.05]], type: 'triangle', lead2: 'sine', dly: .15, fb: .40, wet: .32, vol: .115 },
      'region-light-night-song':  { bass: [155.56, 196.00, 155.56], chord: [311.13, 392.00, 466.16, 587.33], lead: [[311.13,.00,.20],[392.00,.20,.20],[466.16,.40,.22],[622.25,.64,.36],[587.33,1.02,1.05]], type: 'triangle', lead2: 'sine', dly: .21, fb: .44, wet: .36, vol: .105 },
      // Harbor Town: Sunny Mediterranean harbor accordion-swing (Day) / Velvety jazz vibraharp (Night) (G6)
      'region-town-song':         { bass: [196.00, 293.66, 196.00], chord: [392.00, 493.88, 587.33, 659.25], lead: [[392.00,.00,.10],[493.88,.10,.10],[587.33,.20,.12],[659.25,.32,.14],[783.99,.46,.32],[659.25,.80,.14],[783.99,.94,.92]], type: 'triangle', lead2: 'sine', dly: .11, fb: .22, wet: .18, vol: .115 },
      'region-town-night-song':   { bass: [196.00, 246.94, 196.00], chord: [392.00, 493.88, 659.25, 739.99], lead: [[392.00,.00,.18],[493.88,.18,.18],[659.25,.36,.22],[739.99,.60,.34],[783.99,.96,1.05]], type: 'sine', lead2: 'triangle', dly: .22, fb: .32, wet: .28, vol: .105 },
      // Pattern Pier: Snappy rhythmic Mario-Party boardwalk marimba & chime flourish (F Major)
      'region-patterns-song':     { bass: [174.61, 261.63, 174.61], chord: [349.23, 440.00, 523.25, 659.25], lead: [[349.23,.00,.09],[440.00,.09,.09],[523.25,.18,.09],[587.33,.27,.10],[698.46,.38,.28],[587.33,.68,.10],[698.46,.80,.92]], type: 'triangle', lead2: 'sine', dly: .09, fb: .18, wet: .14, vol: .115 },
      'region-patterns-night-song':{ bass: [174.61, 220.00, 174.61], chord: [349.23, 440.00, 523.25, 659.25], lead: [[349.23,.00,.14],[523.25,.14,.14],[659.25,.28,.16],[698.46,.46,.32],[880.00,.82,1.00]], type: 'sine', lead2: 'triangle', dly: .16, fb: .24, wet: .20, vol: .10 }
    };
    var mf = fanfares[name]; if(!mf) return;
    try {
      // Gently duck BGM beneath the ~2.3s Mario Party board intro fanfare, then bloom smoothly into the region theme!
      try { reefMusicDuck(2.35); } catch(e0){}
      var t0 = c.currentTime + .03, master = c.createGain(), lp = c.createBiquadFilter(), dly = c.createDelay(1), fb = c.createGain(), wet = c.createGain();
      lp.type = 'lowpass'; lp.frequency.value = mf.lp || 4600; lp.Q.value = .35;
      dly.delayTime.value = mf.dly; fb.gain.value = mf.fb; wet.gain.value = mf.wet;
      master.gain.setValueAtTime(.0001, t0);
      master.gain.exponentialRampToValueAtTime(1.0, t0 + .05);
      master.gain.setValueAtTime(1.0, t0 + 1.85);
      master.gain.exponentialRampToValueAtTime(.0001, t0 + 2.65);
      lp.connect(master); lp.connect(dly); dly.connect(fb); fb.connect(dly); dly.connect(wet); wet.connect(master);
      master.connect(c.destination);
      // 1. Warm bass foundation swell
      mf.bass.forEach(function(freq, bi){
        var o = c.createOscillator(), g = c.createGain(), st = t0 + bi * .52;
        o.type = 'triangle'; o.frequency.setValueAtTime(freq, st);
        g.gain.setValueAtTime(.0001, st); g.gain.exponentialRampToValueAtTime(mf.vol * .58, st + .06);
        g.gain.exponentialRampToValueAtTime(.0001, st + .68);
        o.connect(g); g.connect(lp); o.start(st); o.stop(st + .74);
      });
      // 2. Lush bloom chord arriving right on the big title-card reveal beat (~0.52s)
      mf.chord.forEach(function(freq, ci){
        var o = c.createOscillator(), g = c.createGain(), st = t0 + .46 + ci * .025;
        o.type = 'sine'; o.frequency.setValueAtTime(freq, st);
        g.gain.setValueAtTime(.0001, st); g.gain.exponentialRampToValueAtTime((mf.vol * .65) / mf.chord.length, st + .14);
        g.gain.exponentialRampToValueAtTime(.0001, st + 1.65);
        o.connect(g); g.connect(lp); o.start(st); o.stop(st + 1.72);
      });
      // 3. Sparkling Mario-Party melodic lead + octave shimmer
      mf.lead.forEach(function(nt){
        var freq = nt[0], st = t0 + nt[1], dur = nt[2];
        var o = c.createOscillator(), g = c.createGain();
        o.type = mf.type; o.frequency.setValueAtTime(freq, st);
        g.gain.setValueAtTime(.0001, st); g.gain.exponentialRampToValueAtTime(mf.vol, st + .016);
        g.gain.exponentialRampToValueAtTime(.0001, st + dur);
        o.connect(g); g.connect(lp); o.start(st); o.stop(st + dur + .06);
        // Delicate sparkle overtone
        var o2 = c.createOscillator(), g2 = c.createGain();
        o2.type = mf.lead2 || 'sine'; o2.frequency.setValueAtTime(freq * 2, st);
        g2.gain.setValueAtTime(.0001, st); g2.gain.exponentialRampToValueAtTime(mf.vol * .24, st + .012);
        g2.gain.exponentialRampToValueAtTime(.0001, st + Math.min(dur, .45));
        o2.connect(g2); g2.connect(lp); o2.start(st); o2.stop(st + Math.min(dur, .45) + .05);
      });
    } catch(e){}
  }
  // Crisp Mario-Party cinematic transition sound effects (voyage bell, star-current warp glide, joyful tile land!)
  function reefTransitionSfx(kind){
    if(!reefSoundOn() || document.hidden) return;
    if(typeof reefCalm === 'function' && reefCalm()) return;
    var c = RM.busCtx || reefMusicCtx();
    if(!c || typeof c.createOscillator !== 'function') return;
    if(c.state === 'suspended' && c.resume){ try { c.resume(); } catch(e){} }
    if(c.state !== 'running') return;
    try {
      var t0 = c.currentTime + .01, out = c.createGain(); out.gain.value = 1; out.connect(c.destination);
      function note(f0, f1, at, dur, vol, type){
        var o = c.createOscillator(), g = c.createGain(), st = t0 + at;
        o.type = type || 'sine'; o.frequency.setValueAtTime(f0, st);
        if(f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, st + dur * .9);
        g.gain.setValueAtTime(.0001, st); g.gain.exponentialRampToValueAtTime(vol, st + .014);
        g.gain.exponentialRampToValueAtTime(.0001, st + dur);
        o.connect(g); g.connect(out); o.start(st); o.stop(st + dur + .04);
      }
      if(kind === 'sail'){
        // Ship's brass bell double-chime + airy sea-breeze rising shimmer
        note(587.33, 587.33, .00, .42, .085, 'triangle');
        note(1174.66, 1174.66, .00, .30, .035, 'sine');
        note(880.00, 880.00, .14, .58, .095, 'triangle');
        note(1760.00, 1760.00, .14, .40, .040, 'sine');
        note(330.00, 660.00, .06, .55, .038, 'sine');
      } else if(kind === 'warp'){
        // Shimmering Mario-Party star-stream ascending glissando
        [523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98].forEach(function(f, i){
          note(f, f * 1.04, i * .065, .36, .065, i % 2 ? 'sine' : 'triangle');
        });
      } else if(kind === 'land'){
        // Joyful sparkly Mario-Party arrival double-pop chime
        note(659.25, 659.25, .00, .20, .085, 'triangle');
        note(987.77, 987.77, .07, .32, .095, 'triangle');
        note(1318.51, 1318.51, .14, .46, .085, 'sine');
      }
    } catch(e){}
  }
  function reefMusicEl(name){
    if(RM_SONGS.indexOf(name) < 0) return null;
    if(RM.el[name]) return RM.el[name];
    var ctx = reefMusicCtx(); if(!ctx) return null;
    var a = new Audio(); a.loop = true; a.preload = 'auto'; a.setAttribute('playsinline', '');
    var m = { a: a, g: null, level: -1, name: name, stage: 1, buf: null, src: null };
    try { var me = ctx.createMediaElementSource(a); m.g = ctx.createGain(); m.g.gain.value = 0; me.connect(m.g); m.g.connect(reefMusicBus(ctx) || ctx.destination); }
    catch(e){ m.g = null; a.volume = 0; reefMusicNote(name, 'no volume control (' + e.message + ')'); }
    a.addEventListener('playing', function(){ reefMusicNote(name, 'playing'); });
    a.addEventListener('error', function(){
      if(m.direct){ m.direct = false; m.stage = 1; reefMusicNote(name, 'streaming failed, downloading instead'); reefMusicFetch(m); return; }
      if(m.stage !== 2) return;
      reefMusicNote(name, 'copy would not stream (media error ' + (a.error ? a.error.code : '?') + ')');
      reefMusicDecode(m);
    });
    reefMusicNote(name, 'loading');
    // The GitHub copy serves the songs from its own address, so they can stream straight away (no script copy
    // to try first, and no waiting for the whole file). If streaming fails, the download below is the backup.
    if(window.CORAL_COVE_SEED && !document.getElementById('reef-song-' + name)){
      m.stage = 2; m.direct = true; a.src = name + '.mp3'; a.load();
      return RM.el[name] = m;
    }
    reefMusicFetch(m);
    return RM.el[name] = m;
  }
  function reefMusicFetch(m){
    var name = m.name, a = m.a;
    reefMusicBytes(name).then(function(bytes){
      m.bytes = bytes; m.stage = 2;
      a.src = URL.createObjectURL(new Blob([bytes], { type: (RM.types && RM.types[name]) || 'audio/mpeg' })); a.load();
      if(m.level > 0){ m.level = -1; reefMusicUpdate(); }
    }, function(e){ m.stage = 0; reefMusicNote(name, 'could not load the song (' + (e && e.message || e) + ')'); });
  }
  // Last resort: unpack the whole song into memory and loop it through Web Audio.
  function reefMusicDecode(m){
    var ctx = reefMusicCtx(); if(!ctx || !m.bytes || m.stage === 4) return;
    m.stage = 4;
    var pr = ctx.decodeAudioData(m.bytes.slice(0), function(buf){ m.buf = buf; m.bytes = null; reefMusicNote(m.name, 'unpacked into memory'); if(m.level > 0){ m.level = -1; reefMusicUpdate(); } },
      function(e){ m.stage = 0; reefMusicNote(m.name, 'could not unpack (' + (e && e.message || e) + ')'); });
    if(pr && pr.catch) pr.catch(function(){});   // already reported by the callback above
  }
  function reefMusicPaused(m){ return m.buf ? !m.src : m.a.paused; }
  function reefMusicPlay(m){
    if(m.buf){ if(m.src || !m.g) return; var ctx = reefMusicCtx(), s = ctx.createBufferSource(); s.buffer = m.buf; s.loop = true; s.connect(m.g);
      s.start(0, m.name === 'timer-song' && RM.timerStart ? Math.max(0, (Date.now() - RM.timerStart) / 1000) % m.buf.duration : 0); m.src = s; return; }
    if(m.stage !== 2) return;   // still loading, or nothing worked
    var pr = m.a.play();
    if(pr && pr.catch) pr.catch(function(e){ m.level = -1; reefMusicNote(m.name, 'play refused (' + (e && e.name || e) + '), next tap tries again'); });
  }
  function reefMusicPause(m){ if(m.src){ try { m.src.stop(); } catch(e){} m.src = null; } if(!m.a.paused) m.a.pause(); }
  function reefMusicLevel(m, level, secs){
    if(Math.abs(m.level - level) < .001 && (level === 0 || !reefMusicPaused(m))) return;
    m.level = level; clearTimeout(m.stopT);
    if(m.g){ var now = reefMusicCtx().currentTime; m.g.gain.cancelScheduledValues(now); m.g.gain.setValueAtTime(m.g.gain.value, now); m.g.gain.linearRampToValueAtTime(level, now + secs); }
    else m.a.volume = Math.min(1, level);
    if(level === 0){ m.stopT = setTimeout(function(){ if(m.level === 0) reefMusicPause(m); }, secs * 1000 + 200); return; }
    if(reefMusicPaused(m)) reefMusicPlay(m);
  }
  // What should be playing right now, and how loud (1 = full, small = tucked under a deck).
  function reefMusicTarget(){
    if(!reefMusicOn() || !reefSoundOn() || document.hidden) return null;
    var name = reefNight() ? 'night-song' : 'day-song';
    if(!S.profile) return { name: 'lobby-song', vol: 1 };       // the profile screen
    if(!reefGame()) return null;
    if(regionEncounterActive(R3.view) && R3.view.encounter.phase === 'lesson'){
      var encReg = R3.view.encounter.region;
      var encSong = RM_ROUTE_OVERRIDES['lesson:' + encReg] || reefRegionTrack(encReg);
      return { name: RM_SONGS.indexOf(encSong) >= 0 ? encSong : 'deck-song', vol: encReg === 'caves' ? RM_LISTEN : RM_DECK };
    }
    if(S.view === 'study' && S.timedChoiceTimerHandle && S.timedChoiceState && !S.timedChoiceState.reefCalm) return { name: 'timer-song', vol: RM_DECK };
    if(document.querySelector('.r3-mini')) return { name: 'game-song', vol: RM_GAME };    // under the minigame's sound effects
    // The region state persists while lessons are open, so require the actual
    // board element as well as its current view before changing the score.
    var board = typeof window.__regionBoardView === 'function' ? window.__regionBoardView() : null;
    if(board && board.mode === 'board' && board.region === S.view &&
       document.querySelector('.rb-root[data-region-board="' + board.region + '"]')){
      var brdSong = reefRegionTrack(board.region);
      if(RM_SONGS.indexOf(brdSong) >= 0) return { name: brdSong, vol: 1 };
    }
    if(reefInDeck() || S.view === 'summary'){
      var deckMode = S.studyQueue && S.studyQueue[0] && S.studyQueue[0].mode;
      var quietDeck = deckMode === 'listen' || deckMode === 'echo';
      var deckSong = RM_ROUTE_OVERRIDES.deck || name;
      return { name: RM_SONGS.indexOf(deckSong) >= 0 ? deckSong : name, vol: quietDeck ? RM_LISTEN : RM_DECK };   // kept low so speech stays clear
    }
    return { name: name, vol: 1 };
  }
  window.__reefMusicState = function(){
    var target = reefMusicTarget(), tracks = {};
    Object.keys(RM.el).forEach(function(name){ var m = RM.el[name]; tracks[name] = { level:m.level, stage:m.stage, paused:reefMusicPaused(m) }; });
    return {
      target:target && { name:target.name, vol:target.vol },
      current:RM.cur,
      started:RM.started,
      duck:RM.duck,
      speechDuck:!!RM.speechDuck,
      speechCount:RM.speechCount || 0,
      busFreq:RM.bus ? RM.bus.frequency.value : null,
      tracks:tracks
    };
  };
  // Lines the timer song up with a countdown that started at startMs, so its firm kalimba notes land on the seconds.
  function reefMusicTimerSync(startMs){
    RM.timerStart = startMs; reefMusicUpdate();
    var m = RM.el['timer-song']; if(!m) return;
    var at = function(d){ return Math.max(0, (Date.now() - RM.timerStart) / 1000) % (d || 32); };
    if(m.buf){ if(m.src){ reefMusicPause(m); reefMusicPlay(m); } return; }   // reefMusicPlay starts the buffer at the right point
    var seek = function(){ try { if(Math.abs(m.a.currentTime - at(m.a.duration)) > .06) m.a.currentTime = at(m.a.duration); } catch(e){} };
    if(!m.a.paused) seek(); else m.a.addEventListener('playing', seek, { once: true });
  }
  var RM_LISTEN = .28, RM_DECK = .48, RM_GAME = .72;   // the deck song is mastered at about -21 LUFS, the game song -18, the reef songs -15 to -17
  var RM_BASE = .62;   // fuller, livelier musical presence while still sitting cleanly under speech & SFX
  function reefMusicUpdate(){
    var muted = !reefMusicOn() || !reefSoundOn();
    if(muted){
      Object.keys(RM.el).forEach(function(k){
        var m = RM.el[k];
        clearTimeout(m.stopT);
        m.level = 0;
        if(m.g){
          try {
            var nowM = RM.busCtx ? RM.busCtx.currentTime : 0;
            m.g.gain.cancelScheduledValues(nowM);
            m.g.gain.setValueAtTime(0, nowM);
          } catch(e){}
        } else {
          try { m.a.volume = 0; } catch(e){}
        }
        reefMusicPause(m);
      });
      RM.cur = null;
      RM._busVibe = null;
      if(RM.bus && RM.busCtx){
        try {
          var bNow = RM.busCtx.currentTime;
          RM.bus.frequency.cancelScheduledValues(bNow);
          RM.bus.frequency.setValueAtTime(2400, bNow);
          if(RM.busWet){ RM.busWet.gain.cancelScheduledValues(bNow); RM.busWet.gain.setValueAtTime(0, bNow); }
          RM._busFocus = true;
        } catch(e){}
      }
      return;
    }
    if(!RM.started) return;
    var tg = reefMusicTarget();
    var speechMul = RM.speechDuck ? 0.55 : 1;
    RM_SONGS.forEach(function(name){
      var on = !!tg && tg.name === name;
      if(!on && !RM.el[name]) return;
      var m = reefMusicEl(name); if(!m) return;
      var fade = !RM.cur || name === 'timer-song' || RM.cur === 'timer-song' ? .25 : on && RM.cur === name ? (RM.speechDuck ? .25 : .8) : 1.2;   // the very first song comes straight in   // switching songs crossfades; the timer comes in quickly
      reefMusicLevel(m, on ? tg.vol * RM_BASE * RM.duck * speechMul : 0, fade);
    });
    var prevCur = RM.cur;
    RM.cur = tg ? tg.name : null;
    if(RM.cur && prevCur && RM.cur !== prevCur && (/^region-/.test(RM.cur) || RM.cur === 'day-song' || RM.cur === 'night-song')){
      reefRegionArrivalSting(RM.cur);
    }
    if(RM.bus && RM.busCtx){
      try {
        var focus = !tg || tg.vol < 0.9 || RM.duck < 0.9 || !!RM.speechDuck;
        RM._busFocus = focus;
        reefMusicApplyVibe(RM.cur, focus);
      } catch(e){}
    }
  }
  // Under a celebration the music dips, then comes back.
  function reefMusicDuck(seconds){
    if(!reefMusicOn() || !reefSoundOn()) return;
    RM.duck = .35; reefMusicUpdate();
    clearTimeout(reefMusicDuck.t); reefMusicDuck.t = setTimeout(function(){ RM.duck = 1; reefMusicUpdate(); }, seconds * 1000);
  }
  // Ref-counted speech ducking: warms the low-pass bus (2400 Hz) and gently ducks music while
  // spoken words/lessons play, opening smoothly back to 18000 Hz when all active speech finishes.
  function reefMusicSpeechDuck(active, forceReset){
    if(forceReset){
      clearTimeout(RM.speechSafetyT); RM.speechSafetyT = null;
      RM.speechCount = 0;
      RM.speechDuck = false;
      reefMusicUpdate();
      return;
    }
    if(active){
      RM.speechCount = Math.max(0, RM.speechCount || 0) + 1;
      RM.speechDuck = true;
      clearTimeout(RM.speechSafetyT);
      RM.speechSafetyT = setTimeout(function(){ reefMusicSpeechDuck(false, true); }, 16000);
    } else {
      RM.speechCount = Math.max(0, (RM.speechCount || 0) - 1);
      if(RM.speechCount === 0){
        clearTimeout(RM.speechSafetyT); RM.speechSafetyT = null;
        RM.speechDuck = false;
      }
    }
    reefMusicUpdate();
  }
  // Browsers only allow sound after a tap, so the music starts on the first one. iPads only count the
  // end of a touch (not its start) as permission, so every kind of tap tries until sound is really running.
  // 'playback' tells iPads to keep playing when the side switch or Control Center is set to silent,
  // the same way Shelly's voice clips already do.
  function reefMusicStart(){
    if(!reefMusicOn() || !reefSoundOn()) return;
    try { if(navigator.audioSession && navigator.audioSession.type !== 'playback') navigator.audioSession.type = 'playback'; } catch(e){}
    var ctx = reefMusicCtx(); if(!ctx) return;
    RM.started = true;
    if(ctx.state !== 'running' && ctx.resume) ctx.resume().then(reefMusicUpdate, function(){});
    reefMusicUpdate();   // inside the tap, where the iPad allows a song to start (cheap when nothing changed)
  }
  ['pointerdown', 'touchend', 'click', 'keydown'].forEach(function(t){ document.addEventListener(t, reefMusicStart, true); });
  // Do not warm every song during startup: the active screen streams its own track.
  if(window.CORAL_COVE_SEED && window.fetch && reefMusicOn() && reefSoundOn()){
    fetch('lobby-song.mp3').catch(function(){});
  }
  // Leaving the app or locking the device stops the music straight away (no fade: timers stop in the background);
  // coming back picks it up again.
  function reefMusicAway(){
    clearTimeout(RM.speechSafetyT); RM.speechSafetyT = null;
    RM.speechCount = 0; RM.speechDuck = false;
    Object.keys(RM.el).forEach(function(k){ var m = RM.el[k]; clearTimeout(m.stopT); reefMusicPause(m); m.level = 0; if(m.g) try { m.g.gain.cancelScheduledValues(0); m.g.gain.value = 0; } catch(e){} });
    if(typeof reefWinNode !== 'undefined' && reefWinNode){ try { reefWinNode.stop(); } catch(e){} reefWinNode = null; }
    try { if(window.speechSynthesis) speechSynthesis.cancel(); } catch(e){}
    var ctx = RM.busCtx || (RM.started ? reefMusicCtx() : null);
    if(ctx && ctx.state === 'running' && ctx.suspend) ctx.suspend().catch(function(){});
  }
  function reefMusicBack(){
    if(!RM.started || !reefMusicOn() || !reefSoundOn()) return;
    var ctx = reefMusicCtx(); if(ctx && ctx.state !== 'running' && ctx.resume) ctx.resume().then(reefMusicUpdate, function(){});
    Object.keys(RM.el).forEach(function(k){ RM.el[k].level = -1; });
    reefMusicUpdate();
  }
  document.addEventListener('visibilitychange', function(){ if(document.hidden) reefMusicAway(); else reefMusicBack(); });
  addEventListener('pagehide', reefMusicAway);
  addEventListener('pageshow', function(e){ if(e.persisted && !document.hidden) reefMusicBack(); });
  function reefMusicButtonHTML(cls){
    var on = reefMusicOn();
    return '<button type="button" class="' + cls + (on ? '' : ' off') + '" data-music-toggle aria-pressed="' + on + '" aria-label="' + (on ? 'Turn the music off' : 'Turn the music on') + '">' + ccIcon(on ? 'music' : 'music-off') + '</button>';
  }
  function reefMusicButtons(){
    document.querySelectorAll('[data-music-toggle]').forEach(function(b){
      var on = reefMusicOn(); b.classList.toggle('off', !on); b.innerHTML = ccIcon(on ? 'music' : 'music-off'); b.setAttribute('aria-pressed', String(on)); b.setAttribute('aria-label', on ? 'Turn the music off' : 'Turn the music on');
    });
  }
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('[data-music-toggle]'); if(!b) return;
    e.preventDefault();
    if(RM.held){ RM.held = false; return; }   // a long hold shows the music check instead of switching
    var next = !reefMusicOn();
    reefMusicSet(next);
    if(next) reefMusicStart();
  });
  // Hold 🎵 for a second: a small note says what the music did, for a grown-up to pass on.
  document.addEventListener('pointerdown', function(e){
    var b = e.target.closest && e.target.closest('[data-music-toggle]'); if(!b) return;
    clearTimeout(RM.holdT); RM.held = false;
    RM.holdT = setTimeout(function(){ RM.held = true; reefMusicShowLog(); }, 900);
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function(t){ document.addEventListener(t, function(){ clearTimeout(RM.holdT); }); });
  function reefMusicShowLog(){
    var old = document.querySelector('.rm-log'); if(old) old.remove();
    var ctx = RM.started ? reefMusicCtx() : RM.busCtx, d = document.createElement('div');
    d.className = 'rm-log'; d.setAttribute('role', 'status');
    d.textContent = 'Music check — sound: ' + (ctx ? ctx.state : 'none') + ' · music ' + (reefMusicOn() ? 'on' : 'off') + ' · ' + (RM.log.length ? RM.log.join(' · ') : 'not started yet (tap anywhere first)');
    d.addEventListener('click', function(){ d.remove(); });
    document.body.appendChild(d);
    setTimeout(function(){ d.remove(); }, 15000);
  }

  /* The day ⇄ night switch's own short tune (after Coral Calendar's sun/moon music), made on the spot:
     a warm pad that swells with the rise and a harp run that lands as the sun or moon reaches the top.
     Sunrise is bright and climbs (C major, added 9th); moonrise is softer and lower (A minor 9th) with a slow
     low glide like a whale call and two high twinkles. Follows the sound setting; the background music dips under it. */
  function reefThemeSting(dark){
    if(!reefSoundOn() || !reefMusicOn()) return;
    var c = reefMusicCtx(); if(!c) return;
    if(c.state === 'suspended' && c.resume) c.resume();
    try { reefMusicDuck(4.2); } catch(e){}
    var t0 = c.currentTime + .02, out = c.createGain(), lp = c.createBiquadFilter(), dl = c.createDelay(1), fb = c.createGain(), wet = c.createGain();
    lp.type = 'lowpass'; lp.frequency.value = dark ? 2600 : 4200; lp.Q.value = .3; dl.delayTime.value = dark ? .31 : .24; fb.gain.value = .38; wet.gain.value = .32;
    out.gain.setValueAtTime(.0001, t0); out.gain.exponentialRampToValueAtTime(.2, t0 + .25); out.gain.setValueAtTime(.2, t0 + 2.7); out.gain.exponentialRampToValueAtTime(.0001, t0 + 4.4);
    lp.connect(out); lp.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(wet); wet.connect(out); out.connect(c.destination);
    function tone(f, at, dur, g, type, att, f2){
      var o = c.createOscillator(), gn = c.createGain(), t = t0 + at; o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); if(f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur * .8);
      gn.gain.setValueAtTime(.0001, t); gn.gain.exponentialRampToValueAtTime(g, t + (att || .012)); gn.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(gn); gn.connect(lp); o.start(t); o.stop(t + dur + .05);
    }
    function pad(fs, dur, g){ fs.forEach(function(f, i){ [-4, 4].forEach(function(dt){
      var o = c.createOscillator(), gn = c.createGain(); o.type = i ? 'sine' : 'triangle'; o.frequency.value = f; o.detune.value = dt;
      gn.gain.setValueAtTime(.0001, t0); gn.gain.exponentialRampToValueAtTime(g / fs.length, t0 + .9); gn.gain.setValueAtTime(g / fs.length, t0 + dur - 1.2); gn.gain.exponentialRampToValueAtTime(.0001, t0 + dur);
      o.connect(gn); gn.connect(lp); o.start(t0); o.stop(t0 + dur + .05); }); }); }
    function harp(fs, at, step, g, len){ fs.forEach(function(f, i){ tone(f, at + i * step, len, g, 'triangle', .008); tone(f * 2, at + i * step, len * .5, g * .18, 'sine', .006); }); }
    if(dark){
      pad([110, 220, 329.6, 493.9, 523.3], 4.1, .55);
      tone(98, .15, 2.6, .12, 'sine', .6, 147);                              // a low glide, like a whale call
      harp([329.6, 440, 493.9, 523.3, 659.3, 784], .35, .27, .34, 1.6);      // the moon climbs
      tone(1760, 2.1, 1.4, .07, 'sine', .01); tone(2093, 2.45, 1.6, .06, 'sine', .01);   // twinkles at the top
    } else {
      pad([130.8, 261.6, 392, 587.3, 659.3], 4.1, .55);
      harp([523.3, 587.3, 659.3, 784, 880, 1046.5, 1174.7], .3, .2, .32, 1.4);   // the sun climbs
      [1318.5, 1568, 2093].forEach(function(f, i){ tone(f, 1.95 + i * .12, 1.6, .07, 'sine', .01); });   // a bright chime at the top
    }
  }
  store.init().then(function(s){
    try { coveWrapStore(s); } catch(e){}
    S.store = s;
    // Migrate the legacy PIN field to the configured password digest; never save entered passwords.
    // Then the profile list is loaded; nothing profile-scoped (decks, stats, settings…) loads until a
    // profile is chosen, and render() shows the profile picker meanwhile.
    S.store.getPin().then(function(hash){
      if(hash !== BAKED_PIN_HASH) S.store.setPin(BAKED_PIN_HASH);
      S.view = 'home';
      S.booted = true;
      subscribeProfiles();
      render();
    });
  });
  // Independent of the main boot chain above -- photo upload should light up whenever it resolves
  // rather than holding up the rest of the app, and it's fine for it to arrive a beat later.
  var coveIdle = window.requestIdleCallback ? function(f){ requestIdleCallback(f, { timeout: 1500 }); } : function(f){ setTimeout(f, 300); };
  coveIdle(function(){ Assets.init().then(function(){
    S.assetsAvailable = Assets.available();
    if(S.booted && S.view === 'editor') render();
  }); });
  // Also independent of the main boot chain -- real pronunciation clips just light up whenever
  // the db handle resolves; nothing needs to wait on it, since Speech.speak() falls back to the
  // synthesized voice until then anyway.
  coveIdle(function(){ AudioClips.init(); VoicePack.warm(); });

  // Some learning screens redraw directly, so update the soundtrack after their root changes too.
  var reefMusicScreenWatch = new MutationObserver(function(){ reefMusicUpdate(); reefMusicButtons(); });
  reefMusicScreenWatch.observe(app, { childList:true });
