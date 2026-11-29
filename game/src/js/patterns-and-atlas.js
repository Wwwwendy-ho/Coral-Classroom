/* ============================================================================
   patterns-and-atlas.js — M13 Pattern Pier 2.0 (40 A2-B1 Patterns + 12 Real-World
   Korean Simulations) & M14 Reef Mastery Atlas + Safe JSON Backup/Restore.
   Exposes window.PatternStudio and window.ReefAtlas.
   ============================================================================ */
(function(){
  'use strict';

  var root = typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this);
  var activeModal = null;
  var MAX_BACKUP_BYTES = 512 * 1024;
  var FORBIDDEN_KEYS = ['cc-gate-lock', 'pin', 'password'];

  function escHtml(s){
    return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function renderKo(ko, gloss){
    if(root.WorldWords && typeof root.WorldWords.render === 'function'){
      return root.WorldWords.render(ko, gloss || '');
    }
    return '<span>' + escHtml(ko) + '</span>';
  }

  function speakKo(ko){
    if(!ko) return;
    if(typeof S !== 'undefined' && S && S.muted) return;
    if(typeof reefSoundOn === 'function' && !reefSoundOn()) return;
    if(typeof Speech !== 'undefined' && Speech && typeof Speech.speak === 'function'){
      try { Speech.speak(ko); } catch(e){}
    }
  }

  function recordFsrs(ko, ok, mode){
    if(!ko || !/[가-힣]/.test(ko)) return;
    if(typeof Learner !== 'undefined' && Learner && typeof Learner.record === 'function'){
      try { Learner.record(ko, 'use', ok ? 'good' : 'again', { mode: mode || 'pattern-studio' }); } catch(e){}
    }
  }

  function closeModal(){
    if(activeModal && activeModal.parentNode){
      activeModal.parentNode.removeChild(activeModal);
    }
    activeModal = null;
  }

  function createModal(label){
    if(typeof document === 'undefined' || !document.body) return null;
    closeModal();
    var el = document.createElement('div');
    el.className = 'pa-modal';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', label || 'Studio');
    el.innerHTML = '<div class="pa-card"></div>';
    el.addEventListener('pointerdown', function(e){ e.stopPropagation(); });
    el.addEventListener('click', function(e){
      e.stopPropagation();
      if(e.target === el) closeModal();
    });
    el.addEventListener('keydown', function(e){
      if(e.key === 'Escape'){ e.preventDefault(); closeModal(); }
    });
    document.body.appendChild(el);
    activeModal = el;
    return el;
  }

  function isCompact(){
    return typeof innerWidth === 'number' && innerWidth < 640;
  }

  /* ---- 1. M13 Pattern Pier 2.0 (40 A2-B1 Patterns) ---- */
  function openA2B1(){
    var modal = createModal('40 A2-B1 Grammar Patterns');
    if(!modal) return null;
    var all = Array.isArray(root.PATTERNS_A2B1) ? root.PATTERNS_A2B1 : [];
    var filter = 'All';
    var page = 0;
    var activePat = null;
    var fb = '';

    function render(){
      var card = modal.querySelector('.pa-card');
      if(!card) return;
      var head = '<div class="rf-head">' +
        '<div><h3>📘 A2–B1 Pattern Pier (' + all.length + ')</h3><small class="rf-sub">Tap Korean words to save · Zero-scroll pages</small></div>' +
        '<button type="button" class="rf-close" data-pa-close aria-label="Close">✕</button>' +
      '</div>';

      var body = '';
      if(activePat){
        var p = activePat;
        var ex = (p.examples && p.examples[0]) || null;
        var q = p.quiz;
        body = '<div class="rf-quiz">' +
          '<div class="rf-quiz-head"><span><b lang="ko">' + escHtml(p.ko) + '</b> · ' + escHtml(p.en) + '</span><span class="rf-pill">' + escHtml(p.level) + '</span></div>' +
          '<p style="margin:0;font-size:.80rem;color:#4f3c26">' + escHtml(p.explain) + '</p>' +
          (ex ? '<div class="rf-ko-box"><div class="rf-choice-ko">' + renderKo(ex.ko, ex.w) + '<small style="display:block;width:100%;color:#6b5539;font-size:.72rem">' + escHtml(ex.en) + '</small></div>' +
            '<button type="button" class="rf-say" data-pa-say="' + escHtml(ex.ko) + '" aria-label="Listen">🔊</button></div>' : '') +
          (q ? '<div style="font-size:.80rem;font-weight:800;color:#135d63">' + escHtml(q.prompt) + '</div>' : '') +
          (fb ? '<div class="rf-fb">' + escHtml(fb) + '</div>' : '') +
          (q ? '<div class="rf-choices">' + q.choices.map(function(ch, ci){
            return '<div class="rf-choice"><div class="rf-choice-ko"><span lang="ko">' + escHtml(ch) + '</span></div>' +
              '<button type="button" class="rf-btn main rf-choice-pick" data-pa-qpick="' + ci + '">Choose</button></div>';
          }).join('') + '</div>' : '') +
          '<div class="rf-foot"><button type="button" class="rf-btn" data-pa-back>‹ All Patterns</button></div>' +
        '</div>';
      } else {
        var list = filter === 'All' ? all : all.filter(function(x){ return x.level === filter; });
        var per = isCompact() ? 4 : 6;
        var pages = Math.max(1, Math.ceil(list.length / per));
        if(page >= pages) page = 0;
        var slice = list.slice(page * per, (page + 1) * per);

        body = '<div class="rf-tabs">' + ['All', 'A2', 'B1'].map(function(lv){
          return '<button type="button" class="rf-tab' + (filter === lv ? ' on' : '') + '" data-pa-lv="' + lv + '">' + lv + '</button>';
        }).join('') + '</div>' +
        '<div class="pa-grid">' + slice.map(function(x){
          return '<div class="rf-item">' +
            '<div class="rf-item-top"><b lang="ko">' + escHtml(x.ko) + '</b><span class="rf-badge">' + escHtml(x.level) + '</span></div>' +
            '<div class="rf-item-sub">' + escHtml(x.en) + '</div>' +
            '<button type="button" class="rf-btn main" data-pa-open="' + escHtml(x.id) + '">Practice</button>' +
          '</div>';
        }).join('') + '</div>' +
        '<div class="rf-pager">' +
          '<button type="button" class="rf-btn" data-pa-pg="-1"' + (page <= 0 ? ' disabled' : '') + '>‹ Prev</button>' +
          '<span>Page ' + (page + 1) + ' / ' + pages + '</span>' +
          '<button type="button" class="rf-btn" data-pa-pg="1"' + (page >= pages - 1 ? ' disabled' : '') + '>Next ›</button>' +
        '</div>';
      }
      card.innerHTML = head + body;
    }

    modal.addEventListener('click', function(e){
      if(e.target.closest('[data-pa-close]')){ closeModal(); return; }
      var lv = e.target.closest('[data-pa-lv]');
      if(lv){ filter = lv.dataset.paLv; page = 0; render(); return; }
      var pg = e.target.closest('[data-pa-pg]');
      if(pg){ page += parseInt(pg.dataset.paPg, 10); render(); return; }
      var op = e.target.closest('[data-pa-open]');
      if(op){
        activePat = all.find(function(x){ return x.id === op.dataset.paOpen; }) || null;
        fb = ''; render(); return;
      }
      if(e.target.closest('[data-pa-back]')){ activePat = null; fb = ''; render(); return; }
      var say = e.target.closest('[data-pa-say]');
      if(say){ speakKo(say.dataset.paSay); return; }
      var qpick = e.target.closest('[data-pa-qpick]');
      if(qpick && activePat && activePat.quiz){
        var idx = parseInt(qpick.dataset.paQpick, 10);
        var ok = idx === activePat.quiz.answer;
        recordFsrs(activePat.quiz.choices[activePat.quiz.answer], ok, 'a2b1-pattern');
        fb = (ok ? '✓ Correct! ' : '✗ Try again: ') + (activePat.quiz.why || '');
        render();
      }
    });

    render();
    return modal;
  }

  /* ---- 2. M13 Real-World Korean Simulator (12 Kiosks, Menus, Signs & Chats) ---- */
  function openRealWorldSim(){
    var modal = createModal('Real-World Korean Simulator');
    if(!modal) return null;
    var all = Array.isArray(root.REALWORLD_SIM_DATA) ? root.REALWORLD_SIM_DATA : [];
    var cat = 'all';
    var idx = 0;
    var fb = '';

    function filtered(){
      return cat === 'all' ? all : all.filter(function(s){ return s.category === cat; });
    }

    function render(){
      var card = modal.querySelector('.pa-card');
      if(!card) return;
      var list = filtered();
      if(idx >= list.length) idx = 0;
      var sim = list[idx] || all[0];

      var head = '<div class="rf-head">' +
        '<div><h3>📱 Real-World Korean Sim</h3><small class="rf-sub">Kiosks, menus, signs &amp; KakaoTalk</small></div>' +
        '<button type="button" class="rf-close" data-pa-close aria-label="Close">✕</button>' +
      '</div>';

      var tabs = '<div class="pa-tabs4">' +
        [['all', 'All'], ['kiosk', 'Kiosk'], ['menu', 'Menu'], ['sign', 'Signs'], ['chat', 'Chat']].map(function(t){
          return '<button type="button" class="rf-tab' + (cat === t[0] ? ' on' : '') + '" data-sim-cat="' + t[0] + '">' + t[1] + '</button>';
        }).join('') +
      '</div>';

      var body = '';
      if(sim){
        var linesHtml = (sim.lines || []).slice(0, 2).map(function(l){
          return '<div class="rf-ko-box"><div class="rf-choice-ko">' + renderKo(l.ko, l.w) +
            '<small style="display:block;width:100%;color:#6b5539;font-size:.71rem">' + escHtml(l.en) + '</small></div>' +
            '<button type="button" class="rf-say" data-pa-say="' + escHtml(l.ko) + '" aria-label="Listen">🔊</button></div>';
        }).join('');

        var task = sim.task;
        var choicesHtml = task ? '<div class="rf-choices">' + task.choices.map(function(ch, ci){
          return '<div class="rf-choice"><div class="rf-choice-ko"><span lang="ko">' + escHtml(ch[0]) + '</span></div>' +
            '<button type="button" class="rf-btn main rf-choice-pick" data-sim-pick="' + ci + '">Pick</button></div>';
        }).join('') + '</div>' : '';

        body = '<div class="rf-quiz-head"><span>' + escHtml(sim.title) + '</span><span class="rf-pill">' + (idx + 1) + '/' + list.length + '</span></div>' +
          linesHtml +
          (task ? '<div style="font-size:.80rem;font-weight:800;color:#135d63">' + escHtml(task.en) + '</div>' : '') +
          (fb ? '<div class="rf-fb">' + escHtml(fb) + '</div>' : '') +
          choicesHtml +
          '<div class="rf-pager">' +
            '<button type="button" class="rf-btn" data-sim-pg="-1"' + (idx <= 0 ? ' disabled' : '') + '>‹ Prev</button>' +
            '<span>' + escHtml(sim.titleKo || sim.category) + '</span>' +
            '<button type="button" class="rf-btn" data-sim-pg="1"' + (idx >= list.length - 1 ? ' disabled' : '') + '>Next ›</button>' +
          '</div>';
      }
      card.innerHTML = head + tabs + body;
    }

    modal.addEventListener('click', function(e){
      if(e.target.closest('[data-pa-close]')){ closeModal(); return; }
      var cBtn = e.target.closest('[data-sim-cat]');
      if(cBtn){ cat = cBtn.dataset.simCat; idx = 0; fb = ''; render(); return; }
      var pg = e.target.closest('[data-sim-pg]');
      if(pg){ idx = Math.max(0, idx + parseInt(pg.dataset.simPg, 10)); fb = ''; render(); return; }
      var say = e.target.closest('[data-pa-say]');
      if(say){ speakKo(say.dataset.paSay); return; }
      var pk = e.target.closest('[data-sim-pick]');
      if(pk){
        var list = filtered();
        var sim = list[idx] || all[0];
        if(sim && sim.task){
          var ci = parseInt(pk.dataset.simPick, 10);
          var ok = ci === sim.task.a;
          recordFsrs(sim.task.choices[sim.task.a][0], ok, 'realworld-sim');
          fb = (ok ? '✓ Correct! ' : '✗ Not quite: ') + (sim.task.why || '');
          render();
        }
      }
    });

    render();
    return modal;
  }

  /* ---- 3. M14 Reef Mastery Atlas & Safe JSON Backup/Restore ---- */
  function safeParseNoProto(rawStr){
    if(typeof rawStr !== 'string' || !rawStr || rawStr.length > MAX_BACKUP_BYTES) return null;
    try {
      return JSON.parse(rawStr, function(k, v){
        if(k === '__proto__' || k === 'constructor' || k === 'prototype') return undefined;
        return v;
      });
    } catch(e){
      return null;
    }
  }

  function hasForbiddenKey(obj, depth){
    if(!obj || typeof obj !== 'object' || (depth || 0) > 6) return false;
    var keys = Object.keys(obj);
    for(var i = 0; i < keys.length; i++){
      var k = keys[i];
      if(FORBIDDEN_KEYS.indexOf(k) >= 0) return true;
      if(typeof obj[k] === 'object' && obj[k] !== null && hasForbiddenKey(obj[k], (depth || 0) + 1)) return true;
    }
    return false;
  }

  function exportBackupJSON(){
    var ws = root.WorldState && typeof root.WorldState.get === 'function' ? root.WorldState.get() : null;
    var myWords = (typeof S !== 'undefined' && S && Array.isArray(S.myWords)) ? S.myWords.slice(0, 500) : [];
    var fest = (root.LanternFestival && typeof root.LanternFestival.getProgress === 'function') ? root.LanternFestival.getProgress() : {};
    var custom = (root.ContentImporter && typeof root.ContentImporter.listCustomStories === 'function') ? root.ContentImporter.listCustomStories() : [];
    var payload = {
      v: 2,
      exportedAt: new Date().toISOString(),
      worldState: ws,
      myWords: myWords,
      festivalChapters: fest,
      customStories: custom
    };
    return JSON.stringify(payload, null, 2);
  }

  function importBackupJSON(rawStr){
    if(typeof rawStr !== 'string' || !rawStr.trim()) return { ok: false, error: 'Empty backup payload.' };
    if(rawStr.length > MAX_BACKUP_BYTES) return { ok: false, error: 'Backup exceeds 512 KB safety limit.' };
    if(/"__proto__"\s*:|"constructor"\s*:|"prototype"\s*:/.test(rawStr)){
      return { ok: false, error: 'Rejected unsafe prototype key in backup.' };
    }
    var data = safeParseNoProto(rawStr);
    if(!data || typeof data !== 'object' || Array.isArray(data)) return { ok: false, error: 'Invalid backup JSON.' };
    if(data.v !== 1 && data.v !== 2) return { ok: false, error: 'Unsupported backup version.' };
    if(hasForbiddenKey(data, 0)) return { ok: false, error: 'Rejected forbidden lock/auth key in backup.' };

    var restored = [];
    if(data.worldState && typeof data.worldState === 'object' && root.WorldState){
      try {
        var pid = (typeof S !== 'undefined' && S && S.activeProfileId) ? String(S.activeProfileId) : 'default';
        if(typeof localStorage !== 'undefined' && localStorage){
          localStorage.setItem('cc-world-state:' + pid, JSON.stringify(data.worldState));
        }
        root.WorldState.resetForProfile(pid);
        restored.push('worldState');
      } catch(e){}
    }
    if(Array.isArray(data.myWords) && typeof S !== 'undefined' && S){
      S.myWords = data.myWords.filter(function(w){ return w && typeof w.ko === 'string'; }).slice(0, 500);
      restored.push('myWords');
    }
    if(data.festivalChapters && typeof data.festivalChapters === 'object' && !Array.isArray(data.festivalChapters)){
      try {
        var fpid = (typeof S !== 'undefined' && S && S.profile && S.profile.id) ? S.profile.id : 'guest';
        if(typeof localStorage !== 'undefined' && localStorage){
          localStorage.setItem('cc-festival-ch-' + fpid, JSON.stringify(data.festivalChapters));
        }
        restored.push('festivalChapters');
      } catch(e){}
    }
    return { ok: true, restored: restored };
  }

  function openAtlas(){
    var modal = createModal('Reef Mastery Atlas and Save Backup');
    if(!modal) return null;
    var statusMsg = '';

    var ISLANDS = [
      { id: 'cove', name: 'Coral Cove', ko: '산호 마을', icon: '🏝️' },
      { id: 'town', name: 'Harbor Town', ko: '항구 마을', icon: '🏪' },
      { id: 'lagoon', name: 'Story Lagoon', ko: '이야기 석호', icon: '📖' },
      { id: 'caves', name: 'Echo Caves', ko: '메아리 동굴', icon: '🎶' },
      { id: 'patterns', name: 'Pattern Pier', ko: '문법 부두', icon: '🧩' },
      { id: 'beach', name: 'Bottle Beach', ko: '유리병 해변', icon: '🍾' },
      { id: 'light', name: 'Lighthouse', ko: '등대', icon: '🏮' },
      { id: 'captain', name: 'Captain\'s Deck', ko: '선장 갑판', icon: '🧭' }
    ];

    function render(){
      var card = modal.querySelector('.pa-card');
      if(!card) return;
      var sum = (typeof Learner !== 'undefined' && Learner && typeof Learner.summary === 'function')
        ? Learner.summary()
        : { total: 0, mastered: 0, due: 0 };
      var ws = root.WorldState && typeof root.WorldState.get === 'function' ? root.WorldState.get() : null;
      var heartsTotal = 0;
      if(ws && ws.friendships){
        Object.keys(ws.friendships).forEach(function(k){ heartsTotal += (ws.friendships[k] && ws.friendships[k].hearts) || 0; });
      }
      var errandsDone = (ws && ws.errands && Array.isArray(ws.errands.completed)) ? ws.errands.completed.length : 0;
      var festProg = (root.LanternFestival && typeof root.LanternFestival.getProgress === 'function') ? root.LanternFestival.getProgress() : {};
      var festDone = Object.keys(festProg).filter(function(k){ return !!festProg[k]; }).length;

      card.innerHTML =
        '<div class="rf-head">' +
          '<div><h3>🗺️ Reef Mastery Atlas</h3><small class="rf-sub">FSRS-6 · Hearts · Safe JSON Backup</small></div>' +
          '<button type="button" class="rf-close" data-pa-close aria-label="Close">✕</button>' +
        '</div>' +
        '<div class="pa-stats">' +
          '<div class="pa-stat"><b>' + (sum.mastered || 0) + '</b><small>Mastered</small></div>' +
          '<div class="pa-stat"><b>' + (sum.due || 0) + '</b><small>Due Now</small></div>' +
          '<div class="pa-stat"><b>' + heartsTotal + '♥</b><small>Hearts</small></div>' +
          '<div class="pa-stat"><b>' + errandsDone + '/10</b><small>Errands</small></div>' +
          '<div class="pa-stat"><b>' + festDone + '/5</b><small>Festival</small></div>' +
        '</div>' +
        '<div class="pa-atlas-grid">' + ISLANDS.map(function(isl){
          return '<div class="pa-island">' +
            '<span>' + isl.icon + ' <b>' + escHtml(isl.name) + '</b></span>' +
            '<small lang="ko">' + escHtml(isl.ko) + '</small>' +
          '</div>';
        }).join('') + '</div>' +
        (statusMsg ? '<div class="cc-studio-msg">' + escHtml(statusMsg) + '</div>' : '') +
        '<div class="pa-backup-row">' +
          '<button type="button" class="rf-btn main" data-atlas-export>⬇ Export Save JSON</button>' +
          '<label class="rf-btn" style="display:inline-flex;align-items:center;gap:4px;cursor:pointer">⬆ Import Save JSON<input type="file" accept="application/json,.json" data-atlas-import style="display:none"></label>' +
          '<button type="button" class="rf-btn" data-pa-close>Close</button>' +
        '</div>';
    }

    modal.addEventListener('click', function(e){
      if(e.target.closest('[data-pa-close]')){ closeModal(); return; }
      if(e.target.closest('[data-atlas-export]')){
        var json = exportBackupJSON();
        try {
          var blob = new Blob([json], { type: 'application/json' });
          var url = URL.createObjectURL(blob);
          var a = document.createElement('a');
          a.href = url;
          a.download = 'coral-classroom-backup.json';
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(function(){ URL.revokeObjectURL(url); }, 1000);
        } catch(_e){}
        statusMsg = '✓ Exported sanitized backup (' + json.length + ' bytes).';
        render();
      }
    });

    modal.addEventListener('change', function(e){
      var inp = e.target.closest('[data-atlas-import]');
      if(!inp || !inp.files || !inp.files[0]) return;
      var f = inp.files[0];
      if(f.size > MAX_BACKUP_BYTES){
        statusMsg = '✗ File exceeds 512 KB limit.';
        render(); return;
      }
      var reader = new FileReader();
      reader.onload = function(){
        var res = importBackupJSON(String(reader.result || ''));
        statusMsg = res.ok ? ('✓ Restored: ' + res.restored.join(', ')) : ('✗ ' + res.error);
        render();
      };
      reader.readAsText(f);
    });

    render();
    return modal;
  }

  root.PatternStudio = {
    openA2B1: openA2B1,
    openRealWorldSim: openRealWorldSim,
    close: closeModal
  };

  root.ReefAtlas = {
    open: openAtlas,
    close: closeModal,
    exportBackupJSON: exportBackupJSON,
    importBackupJSON: importBackupJSON
  };
})();
