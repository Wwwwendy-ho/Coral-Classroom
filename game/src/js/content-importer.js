/* ============================================================================
   content-importer.js — M10 Local Zero-Cloud Korean Content Importer
   Exposes window.ContentImporter = {
     analyze, saveCustomStory, listCustomStories, deleteCustomStory, open, close
   }
   ============================================================================ */
(function(){
  'use strict';

  var root = typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this);

  var MAX_CHARS = 1200;
  var MAX_STORIES = 12;
  var memoryFallback = Object.create(null);

  function ciEsc(s){
    if(typeof esc === 'function') return esc(s);
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function ciSpeak(ko){
    if(!ko) return;
    try {
      if(typeof Sound !== 'undefined' && Sound && typeof Sound.isEnabled === 'function' && !Sound.isEnabled()) return;
      if(typeof Speech !== 'undefined' && Speech && typeof Speech.speak === 'function'){
        Speech.speak(ko);
      }
    } catch(_e){}
  }

  function resolveProfileId(opts){
    if(opts && opts.profileId) return String(opts.profileId).replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 48) || 'guest';
    if(typeof S !== 'undefined' && S){
      var id = (S.profile && S.profile.id) || S.activeProfileId;
      if(id) return String(id).replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 48) || 'guest';
    }
    return 'guest';
  }

  function storeKey(opts){
    return 'cc-custom-stories-' + resolveProfileId(opts);
  }

  function readStore(key){
    var raw = null;
    try {
      if(typeof localStorage !== 'undefined' && localStorage){
        raw = localStorage.getItem(key);
      } else {
        raw = memoryFallback[key] || null;
      }
    } catch(_e){
      raw = memoryFallback[key] || null;
    }
    if(!raw) return [];
    try {
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch(_e){
      return [];
    }
  }

  function writeStore(key, list){
    var safeList = Array.isArray(list) ? list.slice(0, MAX_STORIES) : [];
    var json = JSON.stringify(safeList);
    try {
      if(typeof localStorage !== 'undefined' && localStorage){
        localStorage.setItem(key, json);
      }
    } catch(_e){}
    memoryFallback[key] = json;
  }

  function lookupWordEn(word){
    if(typeof S !== 'undefined' && S && Array.isArray(S.myWords)){
      for(var i = 0; i < S.myWords.length; i++){
        var it = S.myWords[i];
        if(it && String(it.text || '').trim() === word){
          return String(it.en || it.meaning || '').trim();
        }
      }
    }
    return '';
  }

  function lookupSingleRetrievability(word, opts){
    if(opts && typeof opts.retrievabilityFn === 'function'){
      return opts.retrievabilityFn(word);
    }
    if(typeof Learner !== 'undefined' && Learner && typeof Learner.retrievability === 'function'){
      try {
        var rRead = Learner.retrievability(word, 'read');
        if(rRead != null) return rRead;
        var rHear = Learner.retrievability(word, 'hear');
        if(rHear != null) return rHear;
      } catch(_e){}
    }
    return null;
  }

  function getRetrievability(word, opts){
    var exact = lookupSingleRetrievability(word, opts);
    if(exact != null) return exact;
    var stripped = String(word || '').replace(/(에서|으로|에게|한테|부터|까지|처럼|보다|은|는|이|가|을|를|도|만|와|과|의|에|로)$/, '');
    if(stripped && stripped !== word && stripped.length >= 1){
      return lookupSingleRetrievability(stripped, opts);
    }
    return null;
  }

  function tokenizeHangul(text){
    var matches = String(text || '').match(/[\uAC00-\uD7A3]+/g);
    return matches ? matches : [];
  }

  function splitSentences(text){
    var raw = String(text || '').replace(/\r\n/g, '\n').trim();
    if(!raw) return [];
    return raw.split(/(?<=[.!?。\n])\s*/).map(function(s){ return s.trim(); }).filter(Boolean);
  }

  function analyze(rawText, opts){
    opts = opts || {};
    var text = String(rawText == null ? '' : rawText).replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '').trim().slice(0, MAX_CHARS);
    var tokens = tokenizeHangul(text);
    var seen = Object.create(null);
    var uniqueWords = [];
    var familiarCount = 0;
    var unfamiliarPool = [];

    tokens.forEach(function(w){
      if(!seen[w]){
        seen[w] = true;
        uniqueWords.push(w);
        var r = getRetrievability(w, opts);
        var isFamiliar = r != null && r >= 0.5;
        if(isFamiliar){
          familiarCount += 1;
        } else {
          unfamiliarPool.push({
            ko: w,
            en: lookupWordEn(w),
            retrievability: r,
            status: r == null ? 'new' : 'shaky'
          });
        }
      }
    });

    // Prefer words with length >= 2 for the 3-5 word pre-reading warm-up
    var preferred = unfamiliarPool.filter(function(item){ return item.ko.length >= 2; });
    var rest = unfamiliarPool.filter(function(item){ return item.ko.length < 2; });
    var warmup = preferred.concat(rest).slice(0, 5);
    if(warmup.length < 3 && uniqueWords.length >= 3){
      uniqueWords.forEach(function(w){
        if(warmup.length < 3 && !warmup.some(function(x){ return x.ko === w; })){
          warmup.push({ ko: w, en: lookupWordEn(w), retrievability: getRetrievability(w, opts), status: 'review' });
        }
      });
    }

    var familiarityPct = uniqueWords.length > 0
      ? Math.round((familiarCount / uniqueWords.length) * 100)
      : 0;

    return {
      text: text,
      charCount: text.length,
      maxChars: MAX_CHARS,
      tokens: tokens,
      uniqueWords: uniqueWords,
      familiarCount: familiarCount,
      familiarityPct: familiarityPct,
      warmup: warmup,
      sentences: splitSentences(text)
    };
  }

  function listCustomStories(opts){
    var key = storeKey(opts);
    return readStore(key).map(function(st){
      return {
        id: String(st.id || ''),
        title: String(st.title || 'Untitled').slice(0, 60),
        text: String(st.text || '').slice(0, MAX_CHARS),
        createdAt: Number(st.createdAt) || 0,
        familiarityPct: Number(st.familiarityPct) || 0,
        warmup: Array.isArray(st.warmup) ? st.warmup.slice(0, 5) : [],
        sentences: Array.isArray(st.sentences) ? st.sentences : splitSentences(st.text || '')
      };
    });
  }

  function saveCustomStory(title, rawText, opts){
    opts = opts || {};
    var cleanTitle = String(title == null ? '' : title).replace(/[\x00-\x1F\x7F]/g, '').trim().slice(0, 60) || 'My Korean Snippet';
    var analysis = analyze(rawText, opts);
    if(!analysis.text) return null;

    var key = storeKey(opts);
    var list = readStore(key);
    var entry = {
      id: 'cs-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      title: cleanTitle,
      text: analysis.text,
      createdAt: Date.now(),
      familiarityPct: analysis.familiarityPct,
      warmup: analysis.warmup,
      sentences: analysis.sentences
    };
    list.unshift(entry);
    if(list.length > MAX_STORIES) list = list.slice(0, MAX_STORIES);
    writeStore(key, list);
    return entry;
  }

  function deleteCustomStory(id, opts){
    var key = storeKey(opts);
    var target = String(id || '');
    var list = readStore(key);
    var next = list.filter(function(st){ return String(st.id || '') !== target; });
    writeStore(key, next);
    return next.length !== list.length;
  }

  function renderStoryReaderHTML(story){
    if(!story) return '';
    var warmupHtml = (story.warmup || []).map(function(w){
      return '<button type="button" class="ci-chip" lang="ko" data-ci-say="' + ciEsc(w.ko) + '">' +
        '<b>' + ciEsc(w.ko) + '</b>' + (w.en ? ' <span>' + ciEsc(w.en) + '</span>' : '') +
      '</button>';
    }).join('');
    var sentsHtml = (story.sentences || []).map(function(s, i){
      return (
        '<div class="ci-sent">' +
          '<button type="button" class="ci-say-line" data-ci-say="' + ciEsc(s) + '" aria-label="Listen to line ' + (i + 1) + '">🔊</button>' +
          '<span lang="ko">' + ciEsc(s) + '</span>' +
        '</div>'
      );
    }).join('');
    return (
      '<div class="ci-reader">' +
        '<div class="ci-reader-head"><strong>' + ciEsc(story.title) + '</strong><span>' + ciEsc(story.familiarityPct) + '% familiar</span></div>' +
        (warmupHtml ? '<div class="ci-warmup"><small>Pre-reading warm-up (tap to hear):</small><div class="ci-chips">' + warmupHtml + '</div></div>' : '') +
        '<div class="ci-sents">' + sentsHtml + '</div>' +
      '</div>'
    );
  }

  function ensureStyle(){
    if(typeof document === 'undefined' || document.getElementById('content-importer-style')) return;
    var st = document.createElement('style');
    st.id = 'content-importer-style';
    st.textContent = [
      '#content-importer-modal{position:fixed;inset:0;z-index:9993;background:rgba(10,20,32,.74);display:flex;align-items:center;justify-content:center;padding:10px;box-sizing:border-box}',
      '.ci-card{width:100%;max-width:480px;max-height:calc(100dvh - 20px);background:#fff;color:#172636;border-radius:18px;border:2px solid #bfd7ea;box-shadow:0 16px 40px rgba(0,0,0,.35);display:flex;flex-direction:column;overflow:hidden;font-family:system-ui,-apple-system,sans-serif}',
      '.ci-head{display:flex;justify-content:space-between;align-items:center;padding:10px 12px;background:#eaf4fc;border-bottom:1px solid #cde2f3}',
      '.ci-head h2{margin:0;font-size:16px} .ci-sub{font-size:11px;color:#416280;display:block}',
      '.ci-close{width:30px;height:30px;border-radius:50%;border:1px solid #a8c7e0;background:#fff;font-size:18px;cursor:pointer}',
      '.ci-body{padding:10px 12px;overflow-y:auto;display:grid;gap:10px}',
      '.ci-input,.ci-textarea{width:100%;box-sizing:border-box;border:1px solid #c5d9ea;border-radius:10px;padding:8px 10px;font-size:14px;font-family:inherit}',
      '.ci-textarea{min-height:84px;resize:vertical}',
      '.ci-row{display:flex;justify-content:space-between;align-items:center;gap:8px}',
      '.ci-count{font-size:11px;color:#546c82}',
      '.ci-save{border:none;background:#176b87;color:#fff;border-radius:10px;padding:8px 14px;font-size:13px;font-weight:700;cursor:pointer}',
      '.ci-reader{background:#f7fbff;border:1px solid #d2e4f3;border-radius:12px;padding:10px;display:grid;gap:8px}',
      '.ci-reader-head{display:flex;justify-content:space-between;align-items:center;font-size:13px}',
      '.ci-warmup small{display:block;font-size:11px;color:#4a637a;margin-bottom:4px}',
      '.ci-chips{display:flex;flex-wrap:wrap;gap:6px}',
      '.ci-chip{border:1px solid #b9d4ea;background:#fff;border-radius:999px;padding:4px 9px;font-size:12px;cursor:pointer}',
      '.ci-sents{display:grid;gap:6px}',
      '.ci-sent{display:flex;align-items:flex-start;gap:6px;font-size:14px;line-height:1.45}',
      '.ci-say-line{border:1px solid #c9dfef;background:#eef7fc;border-radius:999px;padding:2px 7px;cursor:pointer;flex-shrink:0}',
      '.ci-saved-list{display:grid;gap:6px}',
      '.ci-saved-item{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:7px 9px;border:1px solid #dce8f2;border-radius:10px;background:#fafcfe;font-size:13px}',
      '.ci-saved-btns{display:flex;gap:6px}',
      '.ci-btn-sm{border:1px solid #b9cfe2;background:#fff;border-radius:8px;padding:4px 8px;font-size:11px;font-weight:700;cursor:pointer}'
    ].join('\n');
    document.head.appendChild(st);
  }

  function close(){
    if(typeof document === 'undefined') return;
    var el = document.getElementById('content-importer-modal');
    if(el) el.remove();
  }

  function open(opts){
    if(typeof document === 'undefined' || !document.body) return null;
    ensureStyle();
    close();

    var activeStory = null;
    var wrap = document.createElement('div');
    wrap.id = 'content-importer-modal';
    document.body.appendChild(wrap);

    function render(){
      var stories = listCustomStories(opts);
      var savedHtml = stories.map(function(st){
        return (
          '<div class="ci-saved-item">' +
            '<div><strong>' + ciEsc(st.title) + '</strong> <small>(' + ciEsc(st.familiarityPct) + '%)</small></div>' +
            '<div class="ci-saved-btns">' +
              '<button type="button" class="ci-btn-sm" data-ci-open="' + ciEsc(st.id) + '">Read</button>' +
              '<button type="button" class="ci-btn-sm" data-ci-del="' + ciEsc(st.id) + '">Delete</button>' +
            '</div>' +
          '</div>'
        );
      }).join('');

      wrap.innerHTML = (
        '<div class="ci-card" role="dialog" aria-modal="true" aria-label="Korean Content Importer">' +
          '<header class="ci-head">' +
            '<div><h2>Korean Content Importer</h2><span class="ci-sub">Local zero-cloud reader · up to ' + MAX_STORIES + ' saved</span></div>' +
            '<button type="button" class="ci-close" data-ci-close aria-label="Close">×</button>' +
          '</header>' +
          '<div class="ci-body">' +
            '<input type="text" class="ci-input" data-ci-title maxlength="60" placeholder="Title (e.g. Favorite Song Lyrics)">' +
            '<textarea class="ci-textarea" data-ci-text maxlength="' + MAX_CHARS + '" placeholder="Paste Korean text, webtoon lines, or lyrics (up to 1,200 chars)..."></textarea>' +
            '<div class="ci-row">' +
              '<span class="ci-count" data-ci-count>0 / ' + MAX_CHARS + '</span>' +
              '<button type="button" class="ci-save" data-ci-save>Analyze &amp; Save</button>' +
            '</div>' +
            (activeStory ? renderStoryReaderHTML(activeStory) : '') +
            (savedHtml ? '<div class="ci-saved-list">' + savedHtml + '</div>' : '') +
          '</div>' +
        '</div>'
      );
    }

    render();

    wrap.addEventListener('input', function(ev){
      if(ev.target.matches('[data-ci-text]')){
        var cnt = wrap.querySelector('[data-ci-count]');
        if(cnt) cnt.textContent = ev.target.value.length + ' / ' + MAX_CHARS;
      }
    });

    wrap.addEventListener('click', function(ev){
      if(ev.target === wrap || ev.target.closest('[data-ci-close]')){
        close();
        return;
      }
      var say = ev.target.closest('[data-ci-say]');
      if(say){
        ciSpeak(say.getAttribute('data-ci-say'));
        return;
      }
      if(ev.target.closest('[data-ci-save]')){
        var titleEl = wrap.querySelector('[data-ci-title]');
        var textEl = wrap.querySelector('[data-ci-text]');
        var saved = saveCustomStory(titleEl ? titleEl.value : '', textEl ? textEl.value : '', opts);
        if(saved){
          activeStory = saved;
          render();
        }
        return;
      }
      var openBtn = ev.target.closest('[data-ci-open]');
      if(openBtn){
        var id = openBtn.getAttribute('data-ci-open');
        var found = listCustomStories(opts).find(function(x){ return x.id === id; });
        if(found){
          activeStory = found;
          render();
        }
        return;
      }
      var delBtn = ev.target.closest('[data-ci-del]');
      if(delBtn){
        var delId = delBtn.getAttribute('data-ci-del');
        deleteCustomStory(delId, opts);
        if(activeStory && activeStory.id === delId) activeStory = null;
        render();
      }
    });

    return true;
  }

  root.ContentImporter = {
    MAX_CHARS: MAX_CHARS,
    MAX_STORIES: MAX_STORIES,
    analyze: analyze,
    saveCustomStory: saveCustomStory,
    listCustomStories: listCustomStories,
    deleteCustomStory: deleteCustomStory,
    renderStoryReaderHTML: renderStoryReaderHTML,
    open: open,
    close: close
  };
})();
