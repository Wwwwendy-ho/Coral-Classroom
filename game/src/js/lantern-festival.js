/* ============================================================================
   lantern-festival.js — M8 "The Coral Lantern Festival" (등불 축제) 5-Chapter
   Questline UI + M10 Jeju/Seoul Culture Immersion Explorer.
   Exposes window.LanternFestival = { open, close, getProgress, answerTurn }
   ============================================================================ */
(function(){
  'use strict';

  var root = typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this);
  var activeModal = null;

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

  function speakKo(ko, who){
    if(!ko) return;
    if(typeof S !== 'undefined' && S && S.muted) return;
    if(typeof reefSoundOn === 'function' && !reefSoundOn()) return;
    if(root.VoiceCast && typeof root.VoiceCast.speakAs === 'function'){
      try { root.VoiceCast.speakAs(who || 'mira', ko); return; } catch(e){}
    }
    if(typeof Speech !== 'undefined' && Speech && typeof Speech.speak === 'function'){
      try { Speech.speak(ko); } catch(e){}
    }
  }

  function progressKey(){
    var pid = (typeof S !== 'undefined' && S && S.profile && S.profile.id) ? S.profile.id : 'guest';
    return 'cc-festival-ch-' + pid;
  }

  function getProgress(){
    var done = {};
    try {
      if(typeof localStorage !== 'undefined' && localStorage){
        var raw = localStorage.getItem(progressKey());
        if(raw){
          var parsed = typeof safeJsonParse === 'function' ? safeJsonParse(raw, {}) : JSON.parse(raw);
          if(parsed && typeof parsed === 'object' && !Array.isArray(parsed)) done = parsed;
        }
      }
    } catch(e){}
    return done;
  }

  function saveProgress(done){
    try {
      if(typeof localStorage !== 'undefined' && localStorage){
        localStorage.setItem(progressKey(), JSON.stringify(done));
      }
    } catch(e){}
  }

  function getChapters(){
    return Array.isArray(root.LANTERN_FESTIVAL_CHAPTERS) ? root.LANTERN_FESTIVAL_CHAPTERS : [];
  }

  function answerTurn(chIdx, nodeKey, choiceIdx){
    var chs = getChapters();
    var ch = chs[chIdx];
    if(!ch || !ch.nodes) return { ok: false, hint: 'Chapter not found.' };
    var node = ch.nodes[nodeKey || ch.start || 'a'];
    if(!node || !Array.isArray(node.c)) return { ok: false, hint: 'Turn not found.' };
    var pick = node.c[choiceIdx];
    if(!pick) return { ok: false, hint: 'Choice not found.' };

    if(typeof Learner !== 'undefined' && Learner && typeof Learner.record === 'function'){
      try { Learner.record(pick.ko, 'use', pick.g === 'oops' ? 'again' : 'good', { mode: 'lantern-festival' }); } catch(e){}
    }
    if(pick.g === 'oops'){
      return { ok: false, hint: pick.hint || 'Try the natural Korean response!' };
    }
    var nextKey = pick.to;
    var nextNode = nextKey ? ch.nodes[nextKey] : null;
    var finished = !nextNode || !!nextNode.end;
    if(finished){
      var prog = getProgress();
      prog[ch.id] = true;
      saveProgress(prog);
    }
    return { ok: true, nextKey: nextKey, finished: finished };
  }

  function close(){
    if(activeModal && activeModal.parentNode){
      activeModal.parentNode.removeChild(activeModal);
    }
    activeModal = null;
  }

  function open(view, initialTab){
    if(typeof document === 'undefined') return null;
    close();
    document.querySelectorAll('.r3-menu.open').forEach(function(n){ n.remove(); });
    var mount = (view && view.wrap) ? view.wrap : document.body;
    if(!mount) return null;

    var chs = getChapters();
    var tab = initialTab === 'culture' ? 'culture' : 'story';
    var chIdx = 0;
    var nodeKey = (chs[0] && chs[0].start) || 'a';
    var fb = '';
    var cultureKey = 'jeju';

    var modal = document.createElement('div');
    modal.className = 'lf-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Coral Lantern Festival');
    modal.innerHTML = '<div class="lf-card"></div>';
    modal.addEventListener('pointerdown', function(e){ e.stopPropagation(); });
    modal.addEventListener('click', function(e){
      e.stopPropagation();
      if(e.target === modal) close();
    });
    modal.addEventListener('keydown', function(e){
      if(e.key === 'Escape'){ e.preventDefault(); close(); }
    });
    mount.appendChild(modal);
    activeModal = modal;

    function render(){
      var card = modal.querySelector('.lf-card');
      if(!card) return;
      var prog = getProgress();
      var doneCount = chs.filter(function(c){ return !!prog[c.id]; }).length;

      var head = '<div class="rf-head">' +
        '<div><h3>🏮 등불 축제 · Lantern Festival</h3><small class="rf-sub">' + doneCount + '/' + chs.length + ' chapters · Tap any Korean word</small></div>' +
        '<button type="button" class="rf-close" data-lf-close aria-label="Close">✕</button>' +
      '</div>';

      var tabs = '<div class="rf-tabs" style="grid-template-columns:1fr 1fr">' +
        '<button type="button" class="rf-tab' + (tab === 'story' ? ' on' : '') + '" data-lf-tab="story">🏮 5-Chapter Story</button>' +
        '<button type="button" class="rf-tab' + (tab === 'culture' ? ' on' : '') + '" data-lf-tab="culture">🏝️ Jeju &amp; Seoul</button>' +
      '</div>';

      var body = '';
      if(tab === 'culture'){
        var packs = root.CULTURE_IMMERSION_PACKS || {};
        var pk = packs[cultureKey] || packs.jeju || packs.seoul;
        var phrases = (pk ? ([]).concat(pk.greetings || [], pk.dialectNotes || [], pk.vocabulary || []) : []).slice(0, 3);
        var customs = (pk && Array.isArray(pk.festivalCustoms) ? pk.festivalCustoms : []).slice(0, 2);
        body = '<div class="lf-steps">' +
          '<button type="button" class="rf-btn' + (cultureKey === 'jeju' ? ' main' : '') + '" data-lf-cult="jeju">🍊 Jeju Island (제주)</button>' +
          '<button type="button" class="rf-btn' + (cultureKey === 'seoul' ? ' main' : '') + '" data-lf-cult="seoul">🏯 Seoul (서울)</button>' +
        '</div>' +
        '<div class="rf-choices">' +
          phrases.map(function(p){
            return '<div class="rf-choice">' +
              '<div class="rf-choice-ko">' + renderKo(p.ko, p.w) + '<small style="display:block;width:100%;color:#6b5539;font-size:.72rem">' + escHtml(p.en) + '</small></div>' +
              '<button type="button" class="rf-say" data-lf-say="' + escHtml(p.ko) + '" aria-label="Listen">🔊</button>' +
            '</div>';
          }).join('') +
          customs.map(function(cm){
            return '<div class="rf-choice" style="background:#f8fcfb">' +
              '<div class="rf-choice-ko">' + renderKo(cm.ko, cm.w) + '<small style="display:block;width:100%;color:#115d59;font-size:.72rem">' + escHtml(cm.en) + '</small></div>' +
              '<button type="button" class="rf-say" data-lf-say="' + escHtml(cm.ko) + '" aria-label="Listen">🔊</button>' +
            '</div>';
          }).join('') +
        '</div>';
      } else if(chs.length){
        var ch = chs[chIdx] || chs[0];
        var node = ch.nodes[nodeKey] || ch.nodes[ch.start || 'a'];
        var stepper = '<div class="lf-steps">' + chs.map(function(c, i){
          var isDone = !!prog[c.id];
          var cls = (i === chIdx ? 'main' : (isDone ? 'good' : ''));
          return '<button type="button" class="rf-btn ' + cls + '" data-lf-ch="' + i + '">Ch ' + (i + 1) + (isDone ? ' ✓' : '') + '</button>';
        }).join('') + '</div>';

        var lineHtml = node && node.t
          ? '<div class="rf-ko-box"><div class="rf-choice-ko">' + renderKo(node.t[0], node.t[2]) +
              '<small style="display:block;width:100%;color:#6b5539;font-size:.72rem">' + escHtml(ch.npc ? ch.npc.en : ch.en) + '</small></div>' +
              '<button type="button" class="rf-say" data-lf-say="' + escHtml(node.t[0]) + '" aria-label="Listen">🔊</button>' +
            '</div>'
          : '';

        var choicesHtml = '';
        if(node && Array.isArray(node.c) && node.c.length){
          choicesHtml = '<div class="rf-choices">' + node.c.map(function(c, ci){
            return '<div class="rf-choice">' +
              '<div class="rf-choice-ko">' + renderKo(c.ko, c.w) + '</div>' +
              '<button type="button" class="rf-btn main rf-choice-pick" data-lf-pick="' + ci + '">Choose</button>' +
            '</div>';
          }).join('') + '</div>';
        } else {
          choicesHtml = '<div class="rf-active"><b>✨ ' + escHtml(ch.en) + ' Complete!</b>' +
            '<button type="button" class="rf-btn good" data-lf-finale>🏮 Launch Lantern Finale</button></div>';
        }

        body = stepper +
          '<div class="rf-quiz-head"><span>' + escHtml(ch.en) + '</span><span class="rf-pill">' + escHtml(ch.regionKo || ch.region) + '</span></div>' +
          lineHtml +
          (fb ? '<div class="rf-fb">' + escHtml(fb) + '</div>' : '') +
          choicesHtml +
          '<div class="rf-foot" style="justify-content:space-between">' +
            '<button type="button" class="rf-btn good" data-lf-finale>🏮 Launch 3D Lanterns</button>' +
            '<button type="button" class="rf-btn" data-lf-close>Close</button>' +
          '</div>';
      }

      card.innerHTML = head + tabs + body;
    }

    modal.addEventListener('click', function(e){
      if(e.target.closest('[data-lf-close]')){ close(); return; }
      var tBtn = e.target.closest('[data-lf-tab]');
      if(tBtn){ tab = tBtn.dataset.lfTab; fb = ''; render(); return; }
      var cBtn = e.target.closest('[data-lf-cult]');
      if(cBtn){ cultureKey = cBtn.dataset.lfCult; render(); return; }
      var sBtn = e.target.closest('[data-lf-say]');
      if(sBtn){ speakKo(sBtn.dataset.lfSay); return; }
      var chBtn = e.target.closest('[data-lf-ch]');
      if(chBtn){
        chIdx = parseInt(chBtn.dataset.lfCh, 10) || 0;
        nodeKey = (chs[chIdx] && chs[chIdx].start) || 'a';
        fb = ''; render(); return;
      }
      var pBtn = e.target.closest('[data-lf-pick]');
      if(pBtn){
        var res = answerTurn(chIdx, nodeKey, parseInt(pBtn.dataset.lfPick, 10));
        if(!res.ok){ fb = res.hint; render(); return; }
        fb = '';
        if(res.nextKey) nodeKey = res.nextKey;
        if(res.finished && chIdx + 1 < chs.length){
          fb = '✓ Chapter complete! Try the next chapter or launch 3D Lanterns!';
        }
        render(); return;
      }
      if(e.target.closest('[data-lf-finale]')){
        if(root.WorldState && typeof root.WorldState.incrementFestivalCount === 'function'){
          root.WorldState.incrementFestivalCount();
        }
        close();
        if(view && root.JamboreePlay && typeof root.JamboreePlay.triggerLanternFestival === 'function'){
          root.JamboreePlay.triggerLanternFestival(view);
        }
        return;
      }
    });

    render();
    return modal;
  }

  root.LanternFestival = {
    open: open,
    close: close,
    getProgress: getProgress,
    answerTurn: answerTurn
  };
})();
