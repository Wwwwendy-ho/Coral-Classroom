/* ============================================================================
   connected-speech.js — M6 Echo Caves Connected-Speech Dojo
   Exposes window.ConnectedSpeechDojo = { RULES, buildDrill, open, close }
   ============================================================================ */
(function(){
  'use strict';

  var root = typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this);

  function csEsc(s){
    if(typeof esc === 'function') return esc(s);
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function csSpeak(ko){
    if(!ko) return;
    try {
      if(typeof Sound !== 'undefined' && Sound && typeof Sound.isEnabled === 'function' && !Sound.isEnabled()) return;
      if(typeof Speech !== 'undefined' && Speech && typeof Speech.speak === 'function'){
        Speech.speak(ko);
      }
    } catch(_e){}
  }

  function csFx(ok){
    try {
      if(typeof Sound !== 'undefined' && Sound && typeof Sound.isEnabled === 'function' && Sound.isEnabled()){
        if(ok && typeof Sound.correct === 'function') Sound.correct();
        else if(!ok && typeof Sound.wrong === 'function') Sound.wrong();
      }
    } catch(_e){}
  }

  var RULES = {
    liaison: {
      id: 'liaison',
      titleKo: '연음',
      titleEn: 'Liaison',
      summary: 'A final consonant slides smoothly into the next vowel syllable.',
      items: [
        {
          id: 'lia-1', rule: 'liaison', written: '한국어', spoken: '한구거', en: 'Korean language',
          tip: 'ㄱ in 국 slides into 어 -> [한구거]',
          choices: ['한구거', '한국어', '한궁어']
        },
        {
          id: 'lia-2', rule: 'liaison', written: '먹어요', spoken: '머거요', en: 'eat (polite)',
          tip: 'ㄱ in 먹 slides into 어 -> [머거요]',
          choices: ['머거요', '먹꺼요', '멍어요']
        },
        {
          id: 'lia-3', rule: 'liaison', written: '음악', spoken: '으막', en: 'music',
          tip: 'ㅁ in 음 slides into 악 -> [으막]',
          choices: ['으막', '음막', '응악']
        },
        {
          id: 'lia-4', rule: 'liaison', written: '집에', spoken: '지베', en: 'at home / to home',
          tip: 'ㅂ in 집 slides into 에 -> [지베]',
          choices: ['지베', '집페', '짐에']
        }
      ]
    },
    nasalization: {
      id: 'nasalization',
      titleKo: '비음화',
      titleEn: 'Nasalization',
      summary: 'Stop consonants (ㄱ, ㄷ, ㅂ) soften into nasals (ㅇ, ㄴ, ㅁ) before ㄴ or ㅁ.',
      items: [
        {
          id: 'nas-1', rule: 'nasalization', written: '학년', spoken: '항년', en: 'school year / grade',
          tip: 'ㄱ before ㄴ becomes ㅇ -> [항년]',
          choices: ['항년', '학련', '한년']
        },
        {
          id: 'nas-2', rule: 'nasalization', written: '국물', spoken: '궁물', en: 'broth / soup',
          tip: 'ㄱ before ㅁ becomes ㅇ -> [궁물]',
          choices: ['궁물', '구물', '군물']
        },
        {
          id: 'nas-3', rule: 'nasalization', written: '작년', spoken: '장년', en: 'last year',
          tip: 'ㄱ before ㄴ becomes ㅇ -> [장년]',
          choices: ['장년', '자년', '잔년']
        },
        {
          id: 'nas-4', rule: 'nasalization', written: '합니다', spoken: '함니다', en: 'do (formal polite)',
          tip: 'ㅂ before ㄴ becomes ㅁ -> [함니다]',
          choices: ['함니다', '합니다', '한니다']
        }
      ]
    },
    tensification: {
      id: 'tensification',
      titleKo: '경음화',
      titleEn: 'Tensification',
      summary: 'After ㄱ, ㄷ, or ㅂ, the next plain consonant tightens into a tense sound (ㄲ, ㄸ, ㅆ).',
      items: [
        {
          id: 'ten-1', rule: 'tensification', written: '학교', spoken: '학꾜', en: 'school',
          tip: 'ㄱ after ㄱ tightens to ㄲ -> [학꾜]',
          choices: ['학꾜', '하교', '항교']
        },
        {
          id: 'ten-2', rule: 'tensification', written: '식당', spoken: '식땅', en: 'restaurant',
          tip: 'ㄷ after ㄱ tightens to ㄸ -> [식땅]',
          choices: ['식땅', '시당', '싱당']
        },
        {
          id: 'ten-3', rule: 'tensification', written: '국수', spoken: '국쑤', en: 'noodles',
          tip: 'ㅅ after ㄱ tightens to ㅆ -> [국쑤]',
          choices: ['국쑤', '구수', '궁수']
        },
        {
          id: 'ten-4', rule: 'tensification', written: '먹고', spoken: '먹꼬', en: 'eat and...',
          tip: 'ㄱ after ㄱ tightens to ㄲ -> [먹꼬]',
          choices: ['먹꼬', '머고', '멍고']
        }
      ]
    },
    contractions: {
      id: 'contractions',
      titleKo: '축약',
      titleEn: 'Contractions',
      summary: 'Everyday spoken Korean blends common phrases into quick, natural contractions.',
      items: [
        {
          id: 'con-1', rule: 'contractions', written: '무엇을', spoken: '뭘', en: 'what (object)',
          tip: '무엇을 naturally shortens in speech to [뭘]',
          choices: ['뭘', '뭥', '물']
        },
        {
          id: 'con-2', rule: 'contractions', written: '어떻게 해', spoken: '어떡해', en: 'what should I do?',
          tip: '어떻게 해 contracts in speech to [어떡해]',
          choices: ['어떡해', '어떻해', '어덕해']
        },
        {
          id: 'con-3', rule: 'contractions', written: '그것은', spoken: '그건', en: 'that thing (topic)',
          tip: '그것은 shortens in conversation to [그건]',
          choices: ['그건', '그것', '그걸']
        },
        {
          id: 'con-4', rule: 'contractions', written: '이것은', spoken: '이건', en: 'this thing (topic)',
          tip: '이것은 shortens in conversation to [이건]',
          choices: ['이건', '이걸', '이것']
        }
      ]
    }
  };

  function shuffleCopy(arr){
    var a = arr.slice();
    for(var i = a.length - 1; i > 0; i--){
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function buildDrill(opts){
    opts = opts || {};
    var ruleKey = opts.rule && RULES[opts.rule] ? opts.rule : 'all';
    var pool = [];
    Object.keys(RULES).forEach(function(k){
      if(ruleKey === 'all' || ruleKey === k){
        RULES[k].items.forEach(function(it){
          pool.push({
            id: it.id,
            rule: it.rule,
            ruleKo: RULES[k].titleKo,
            ruleEn: RULES[k].titleEn,
            written: it.written,
            spoken: it.spoken,
            en: it.en,
            tip: it.tip,
            choices: opts.shuffleChoices === false ? it.choices.slice() : shuffleCopy(it.choices)
          });
        });
      }
    });
    if(opts.shuffle !== false) pool = shuffleCopy(pool);
    if(opts.count && opts.count > 0) pool = pool.slice(0, opts.count);
    return pool;
  }

  function ensureStyle(){
    if(typeof document === 'undefined' || document.getElementById('connected-speech-style')) return;
    var st = document.createElement('style');
    st.id = 'connected-speech-style';
    st.textContent = [
      '#connected-speech-modal{position:fixed;inset:0;z-index:9991;background:rgba(10,18,36,.76);display:flex;align-items:center;justify-content:center;padding:10px;box-sizing:border-box}',
      '.cs-card{width:100%;max-width:460px;max-height:calc(100dvh - 20px);background:#f7faff;color:#152238;border-radius:18px;border:2px solid #b8d0eb;box-shadow:0 16px 40px rgba(0,0,0,.35);display:flex;flex-direction:column;overflow:hidden;font-family:system-ui,-apple-system,sans-serif}',
      '.cs-head{display:flex;justify-content:space-between;align-items:center;padding:10px 12px;background:#e4effc;border-bottom:1px solid #c3d8f2}',
      '.cs-head h2{margin:0;font-size:16px} .cs-sub{font-size:11px;color:#3c5778;display:block}',
      '.cs-close{width:30px;height:30px;border-radius:50%;border:1px solid #9cb9dc;background:#fff;font-size:18px;cursor:pointer}',
      '.cs-tabs{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;padding:8px 10px;background:#eef5fd;border-bottom:1px solid #d7e5f7}',
      '.cs-tab{border:1px solid #bfd4ee;background:#fff;border-radius:8px;padding:5px 4px;font-size:11px;font-weight:700;cursor:pointer;color:#274466}',
      '.cs-tab.active{background:#1d5fa7;color:#fff;border-color:#1d5fa7}',
      '.cs-body{padding:12px;display:grid;gap:10px}',
      '.cs-prompt{text-align:center;background:#fff;border:1px solid #d5e4f5;border-radius:14px;padding:12px}',
      '.cs-rule-pill{display:inline-block;font-size:11px;font-weight:700;background:#e8f2fe;color:#1b4f8c;padding:3px 9px;border-radius:999px;margin-bottom:6px}',
      '.cs-written{font-size:28px;font-weight:800;margin:4px 0;color:#0f2744}',
      '.cs-en{font-size:13px;color:#4a607a;margin-bottom:8px}',
      '.cs-hear{border:1px solid #1d5fa7;background:#1d5fa7;color:#fff;border-radius:999px;padding:6px 14px;font-size:13px;font-weight:700;cursor:pointer}',
      '.cs-choices{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}',
      '.cs-choice{border:2px solid #c7daf0;background:#fff;border-radius:12px;padding:10px 6px;font-size:18px;font-weight:700;color:#152238;cursor:pointer}',
      '.cs-choice.good{background:#e6f9ef;border-color:#1f9d5a;color:#0e5c33}',
      '.cs-choice.bad{background:#fdeceb;border-color:#d64545;color:#7c1d1d}',
      '.cs-feedback{background:#eef5fd;border-radius:10px;padding:8px 10px;font-size:12px;color:#1f3b5c;display:flex;justify-content:space-between;align-items:center;gap:8px}',
      '.cs-next{border:none;background:#1d5fa7;color:#fff;border-radius:8px;padding:6px 12px;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap}'
    ].join('\n');
    document.head.appendChild(st);
  }

  function close(){
    if(typeof document === 'undefined') return;
    var el = document.getElementById('connected-speech-modal');
    if(el) el.remove();
  }

  function open(opts){
    if(typeof document === 'undefined' || !document.body) return null;
    ensureStyle();
    close();

    var activeRule = (opts && opts.rule && RULES[opts.rule]) ? opts.rule : 'all';
    var drill = buildDrill({ rule: activeRule });
    var idx = 0;
    var score = 0;
    var answered = false;

    var wrap = document.createElement('div');
    wrap.id = 'connected-speech-modal';
    document.body.appendChild(wrap);

    function render(){
      var item = drill[idx] || drill[0];
      var tabs = [
        { k: 'all', lbl: 'All' },
        { k: 'liaison', lbl: '연음' },
        { k: 'nasalization', lbl: '비음화' },
        { k: 'tensification', lbl: '경음화' },
        { k: 'contractions', lbl: '축약' }
      ].map(function(t){
        return '<button type="button" class="cs-tab' + (activeRule === t.k ? ' active' : '') + '" data-cs-rule="' + csEsc(t.k) + '">' + csEsc(t.lbl) + '</button>';
      }).join('');

      var choicesHtml = item.choices.map(function(ch){
        return '<button type="button" class="cs-choice" lang="ko" data-cs-choice="' + csEsc(ch) + '">' + csEsc(ch) + '</button>';
      }).join('');

      wrap.innerHTML = (
        '<div class="cs-card" role="dialog" aria-modal="true" aria-label="Echo Caves Connected-Speech Dojo">' +
          '<header class="cs-head">' +
            '<div><h2>Echo Caves Sound Dojo</h2><span class="cs-sub">Card ' + (idx + 1) + ' of ' + drill.length + ' · Score ' + score + '</span></div>' +
            '<button type="button" class="cs-close" data-cs-close aria-label="Close">×</button>' +
          '</header>' +
          '<div class="cs-tabs">' + tabs + '</div>' +
          '<div class="cs-body">' +
            '<div class="cs-prompt">' +
              '<span class="cs-rule-pill">' + csEsc(item.ruleKo + ' · ' + item.ruleEn) + '</span>' +
              '<div class="cs-written" lang="ko">' + csEsc(item.written) + '</div>' +
              '<div class="cs-en">' + csEsc(item.en) + ' — How does it sound naturally?</div>' +
              '<button type="button" class="cs-hear" data-cs-hear>🔊 Hear Natural Sound</button>' +
            '</div>' +
            '<div class="cs-choices">' + choicesHtml + '</div>' +
            '<div class="cs-feedback" data-cs-fb hidden></div>' +
          '</div>' +
        '</div>'
      );
    }

    render();

    wrap.addEventListener('click', function(ev){
      if(ev.target === wrap || ev.target.closest('[data-cs-close]')){
        close();
        return;
      }
      var tab = ev.target.closest('[data-cs-rule]');
      if(tab){
        activeRule = tab.getAttribute('data-cs-rule') || 'all';
        drill = buildDrill({ rule: activeRule });
        idx = 0;
        answered = false;
        render();
        return;
      }
      var item = drill[idx];
      if(!item) return;

      if(ev.target.closest('[data-cs-hear]')){
        csSpeak(item.written);
        return;
      }
      var choiceBtn = ev.target.closest('[data-cs-choice]');
      if(choiceBtn && !answered){
        answered = true;
        var picked = choiceBtn.getAttribute('data-cs-choice');
        var ok = picked === item.spoken;
        if(ok) score += 1;
        csFx(ok);
        csSpeak(item.written);

        if(typeof Learner !== 'undefined' && Learner && typeof Learner.record === 'function'){
          try { Learner.record(item.written, 'hear', ok ? 'good' : 'again', { mode: 'connected-dojo' }); } catch(_e){}
        }

        wrap.querySelectorAll('.cs-choice').forEach(function(b){
          var val = b.getAttribute('data-cs-choice');
          if(val === item.spoken) b.classList.add('good');
          else if(b === choiceBtn && !ok) b.classList.add('bad');
          b.disabled = true;
        });

        var fb = wrap.querySelector('[data-cs-fb]');
        if(fb){
          fb.hidden = false;
          fb.innerHTML = '<span>' + csEsc((ok ? '✓ ' : '✗ ') + item.tip) + '</span>' +
            '<button type="button" class="cs-next" data-cs-next>' + (idx + 1 < drill.length ? 'Next →' : 'Restart') + '</button>';
        }
        return;
      }
      if(ev.target.closest('[data-cs-next]')){
        idx = (idx + 1) % drill.length;
        answered = false;
        render();
      }
    });

    return drill;
  }

  root.ConnectedSpeechDojo = {
    RULES: RULES,
    buildDrill: buildDrill,
    open: open,
    close: close
  };
})();
