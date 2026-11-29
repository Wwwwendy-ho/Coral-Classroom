/* ============================================================================
   newspaper.js — M6 Reef Daily Newspaper (산호 신문)
   Exposes window.ReefNewspaper = { generate, renderHTML, open, close }
   ============================================================================ */
(function(){
  'use strict';

  var root = typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this);

  function rnEsc(s){
    if(typeof esc === 'function') return esc(s);
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function rnSpeak(ko){
    if(!ko) return;
    try {
      if(typeof Sound !== 'undefined' && Sound && typeof Sound.isEnabled === 'function' && !Sound.isEnabled()) return;
      if(typeof Speech !== 'undefined' && Speech && typeof Speech.speak === 'function'){
        Speech.speak(ko);
      }
    } catch(_e){}
  }

  function renderTokens(ko, gloss, extraCls){
    if(root.WorldWords && typeof root.WorldWords.render === 'function'){
      return root.WorldWords.render(ko, gloss, extraCls);
    }
    var text = String(ko || '').trim();
    if(!text) return '';
    var tokens = text.split(/\s+/);
    var entries = String(gloss || '').split(';').filter(Boolean).map(function(seg){
      var p = seg.split('=');
      return { ko: (p[0] || '').trim(), en: (p[1] || '').trim(), base: (p[2] || '').trim() };
    });
    var cls = extraCls ? (' ' + rnEsc(extraCls)) : '';
    return tokens.map(function(tok, idx){
      var clean = tok.replace(/[.,!?~]+$/, '');
      var g = entries[idx] || null;
      var wKo = (g && g.ko) || clean || tok;
      var wEn = (g && g.en) || '';
      var wBase = (g && g.base) || '';
      return '<button type="button" class="ww-tok' + cls + '" lang="ko" data-ww-ko="' + rnEsc(wKo) + '" data-ww-en="' + rnEsc(wEn) + '" data-ww-base="' + rnEsc(wBase) + '">' + rnEsc(tok) + '</button>';
    }).join(' ');
  }

  var REGION_STORIES = {
    town: {
      icon: '☕',
      tag: 'Coral Town',
      ko: '오늘 산호 마을 카페에서 따뜻한 커피를 마셨어요.',
      en: 'Today I drank warm coffee at the Coral Town cafe.',
      gloss: '오늘=today;산호=coral;마을=town;카페에서=at the cafe=카페;따뜻한=warm=따뜻하다;커피를=coffee=커피;마셨어요=drank=마시다',
      newWord: { ko: '따뜻한', en: 'warm', note: 'from 따뜻하다 (to be warm)' }
    },
    beach: {
      icon: '🏖️',
      tag: 'Sunny Beach',
      ko: '맑은 바다에서 작은 조개를 많이 찾았어요.',
      en: 'I found many small shells at the clear beach.',
      gloss: '맑은=clear=맑다;바다에서=at the sea=바다;작은=small=작다;조개를=shells=조개;많이=many;찾았어요=found=찾다',
      newWord: { ko: '조개', en: 'seashell', note: 'noun · beach treasure' }
    },
    caves: {
      icon: '🎶',
      tag: 'Echo Caves',
      ko: '동굴 안에서 신나는 노래를 크게 불렀어요.',
      en: 'Inside the cave, we sang an exciting song loudly.',
      gloss: '동굴=cave;안에서=inside=안;신나는=exciting=신나다;노래를=song=노래;크게=loudly=크다;불렀어요=sang=부르다',
      newWord: { ko: '신나는', en: 'exciting', note: 'from 신나다 (to be excited)' }
    },
    lagoon: {
      icon: '📖',
      tag: 'Story Lagoon',
      ko: '조용한 호수에서 재미있는 책을 천천히 읽었어요.',
      en: 'At the quiet lagoon, I slowly read an interesting book.',
      gloss: '조용한=quiet=조용하다;호수에서=at the lagoon=호수;재미있는=interesting=재미있다;책을=book=책;천천히=slowly;읽었어요=read=읽다',
      newWord: { ko: '천천히', en: 'slowly', note: 'adverb · great for reading pace' }
    },
    light: {
      icon: '🗼',
      tag: 'Lighthouse',
      ko: '높은 등대 위에서 반짝이는 별을 보았어요.',
      en: 'From the tall lighthouse, I saw sparkling stars.',
      gloss: '높은=tall=높다;등대=lighthouse;위에서=from above=위;반짝이는=sparkling=반짝이다;별을=stars=별;보았어요=saw=보다',
      newWord: { ko: '반짝이는', en: 'sparkling', note: 'from 반짝이다 (to sparkle)' }
    },
    patterns: {
      icon: '🧩',
      tag: 'Pattern Reef',
      ko: '예쁜 산호 길을 걸으면서 새 말을 배웠어요.',
      en: 'Walking along the pretty coral path, I learned new words.',
      gloss: '예쁜=pretty=예쁘다;산호=coral;길을=path=길;걸으면서=while walking=걷다;새=new;말을=words=말;배웠어요=learned=배우다',
      newWord: { ko: '걸으면서', en: 'while walking', note: '-면서 means "while doing"' }
    }
  };

  function getStatsSnapshot(opts){
    opts = opts || {};
    var knownCount = 0;
    var learningCount = 0;
    if(opts.learnerSummary){
      var ls = opts.learnerSummary;
      knownCount = (ls.read && ls.read.known) || 0;
      learningCount = (ls.read && ls.read.learning) || 0;
    } else if(typeof Learner !== 'undefined' && Learner && typeof Learner.summary === 'function'){
      try {
        var sum = Learner.summary();
        knownCount = (sum.read && sum.read.known) || 0;
        learningCount = (sum.read && sum.read.learning) || 0;
      } catch(_e){}
    }

    var myWordsList = Array.isArray(opts.myWords)
      ? opts.myWords
      : (typeof S !== 'undefined' && S && Array.isArray(S.myWords) ? S.myWords : []);

    var visited = Array.isArray(opts.visitedIslands) ? opts.visitedIslands.slice() : [];
    if(!visited.length && typeof WorldState !== 'undefined' && WorldState && typeof WorldState.getState === 'function'){
      try {
        var ws = WorldState.getState();
        if(ws && Array.isArray(ws.visitedRegions)) visited = ws.visitedRegions.slice();
      } catch(_e){}
    }
    if(!visited.length){
      visited = ['town', 'beach', 'caves'];
    }

    return {
      knownCount: knownCount,
      learningCount: learningCount,
      myWords: myWordsList,
      myWordsCount: myWordsList.length,
      visited: visited
    };
  }

  function buildWordSentence(myWordsList){
    var sample = null;
    for(var i = 0; i < myWordsList.length; i++){
      var w = myWordsList[i];
      if(w && w.text && /^[\uAC00-\uD7A3]+$/.test(String(w.text).trim()) && String(w.text).trim().length <= 6){
        sample = { ko: String(w.text).trim(), en: String(w.en || w.meaning || 'favorite word').trim() };
        break;
      }
    }
    if(!sample){
      return {
        icon: '⭐',
        tag: 'My Words',
        ko: '오늘도 새로운 한국어 단어를 열심히 연습했어요.',
        en: 'Today again, I practiced new Korean words diligently.',
        gloss: '오늘도=today too=오늘;새로운=new=새롭다;한국어=Korean;단어를=words=단어;열심히=diligently;연습했어요=practiced=연습하다',
        newWord: { ko: '열심히', en: 'diligently / hard', note: 'common encouragement adverb' }
      };
    }
    return {
      icon: '⭐',
      tag: 'My Words',
      ko: '오늘은 ' + sample.ko + ' 단어를 다시 복습했어요.',
      en: 'Today I reviewed the word "' + sample.en + '" again.',
      gloss: '오늘은=today=오늘;' + sample.ko + '=' + sample.en.replace(/[;=]/g, ' ') + ';단어를=word=단어;다시=again;복습했어요=reviewed=복습하다',
      newWord: { ko: '복습했어요', en: 'reviewed', note: 'from 복습하다 (to review)' }
    };
  }

  function generate(opts){
    opts = opts || {};
    var now = opts.now ? new Date(opts.now) : new Date();
    var dateStr = now.getFullYear() + '.' + String(now.getMonth() + 1).padStart(2, '0') + '.' + String(now.getDate()).padStart(2, '0');
    var snap = getStatsSnapshot(opts);
    var readerName = String(opts.profileName || (typeof S !== 'undefined' && S && S.profile && S.profile.name) || '친구').trim() || '친구';

    var sentences = [];
    var newWords = [];

    // 1. Opening greeting sentence (familiar)
    sentences.push({
      icon: '🐚',
      tag: 'Top Story',
      ko: '좋은 아침이에요, 오늘 바다가 정말 평화로워요.',
      en: 'Good morning, the sea is really peaceful today.',
      gloss: '좋은=good=좋다;아침이에요=it is morning=아침;오늘=today;바다가=the sea=바다;정말=really;평화로워요=is peaceful=평화롭다'
    });
    newWords.push({ ko: '평화로워요', en: 'is peaceful', note: 'from 평화롭다 (to be peaceful)' });

    // 2-3. Recent island visit stories
    var usedKeys = {};
    for(var i = 0; i < snap.visited.length && sentences.length < 4; i++){
      var rk = String(snap.visited[i] || '').toLowerCase();
      if(REGION_STORIES[rk] && !usedKeys[rk]){
        usedKeys[rk] = true;
        var st = REGION_STORIES[rk];
        sentences.push({
          icon: st.icon,
          tag: st.tag,
          ko: st.ko,
          en: st.en,
          gloss: st.gloss
        });
        if(st.newWord && newWords.length < 3) newWords.push(st.newWord);
      }
    }
    var fallbackKeys = ['town', 'beach', 'lagoon', 'caves'];
    for(var f = 0; f < fallbackKeys.length && sentences.length < 3; f++){
      var fk = fallbackKeys[f];
      if(!usedKeys[fk]){
        usedKeys[fk] = true;
        var fst = REGION_STORIES[fk];
        sentences.push({ icon: fst.icon, tag: fst.tag, ko: fst.ko, en: fst.en, gloss: fst.gloss });
        if(fst.newWord && newWords.length < 3) newWords.push(fst.newWord);
      }
    }

    // 4. My Words / FSRS study sentence
    var wordSent = buildWordSentence(snap.myWords);
    sentences.push({
      icon: wordSent.icon,
      tag: wordSent.tag,
      ko: wordSent.ko,
      en: wordSent.en,
      gloss: wordSent.gloss
    });
    if(wordSent.newWord && newWords.length < 3) newWords.push(wordSent.newWord);

    // 5. Closing weather/community sentence
    sentences.push({
      icon: '🌤️',
      tag: 'Reef Weather',
      ko: '내일도 우리 함께 즐겁게 이야기해요!',
      en: 'Let us chat happily together tomorrow too!',
      gloss: '내일도=tomorrow too=내일;우리=we;함께=together;즐겁게=happily=즐겁다;이야기해요=let us talk=이야기하다'
    });

    // Compute approximate familiarity (~90-95% familiar words)
    var totalTokens = 0;
    sentences.forEach(function(s){ totalTokens += s.ko.trim().split(/\s+/).length; });
    var famPct = totalTokens > 0 ? Math.max(90, Math.min(95, Math.round(((totalTokens - newWords.length) / totalTokens) * 100))) : 92;

    return {
      titleKo: '산호 신문',
      titleEn: 'Reef Daily',
      issueDate: dateStr,
      readerName: readerName,
      headline: {
        ko: '오늘의 산호초 소식',
        en: "Today's Coral Reef Digest"
      },
      sentences: sentences,
      newWords: newWords.slice(0, 3),
      stats: {
        knownCount: snap.knownCount,
        learningCount: snap.learningCount,
        myWordsCount: snap.myWordsCount,
        familiarityPct: famPct
      }
    };
  }

  function renderHTML(issue, opts){
    opts = opts || {};
    var data = issue || generate();
    var showEn = !!opts.showEn;
    var newMap = {};
    (data.newWords || []).forEach(function(nw){ newMap[nw.ko] = true; });

    var rowsHtml = (data.sentences || []).map(function(s, idx){
      var tokensHtml = renderTokens(s.ko, s.gloss, 'rn-tok');
      return (
        '<article class="rn-item">' +
          '<div class="rn-item-head">' +
            '<span class="rn-tag">' + rnEsc(s.icon || '📰') + ' ' + rnEsc(s.tag || 'News') + '</span>' +
            '<button type="button" class="rn-say" data-rn-say="' + idx + '" aria-label="Listen to sentence ' + (idx + 1) + '">🔊</button>' +
          '</div>' +
          '<p class="rn-ko" lang="ko">' + tokensHtml + '</p>' +
          '<p class="rn-en"' + (showEn ? '' : ' hidden') + '>' + rnEsc(s.en) + '</p>' +
        '</article>'
      );
    }).join('');

    var newWordsHtml = (data.newWords || []).map(function(nw){
      return (
        '<button type="button" class="rn-chip" data-rn-word="' + rnEsc(nw.ko) + '">' +
          '<b lang="ko">' + rnEsc(nw.ko) + '</b>' +
          '<span>' + rnEsc(nw.en) + '</span>' +
        '</button>'
      );
    }).join('');

    return (
      '<div class="rn-card" role="dialog" aria-modal="true" aria-label="Reef Daily Newspaper">' +
        '<header class="rn-head">' +
          '<div class="rn-brand">' +
            '<span class="rn-kicker">📰 ' + rnEsc(data.issueDate) + ' · ~' + rnEsc(data.stats.familiarityPct) + '% familiar</span>' +
            '<h2><span lang="ko">' + rnEsc(data.titleKo) + '</span> <small>' + rnEsc(data.titleEn) + '</small></h2>' +
          '</div>' +
          '<div class="rn-actions">' +
            '<button type="button" class="rn-peek" data-rn-peek aria-pressed="' + (showEn ? 'true' : 'false') + '">' + (showEn ? 'Hide EN' : 'Peek EN') + '</button>' +
            '<button type="button" class="rn-close" data-rn-close aria-label="Close">×</button>' +
          '</div>' +
        '</header>' +
        '<div class="rn-spotlight">' +
          '<span class="rn-spot-lbl">New words today:</span>' +
          '<div class="rn-chips">' + newWordsHtml + '</div>' +
        '</div>' +
        '<div class="rn-body">' + rowsHtml + '</div>' +
      '</div>'
    );
  }

  function ensureStyle(){
    if(typeof document === 'undefined' || document.getElementById('reef-newspaper-style')) return;
    var st = document.createElement('style');
    st.id = 'reef-newspaper-style';
    st.textContent = [
      '#reef-newspaper-modal{position:fixed;inset:0;z-index:9990;background:rgba(8,24,38,.72);display:flex;align-items:center;justify-content:center;padding:10px;box-sizing:border-box}',
      '.rn-card{width:100%;max-width:520px;max-height:calc(100dvh - 20px);background:#fdf9ef;color:#1b2a38;border-radius:18px;border:2px solid #d9c89e;box-shadow:0 16px 40px rgba(0,0,0,.35);display:flex;flex-direction:column;overflow:hidden;font-family:system-ui,-apple-system,sans-serif}',
      '.rn-head{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 12px;background:#f3e7c9;border-bottom:2px solid #dfd0a8}',
      '.rn-kicker{display:block;font-size:11px;font-weight:700;color:#5a4b2c;letter-spacing:.02em}',
      '.rn-head h2{margin:2px 0 0;font-size:18px;line-height:1.2} .rn-head h2 small{font-size:12px;font-weight:600;color:#5c6b78}',
      '.rn-actions{display:flex;gap:6px;align-items:center}',
      '.rn-peek{border:1px solid #8a7343;background:#fff;color:#3d3018;border-radius:999px;padding:6px 10px;font-size:12px;font-weight:700;cursor:pointer}',
      '.rn-peek[aria-pressed="true"]{background:#1f6f68;color:#fff;border-color:#1f6f68}',
      '.rn-close{width:32px;height:32px;border-radius:50%;border:1px solid #c9b88d;background:#fff;color:#1b2a38;font-size:20px;line-height:1;cursor:pointer}',
      '.rn-spotlight{padding:8px 12px;background:#f9f3e2;border-bottom:1px solid #e6dac0;display:flex;flex-wrap:wrap;align-items:center;gap:6px}',
      '.rn-spot-lbl{font-size:11px;font-weight:700;color:#6b5a38}',
      '.rn-chips{display:flex;flex-wrap:wrap;gap:6px}',
      '.rn-chip{display:inline-flex;align-items:center;gap:5px;padding:4px 8px;border-radius:999px;border:1px solid #d5b97a;background:#fff8e6;font-size:12px;cursor:pointer}',
      '.rn-chip b{color:#0f524c} .rn-chip span{color:#52616f;font-size:11px}',
      '.rn-body{padding:10px 12px;overflow-y:auto;display:grid;gap:8px}',
      '.rn-item{background:#fff;border:1px solid #e4dcc6;border-radius:12px;padding:8px 10px}',
      '.rn-item-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:4px}',
      '.rn-tag{font-size:11px;font-weight:700;color:#1f6f68}',
      '.rn-say{border:1px solid #d5e2e0;background:#eef7f6;border-radius:999px;padding:2px 8px;font-size:13px;cursor:pointer}',
      '.rn-ko{margin:0;font-size:15px;line-height:1.55;display:flex;flex-wrap:wrap;gap:4px}',
      '.rn-tok{background:transparent;border:none;border-bottom:1px dashed #b9c7d4;padding:1px 2px;font-size:inherit;color:#152533;cursor:pointer;font-family:inherit}',
      '.rn-tok:hover,.rn-tok:focus-visible{background:#e7f4f2;border-bottom-color:#1f6f68}',
      '.rn-en{margin:5px 0 0;font-size:12px;color:#4a5c6b;line-height:1.35}'
    ].join('\n');
    document.head.appendChild(st);
  }

  function close(){
    if(typeof document === 'undefined') return;
    var el = document.getElementById('reef-newspaper-modal');
    if(el) el.remove();
  }

  function open(opts){
    if(typeof document === 'undefined' || !document.body) return null;
    ensureStyle();
    close();
    var issue = generate(opts);
    var showEn = !!(opts && opts.showEn);
    var wrap = document.createElement('div');
    wrap.id = 'reef-newspaper-modal';
    wrap.innerHTML = renderHTML(issue, { showEn: showEn });
    document.body.appendChild(wrap);

    wrap.addEventListener('click', function(ev){
      if(ev.target === wrap || ev.target.closest('[data-rn-close]')){
        close();
        return;
      }
      var peek = ev.target.closest('[data-rn-peek]');
      if(peek){
        showEn = !showEn;
        peek.setAttribute('aria-pressed', showEn ? 'true' : 'false');
        peek.textContent = showEn ? 'Hide EN' : 'Peek EN';
        wrap.querySelectorAll('.rn-en').forEach(function(p){ p.hidden = !showEn; });
        return;
      }
      var say = ev.target.closest('[data-rn-say]');
      if(say){
        var idx = parseInt(say.getAttribute('data-rn-say'), 10);
        if(issue.sentences[idx]) rnSpeak(issue.sentences[idx].ko);
        return;
      }
      var chip = ev.target.closest('[data-rn-word]');
      if(chip){
        rnSpeak(chip.getAttribute('data-rn-word'));
      }
    });

    return issue;
  }

  root.ReefNewspaper = {
    generate: generate,
    renderHTML: renderHTML,
    open: open,
    close: close
  };
})();
