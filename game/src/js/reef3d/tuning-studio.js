/* ==========================================================================
   CORAL CLASSROOM — LIVE TUNING STUDIO (Toggles, Sliders & Live Perf HUD)
   Floating, zero-overflow real-time control drawer for visuals, lighting,
   weather, camera, quality tier, open-world mode, and learning scaffolding.
   ========================================================================== */
(function(){
  'use strict';

  var STORAGE_KEY = 'cc-tuning-v1';

  var DEFAULTS = {
    // Look / Post-FX
    postFx: 'auto',      // 'auto' | 'on' | 'off'
    bloom: 0.38,         // 0.00 .. 1.80
    tiltShift: 0.0,      // 0.00 .. 1.00
    saturation: 1.08,    // 0.50 .. 1.60
    contrast: 1.02,      // 0.75 .. 1.35
    vignette: 0.22,      // 0.00 .. 0.65

    // World / Lighting / Quality
    weather: 'auto',     // 'auto' | 'morning' | 'sunset' | 'rain' | 'starlight' | 'aurora'
    sunIntensity: 1.0,   // 0.20 .. 2.00
    ambientIntensity: 1.0, // 0.20 .. 2.00
    fogDensity: 1.0,     // 0.00 .. 2.50
    quality: 'auto',     // 'auto' | '0' | '1' | '2' | '3'

    // Camera / Motion
    camDist: 1.0,        // 0.60 .. 1.80
    camHeight: 0.0,      // -3.0 .. +6.0
    fov: 42,             // 30 .. 68 (42 = Auto default)
    moveSpeed: 1.0,      // 0.50 .. 2.50

    // Learn & HUD
    speechRate: 1.0,     // 0.65 .. 1.25
    signStage: 'auto',   // 'auto' | '0' | '1' | '2'
    listenFirst: false,  // boolean
    showPerfHud: false   // boolean
  };

  var RANGES = {
    bloom: [0, 1.8],
    tiltShift: [0, 1.0],
    saturation: [0.5, 1.6],
    contrast: [0.75, 1.35],
    vignette: [0, 0.65],
    sunIntensity: [0.2, 2.0],
    ambientIntensity: [0.2, 2.0],
    fogDensity: [0, 2.5],
    camDist: [0.6, 1.8],
    camHeight: [-3.0, 6.0],
    fov: [30, 68],
    moveSpeed: [0.5, 2.5],
    speechRate: [0.65, 1.25]
  };

  var ENUMS = {
    postFx: ['auto', 'on', 'off'],
    weather: ['auto', 'morning', 'sunset', 'rain', 'starlight', 'aurora'],
    quality: ['auto', '0', '1', '2', '3'],
    signStage: ['auto', '0', '1', '2']
  };

  var cfg = Object.assign({}, DEFAULTS);
  var drawerEl = null;
  var perfHudEl = null;
  var activeTab = 'look';
  var lastHudAt = 0;
  var lastAppliedWeather = null;
  var lastAppliedQuality = null;
  var isPostCustom = false;

  function clampNum(k, v){
    var r = RANGES[k];
    var n = Number(v);
    if(!isFinite(n)) return DEFAULTS[k];
    if(!r) return n;
    return Math.max(r[0], Math.min(r[1], n));
  }

  function sanitizeKey(k, v){
    if(k in RANGES) return +clampNum(k, v).toFixed(3);
    if(k in ENUMS){
      var s = String(v);
      return ENUMS[k].indexOf(s) >= 0 ? s : DEFAULTS[k];
    }
    if(typeof DEFAULTS[k] === 'boolean') return !!v;
    return v;
  }

  function load(){
    cfg = Object.assign({}, DEFAULTS);
    try {
      var raw = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
      if(raw){
        var parsed = JSON.parse(raw);
        if(parsed && typeof parsed === 'object'){
          Object.keys(DEFAULTS).forEach(function(k){
            if(k in parsed) cfg[k] = sanitizeKey(k, parsed[k]);
          });
        }
      }
    } catch(_e){}
    isPostCustom = checkPostCustomized();
  }

  function save(){
    try {
      if(typeof localStorage !== 'undefined'){
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
      }
    } catch(_e){}
  }

  function checkPostCustomized(){
    return cfg.postFx !== DEFAULTS.postFx ||
      Math.abs(cfg.bloom - DEFAULTS.bloom) > 0.005 ||
      Math.abs(cfg.tiltShift - DEFAULTS.tiltShift) > 0.005 ||
      Math.abs(cfg.saturation - DEFAULTS.saturation) > 0.005 ||
      Math.abs(cfg.contrast - DEFAULTS.contrast) > 0.005 ||
      Math.abs(cfg.vignette - DEFAULTS.vignette) > 0.005;
  }

  function get(){
    return Object.assign({}, cfg);
  }

  function activeView(){
    return (typeof R3 !== 'undefined' && R3 && R3.view && !R3.view.disposed) ? R3.view : null;
  }

  function applySideEffects(k, v){
    var view = activeView();
    if(k === 'weather' && v !== 'auto'){
      lastAppliedWeather = v;
      try {
        if(window.WorldState && WorldState.setLighthouseWeather) WorldState.setLighthouseWeather(v);
        if(view && window.JamboreeVisuals && JamboreeVisuals.setWeather) JamboreeVisuals.setWeather(view, v);
      } catch(_e){}
    }
    if(k === 'quality'){
      lastAppliedQuality = v;
      try {
        if(v === 'auto'){
          if(typeof localStorage !== 'undefined') localStorage.removeItem('cc-3dq-lock');
        } else {
          var qn = parseInt(v, 10);
          if(isFinite(qn)){
            if(typeof localStorage !== 'undefined') localStorage.setItem('cc-3dq-lock', '1');
            if(view && typeof reef3dQSet === 'function') reef3dQSet(view, qn, performance.now());
          }
        }
      } catch(_e){}
    }
    if(k === 'speechRate'){
      try {
        if(typeof setPref === 'function') setPref('cc-voice-speed', String(v));
        else if(typeof localStorage !== 'undefined') localStorage.setItem('cc-voice-speed', String(v));
      } catch(_e){}
    }
    if(k === 'signStage'){
      try {
        if(view && window.WorldSigns && typeof WorldSigns.refreshAtlas === 'function'){
          WorldSigns.refreshAtlas(view);
        }
      } catch(_e){}
    }
    if(k === 'listenFirst'){
      try {
        if(typeof localStorage !== 'undefined') localStorage.setItem('cc-listen-first', v ? '1' : '0');
        if(typeof S !== 'undefined' && S && S.settings) S.settings.listenFirst = !!v;
      } catch(_e){}
    }
    if(k === 'showPerfHud'){
      syncPerfHud();
    }
    if(k === 'postFx' || k === 'bloom' || k === 'tiltShift' || k === 'saturation' || k === 'contrast' || k === 'vignette'){
      isPostCustom = checkPostCustomized();
      if(!isPostCustom && view && view.post && typeof view.post.look === 'function'){
        try { view.post.look(!!view.night); } catch(_e){}
      }
    }
  }

  function set(keyOrObj, val){
    if(keyOrObj && typeof keyOrObj === 'object'){
      Object.keys(keyOrObj).forEach(function(k){
        if(k in DEFAULTS){
          cfg[k] = sanitizeKey(k, keyOrObj[k]);
          applySideEffects(k, cfg[k]);
        }
      });
    } else if(typeof keyOrObj === 'string' && keyOrObj in DEFAULTS){
      cfg[keyOrObj] = sanitizeKey(keyOrObj, val);
      applySideEffects(keyOrObj, cfg[keyOrObj]);
    } else {
      return get();
    }
    save();
    if(drawerEl) syncDrawerValues();
    return get();
  }

  function reset(){
    cfg = Object.assign({}, DEFAULTS);
    isPostCustom = false;
    lastAppliedWeather = null;
    lastAppliedQuality = null;
    try {
      if(typeof localStorage !== 'undefined'){
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem('cc-3dq-lock');
        localStorage.setItem('cc-listen-first', '0');
      }
      if(typeof setPref === 'function') setPref('cc-voice-speed', '1');
    } catch(_e){}
    var view = activeView();
    if(view){
      restoreViewBases(view);
      if(view.post && typeof view.post.look === 'function'){
        try { view.post.look(!!view.night); } catch(_e){}
      }
      if(window.WorldSigns && typeof WorldSigns.refreshAtlas === 'function'){
        try { WorldSigns.refreshAtlas(view); } catch(_e){}
      }
    }
    syncPerfHud();
    if(drawerEl) renderDrawerBody();
    return get();
  }

  function restoreViewBases(view){
    if(!view) return;
    if(view._tsLights){
      view._tsLights.forEach(function(l){
        if(l && l.userData && typeof l.userData._tsBaseInt === 'number'){
          l.intensity = l.userData._tsBaseInt;
        }
      });
    }
    if(view.scene && view.scene.fog && view._tsBaseFog){
      view.scene.fog.near = view._tsBaseFog.near;
      view.scene.fog.far = view._tsBaseFog.far;
    }
    if(view.cam && view._tsFovOverridden){
      view._tsFovOverridden = false;
      view._sizeDirty = true;
    }
  }

  function collectLights(view){
    if(view._tsLights && view._tsLightsScene === view.scene) return view._tsLights;
    var list = [];
    if(view.scene && typeof view.scene.traverse === 'function'){
      view.scene.traverse(function(o){
        if(o && (o.isDirectionalLight || o.isHemisphereLight)){
          if(!o.userData) o.userData = {};
          if(typeof o.userData._tsBaseInt !== 'number') o.userData._tsBaseInt = o.intensity;
          list.push(o);
        }
      });
    } else if(view.sun){
      if(!view.sun.userData) view.sun.userData = {};
      if(typeof view.sun.userData._tsBaseInt !== 'number') view.sun.userData._tsBaseInt = view.sun.intensity;
      list.push(view.sun);
    }
    view._tsLights = list;
    view._tsLightsScene = view.scene;
    return list;
  }

  // Called in board.js right before rendering (and after board.js resets view.post.tilt)
  function applyFrame(view, now, dt){
    if(!view || view.disposed) return;

    // 1) Sync persisted weather/quality once per mounted view
    if(cfg.weather !== 'auto' && view._tsWeatherSynced !== cfg.weather){
      view._tsWeatherSynced = cfg.weather;
      try {
        if(window.JamboreeVisuals && JamboreeVisuals.setWeather) JamboreeVisuals.setWeather(view, cfg.weather);
      } catch(_e){}
    }
    if(cfg.quality !== 'auto' && view._tsQualitySynced !== cfg.quality){
      view._tsQualitySynced = cfg.quality;
      var qv = parseInt(cfg.quality, 10);
      if(isFinite(qv) && typeof R3 !== 'undefined' && R3.q !== qv && typeof reef3dQSet === 'function'){
        try { reef3dQSet(view, qv, now || performance.now()); } catch(_e){}
      }
    }

    // 2) Lights (Directional + Hemisphere multipliers)
    var lights = collectLights(view);
    var sunK = cfg.sunIntensity;
    var ambK = cfg.ambientIntensity;
    for(var i = 0; i < lights.length; i++){
      var l = lights[i];
      if(!l || !l.userData || typeof l.userData._tsBaseInt !== 'number') continue;
      if(l.isDirectionalLight) l.intensity = l.userData._tsBaseInt * sunK;
      else if(l.isHemisphereLight) l.intensity = l.userData._tsBaseInt * ambK;
    }

    // 3) Linear Fog density multiplier (skip if OpenWorld actively owns fog blending — OpenWorld reads cfg.fogDensity directly)
    var owActive = !!(window.OpenWorld && typeof OpenWorld.isEnabled === 'function' && OpenWorld.isEnabled());
    if(!owActive && view.scene && view.scene.fog && typeof view.scene.fog.near === 'number' && typeof view.scene.fog.far === 'number'){
      if(!view._tsBaseFog){
        view._tsBaseFog = { near: view.scene.fog.near, far: view.scene.fog.far };
      }
      var fd = cfg.fogDensity;
      if(Math.abs(fd - 1.0) > 0.005){
        if(fd <= 0.05){
          view.scene.fog.near = 900;
          view.scene.fog.far = 2200;
        } else {
          view.scene.fog.near = Math.max(4, view._tsBaseFog.near / fd);
          view.scene.fog.far = Math.max(view.scene.fog.near + 14, view._tsBaseFog.far / fd);
        }
      } else if(view._tsFogWasCustom){
        view.scene.fog.near = view._tsBaseFog.near;
        view.scene.fog.far = view._tsBaseFog.far;
      }
      view._tsFogWasCustom = Math.abs(fd - 1.0) > 0.005;
    }

    // 4) Camera Distance, Height & FOV (skip during pinned test cams or interior encounters)
    var inInt = !!(view.encounter && view.encounter.interior);
    if(view.cam && !view.camPin && !inInt){
      var distCustom = Math.abs(cfg.camDist - 1.0) > 0.005;
      var heightCustom = Math.abs(cfg.camHeight) > 0.01;
      if(distCustom || heightCustom){
        var lookTarget = view.camLook || (view.guide ? view.guide.position : null);
        if(lookTarget && typeof view.cam.position.sub === 'function'){
          var dx = view.cam.position.x - lookTarget.x;
          var dy = view.cam.position.y - lookTarget.y;
          var dz = view.cam.position.z - lookTarget.z;
          view.cam.position.set(
            lookTarget.x + dx * cfg.camDist,
            Math.max(1.2, lookTarget.y + dy * cfg.camDist + cfg.camHeight),
            lookTarget.z + dz * cfg.camDist
          );
          if(typeof view.cam.lookAt === 'function') view.cam.lookAt(lookTarget);
        }
      }
      if(Math.abs(cfg.fov - DEFAULTS.fov) > 0.2){
        if(Math.abs(view.cam.fov - cfg.fov) > 0.05){
          view.cam.fov = cfg.fov;
          if(typeof view.cam.updateProjectionMatrix === 'function') view.cam.updateProjectionMatrix();
        }
        view._tsFovOverridden = true;
      } else if(view._tsFovOverridden){
        view._tsFovOverridden = false;
        view._sizeDirty = true;
      }
    }

    // 5) Post-FX toggle & uniform overrides
    if(view.post){
      if(cfg.postFx === 'on') view.post.on = true;
      else if(cfg.postFx === 'off') view.post.on = false;

      if(isPostCustom && view.post.U){
        var U = view.post.U;
        if(U.bloomK) U.bloomK.value = cfg.bloom;
        if(U.sat) U.sat.value = cfg.saturation;
        if(U.contrast) U.contrast.value = cfg.contrast;
        if(U.vig) U.vig.value = cfg.vignette;
        if(cfg.tiltShift > 0.005){
          view.post.tilt = cfg.tiltShift * 1.4;
          view.post.band = Math.max(0.18, 0.50 - cfg.tiltShift * 0.24);
          if(U.tiltK) U.tiltK.value = view.post.tilt;
        }
      }
    }

    // 6) Live Telemetry Readout (throttled ~4Hz)
    var tNow = now || (typeof performance !== 'undefined' ? performance.now() : Date.now());
    if(tNow - lastHudAt > 250){
      lastHudAt = tNow;
      updateTelemetry(view);
    }
  }

  function readTelemetry(view){
    var info = view && view.renderer && view.renderer.info && view.renderer.info.render;
    var perf = window.__ccPerf || {};
    var calls = info ? info.calls : (perf.calls || 0);
    var tris = info ? info.triangles : (perf.tris || 0);
    var fps = (view && view.fps) || perf.fps || 60;
    var q = (typeof R3 !== 'undefined' && typeof R3.q === 'number') ? R3.q : (perf.q || 0);
    var zone = 'Coral Cove';
    if(window.OpenWorld && typeof OpenWorld.isEnabled === 'function' && OpenWorld.isEnabled() && typeof OpenWorld.getState === 'function'){
      var ost = OpenWorld.getState();
      zone = 'Open Sea · ' + (ost.nearestName || 'Coral Cove');
    } else if(view && view.region && view.region.name){
      zone = view.region.name;
    }
    return { fps: fps, calls: calls, tris: tris, q: q, zone: zone };
  }

  function formatTris(n){
    if(n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
    if(n >= 1000) return Math.round(n / 1000) + 'k';
    return String(n);
  }

  function updateTelemetry(view){
    var m = readTelemetry(view);
    var budgetCap = (m.q >= 2) ? 90 : 220;
    var budgetOk = m.calls <= budgetCap;
    var summary = m.fps + 'fps · ' + m.calls + 'drw · ' + formatTris(m.tris) + ' · Q' + m.q;
    if(drawerEl){
      var el = drawerEl.querySelector('[data-ts-stats]');
      if(el){
        el.textContent = summary + ' · ' + m.zone;
        el.classList.toggle('warn', !budgetOk);
      }
    }
    if(perfHudEl){
      perfHudEl.textContent = m.fps + ' fps · ' + m.calls + ' draws · ' + formatTris(m.tris) + ' tris · Q' + m.q;
      perfHudEl.classList.toggle('warn', !budgetOk);
    }
  }

  function syncPerfHud(){
    if(typeof document === 'undefined' || !document.body) return;
    if(cfg.showPerfHud){
      if(!perfHudEl){
        perfHudEl = document.createElement('button');
        perfHudEl.type = 'button';
        perfHudEl.className = 'ts-perf-pill';
        perfHudEl.setAttribute('aria-label', 'Performance metrics — click to open Tuning Studio');
        perfHudEl.textContent = '60 fps · -- draws';
        perfHudEl.addEventListener('click', function(){ toggle(); });
        document.body.appendChild(perfHudEl);
      }
      updateTelemetry(activeView());
    } else if(perfHudEl){
      perfHudEl.remove();
      perfHudEl = null;
    }
  }

  function escHtml(s){
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function sliderRow(key, label, min, max, step, fmt){
    var v = cfg[key];
    var txt = fmt ? fmt(v) : String(v);
    return '<label class="ts-row">' +
      '<span class="ts-lbl">' + escHtml(label) + '</span>' +
      '<input class="ts-range" type="range" data-ts-k="' + key + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + v + '">' +
      '<output class="ts-val" data-ts-v="' + key + '">' + escHtml(txt) + '</output>' +
    '</label>';
  }

  function pillsRow(key, label, options){
    var cur = String(cfg[key]);
    var btns = options.map(function(o){
      var on = String(o[0]) === cur;
      return '<button type="button" class="ts-pill' + (on ? ' on' : '') + '" data-ts-pill="' + key + '" data-ts-val="' + escHtml(o[0]) + '">' + escHtml(o[1]) + '</button>';
    }).join('');
    return '<div class="ts-row ts-row-pills"><span class="ts-lbl">' + escHtml(label) + '</span><div class="ts-pills">' + btns + '</div></div>';
  }

  function toggleRow(action, label, isOn, subText){
    return '<div class="ts-row ts-row-toggle">' +
      '<span class="ts-lbl">' + escHtml(label) + (subText ? ' <small>' + escHtml(subText) + '</small>' : '') + '</span>' +
      '<button type="button" class="ts-toggle' + (isOn ? ' on' : '') + '" data-ts-act="' + action + '" aria-pressed="' + (isOn ? 'true' : 'false') + '">' + (isOn ? 'ON' : 'OFF') + '</button>' +
    '</div>';
  }

  function formatVal(k, v){
    if(k === 'fov') return Math.abs(v - 42) < 0.2 ? 'Auto' : Math.round(v) + '°';
    if(k === 'camHeight') return (v >= 0 ? '+' : '') + v.toFixed(1) + 'u';
    if(k === 'camDist' || k === 'sunIntensity' || k === 'ambientIntensity' || k === 'fogDensity' || k === 'moveSpeed' || k === 'speechRate') return v.toFixed(2) + '×';
    return v.toFixed(2);
  }

  function buildTabHtml(tab){
    if(tab === 'look'){
      return pillsRow('postFx', 'Post-FX', [['auto', 'Auto'], ['on', 'On'], ['off', 'Off']]) +
        sliderRow('bloom', 'Bloom Glow', 0, 1.8, 0.04, function(v){ return formatVal('bloom', v); }) +
        sliderRow('tiltShift', 'Tilt-Shift', 0, 1.0, 0.05, function(v){ return formatVal('tiltShift', v); }) +
        sliderRow('saturation', 'Saturation', 0.5, 1.6, 0.02, function(v){ return formatVal('saturation', v); }) +
        sliderRow('contrast', 'Contrast', 0.75, 1.35, 0.02, function(v){ return formatVal('contrast', v); }) +
        sliderRow('vignette', 'Vignette', 0, 0.65, 0.02, function(v){ return formatVal('vignette', v); });
    }
    if(tab === 'world'){
      var isNight = typeof reefNight === 'function' ? !!reefNight() : !!(activeView() && activeView().night);
      return toggleRow('daynight', 'Time of Day', isNight, isNight ? 'Night' : 'Day') +
        pillsRow('weather', 'Weather', [['auto', 'Auto'], ['morning', 'Sun'], ['sunset', 'Dusk'], ['rain', 'Rain'], ['aurora', 'Aurora']]) +
        sliderRow('sunIntensity', 'Sun Light', 0.2, 2.0, 0.05, function(v){ return formatVal('sunIntensity', v); }) +
        sliderRow('ambientIntensity', 'Ambient', 0.2, 2.0, 0.05, function(v){ return formatVal('ambientIntensity', v); }) +
        sliderRow('fogDensity', 'Fog Mist', 0, 2.5, 0.05, function(v){ return formatVal('fogDensity', v); }) +
        pillsRow('quality', 'Quality Tier', [['auto', 'Auto'], ['0', 'Q0'], ['1', 'Q1'], ['2', 'Q2'], ['3', 'Q3']]);
    }
    if(tab === 'camera'){
      var calmOn = typeof reefCalm === 'function' ? !!reefCalm() : false;
      var owReady = !!(window.OpenWorld && typeof OpenWorld.setEnabled === 'function');
      var owOn = owReady && typeof OpenWorld.isEnabled === 'function' && !!OpenWorld.isEnabled();
      return sliderRow('camDist', 'Camera Zoom', 0.6, 1.8, 0.04, function(v){ return formatVal('camDist', v); }) +
        sliderRow('camHeight', 'Cam Height', -3.0, 6.0, 0.2, function(v){ return formatVal('camHeight', v); }) +
        sliderRow('fov', 'Field of View', 30, 68, 1, function(v){ return formatVal('fov', v); }) +
        sliderRow('moveSpeed', 'Swim Speed', 0.5, 2.5, 0.05, function(v){ return formatVal('moveSpeed', v); }) +
        toggleRow('calm', 'Calm Motion', calmOn) +
        toggleRow('openworld', 'Open-World Sea', owOn, owReady ? (owOn ? 'Free Swim' : '8 Islands') : 'Soon');
    }
    // Learn tab
    return sliderRow('speechRate', 'Korean Speed', 0.65, 1.25, 0.05, function(v){ return formatVal('speechRate', v); }) +
      pillsRow('signStage', 'Living Signs', [['auto', 'Auto'], ['0', 'EN'], ['1', 'Mix'], ['2', '한국어']]) +
      toggleRow('listenFirst', 'Listen-First', !!cfg.listenFirst, 'Audio before text') +
      toggleRow('perfHud', 'FPS & Draws Pill', !!cfg.showPerfHud, 'Always visible');
  }

  function renderDrawerBody(){
    if(!drawerEl) return;
    drawerEl.querySelectorAll('[data-ts-tab]').forEach(function(b){
      var on = b.getAttribute('data-ts-tab') === activeTab;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    var body = drawerEl.querySelector('[data-ts-body]');
    if(body) body.innerHTML = buildTabHtml(activeTab);
    updateTelemetry(activeView());
  }

  function syncDrawerValues(){
    if(!drawerEl) return;
    Object.keys(RANGES).forEach(function(k){
      var inp = drawerEl.querySelector('input[data-ts-k="' + k + '"]');
      var out = drawerEl.querySelector('output[data-ts-v="' + k + '"]');
      if(inp) inp.value = String(cfg[k]);
      if(out) out.textContent = formatVal(k, cfg[k]);
    });
    Object.keys(ENUMS).forEach(function(k){
      drawerEl.querySelectorAll('button[data-ts-pill="' + k + '"]').forEach(function(b){
        b.classList.toggle('on', b.getAttribute('data-ts-val') === String(cfg[k]));
      });
    });
  }

  function handleAction(act){
    if(act === 'daynight'){
      var isNight = typeof reefNight === 'function' ? !!reefNight() : !!(activeView() && activeView().night);
      try {
        if(typeof setThemeMode === 'function') setThemeMode(isNight ? 'light' : 'dark', true);
        else {
          var btn = document.querySelector('[data-r3-theme]');
          if(btn) btn.click();
        }
      } catch(_e){}
      setTimeout(renderDrawerBody, 120);
    } else if(act === 'calm'){
      if(typeof S !== 'undefined' && S){
        if(!S.settings) S.settings = {};
        S.settings.calmMotion = !S.settings.calmMotion;
        try { if(typeof save === 'function') save(); } catch(_e){}
        try { if(typeof reefSyncBody === 'function') reefSyncBody(); } catch(_e){}
      }
      renderDrawerBody();
    } else if(act === 'openworld'){
      if(window.OpenWorld && typeof OpenWorld.setEnabled === 'function'){
        var next = !(typeof OpenWorld.isEnabled === 'function' && OpenWorld.isEnabled());
        OpenWorld.setEnabled(next, activeView());
        renderDrawerBody();
      }
    } else if(act === 'listenFirst'){
      set('listenFirst', !cfg.listenFirst);
      renderDrawerBody();
    } else if(act === 'perfHud'){
      set('showPerfHud', !cfg.showPerfHud);
      renderDrawerBody();
    }
  }

  function exportJSON(){
    return JSON.stringify(cfg, null, 2);
  }

  function open(tab){
    if(tab && ['look', 'world', 'camera', 'learn'].indexOf(tab) >= 0) activeTab = tab;
    if(typeof document === 'undefined' || !document.body) return;
    if(drawerEl){
      renderDrawerBody();
      return;
    }
    var el = document.createElement('aside');
    el.className = 'ts-drawer';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', 'Live Tuning Studio');
    el.innerHTML =
      '<div class="ts-head">' +
        '<div class="ts-title"><b>Tuning Studio</b><span class="ts-stats" data-ts-stats>60 fps · -- draws</span></div>' +
        '<button type="button" class="ts-close" data-ts-close aria-label="Close Tuning Studio">✕</button>' +
      '</div>' +
      '<div class="ts-tabs" role="tablist">' +
        '<button type="button" class="ts-tab" role="tab" data-ts-tab="look">Look</button>' +
        '<button type="button" class="ts-tab" role="tab" data-ts-tab="world">World</button>' +
        '<button type="button" class="ts-tab" role="tab" data-ts-tab="camera">Camera</button>' +
        '<button type="button" class="ts-tab" role="tab" data-ts-tab="learn">Learn</button>' +
      '</div>' +
      '<div class="ts-body" data-ts-body></div>' +
      '<div class="ts-foot">' +
        '<button type="button" class="ts-btn" data-ts-reset>Reset Defaults</button>' +
        '<button type="button" class="ts-btn main" data-ts-copy>Copy JSON</button>' +
      '</div>';

    el.addEventListener('input', function(ev){
      var inp = ev.target && ev.target.closest('input[data-ts-k]');
      if(!inp) return;
      var k = inp.getAttribute('data-ts-k');
      set(k, parseFloat(inp.value));
    });

    el.addEventListener('click', function(ev){
      var t = ev.target;
      if(!t) return;
      if(t.closest('[data-ts-close]')){ close(); return; }
      var tabBtn = t.closest('[data-ts-tab]');
      if(tabBtn){
        activeTab = tabBtn.getAttribute('data-ts-tab') || 'look';
        renderDrawerBody();
        return;
      }
      var pill = t.closest('[data-ts-pill]');
      if(pill){
        set(pill.getAttribute('data-ts-pill'), pill.getAttribute('data-ts-val'));
        return;
      }
      var act = t.closest('[data-ts-act]');
      if(act){
        handleAction(act.getAttribute('data-ts-act'));
        return;
      }
      if(t.closest('[data-ts-reset]')){
        reset();
        return;
      }
      var copyBtn = t.closest('[data-ts-copy]');
      if(copyBtn){
        var txt = exportJSON();
        try {
          if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt);
        } catch(_e){}
        copyBtn.textContent = 'Copied!';
        setTimeout(function(){ if(copyBtn) copyBtn.textContent = 'Copy JSON'; }, 1200);
      }
    });

    document.body.appendChild(el);
    drawerEl = el;
    renderDrawerBody();
  }

  function close(){
    if(drawerEl){
      drawerEl.remove();
      drawerEl = null;
    }
  }

  function toggle(tab){
    if(drawerEl) close();
    else open(tab);
  }

  function isOpen(){
    return !!drawerEl;
  }

  // Global backquote (`) shortcut to toggle Live Tuning Studio quickly
  if(typeof window !== 'undefined' && typeof window.addEventListener === 'function'){
    window.addEventListener('keydown', function(ev){
      if(ev.key !== '`' || ev.ctrlKey || ev.metaKey || ev.altKey) return;
      var tag = ev.target && ev.target.tagName ? ev.target.tagName.toLowerCase() : '';
      if(tag === 'input' || tag === 'textarea' || tag === 'select' || (ev.target && ev.target.isContentEditable)) return;
      ev.preventDefault();
      toggle();
    });
  }

  load();
  if(typeof document !== 'undefined'){
    if(document.readyState === 'loading'){
      document.addEventListener('DOMContentLoaded', syncPerfHud);
    } else {
      syncPerfHud();
    }
  }

  window.TuningStudio = {
    DEFAULTS: DEFAULTS,
    get: get,
    set: set,
    reset: reset,
    open: open,
    close: close,
    toggle: toggle,
    isOpen: isOpen,
    applyFrame: applyFrame,
    exportJSON: exportJSON,
    syncPerfHud: syncPerfHud
  };
})();
