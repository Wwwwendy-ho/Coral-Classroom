'use strict';

var fs = require('fs');
var path = require('path');
var assert = require('assert');
var vm = require('vm');

var ROOT = path.join(__dirname, '../..');

function createStorage(){
  var map = Object.create(null);
  return {
    getItem: function(k){ return Object.prototype.hasOwnProperty.call(map, k) ? map[k] : null; },
    setItem: function(k, v){ map[k] = String(v); },
    removeItem: function(k){ delete map[k]; },
    _raw: map
  };
}

var mockStorage = createStorage();
var mockFriendships = {
  bok: { hearts: 4, xp: 240 },
  jisu: { hearts: 3, xp: 130 },
  'cafe-seahorse': { hearts: 5, xp: 400 }
};

var sandbox = {
  console: console,
  Math: Math,
  Date: Date,
  JSON: JSON,
  Object: Object,
  Array: Array,
  String: String,
  Number: Number,
  RegExp: RegExp,
  Promise: Promise,
  localStorage: mockStorage,
  S: {
    profile: { id: 'wendy', name: 'Wendy' },
    activeProfileId: 'wendy',
    myWords: [
      { text: '바다', en: 'sea' },
      { text: '커피', en: 'coffee' },
      { text: '노래', en: 'song' }
    ]
  },
  Learner: {
    summary: function(){
      return {
        items: 25,
        read: { new: 2, learning: 8, known: 15 },
        hear: { new: 3, learning: 10, known: 12 }
      };
    },
    retrievability: function(word, ch){
      if(word === '바다' || word === '오늘' || word === '커피') return 0.92;
      if(word === '학교') return 0.65;
      return null;
    }
  },
  WorldState: {
    getState: function(){
      return { visitedRegions: ['town', 'beach', 'caves'] };
    },
    getFriendship: function(id){
      return mockFriendships[id] || { hearts: 0, xp: 0 };
    }
  },
  Sound: {
    isEnabled: function(){ return true; },
    correct: function(){},
    wrong: function(){}
  }
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;

vm.createContext(sandbox);

function loadModule(relPath){
  var code = fs.readFileSync(path.join(ROOT, relPath), 'utf8');
  vm.runInContext(code, sandbox, { filename: relPath });
}

loadModule('src/js/reef3d/world-signs.js');
loadModule('src/js/newspaper.js');
loadModule('src/js/connected-speech.js');
loadModule('src/js/speech-levels.js');
loadModule('src/js/content-importer.js');

var failures = [];
function check(name, fn){
  try {
    fn();
  } catch(err){
    failures.push(name + ': ' + (err && err.message ? err.message : String(err)));
  }
}

// 1. ReefNewspaper tests
check('ReefNewspaper API & generation', function(){
  assert(sandbox.ReefNewspaper, 'ReefNewspaper exposed');
  var issue = sandbox.ReefNewspaper.generate({ now: '2026-11-29T12:00:00Z' });
  assert(issue.sentences.length >= 4 && issue.sentences.length <= 6, '4-6 sentences expected, got ' + issue.sentences.length);
  assert(issue.newWords.length >= 2 && issue.newWords.length <= 3, '2-3 new words expected, got ' + issue.newWords.length);
  assert(issue.stats.familiarityPct >= 90 && issue.stats.familiarityPct <= 95, 'familiarityPct should be 90-95%');

  issue.sentences.forEach(function(s, i){
    var tokens = s.ko.trim().split(/\s+/);
    var glosses = s.gloss.split(';').filter(Boolean);
    assert.strictEqual(tokens.length, glosses.length, 'Newspaper sentence ' + i + ' 1:1 gloss mismatch: ' + s.ko);
  });
});

check('ReefNewspaper XSS escaping', function(){
  var xssIssue = sandbox.ReefNewspaper.generate();
  xssIssue.titleEn = '<img src=x onerror=alert(1)>';
  xssIssue.sentences[0].en = '<script>alert("xss")</script>';
  var html = sandbox.ReefNewspaper.renderHTML(xssIssue, { showEn: true });
  assert(html.indexOf('<script>') === -1, 'raw <script> leaked');
  assert(html.indexOf('<img ') === -1, 'raw <img> leaked');
  assert(html.indexOf('&lt;script&gt;') !== -1, 'escaped script expected');
});

// 2. ConnectedSpeechDojo tests
check('ConnectedSpeechDojo 4 rules & >=16 items', function(){
  var dojo = sandbox.ConnectedSpeechDojo;
  assert(dojo && dojo.RULES, 'ConnectedSpeechDojo.RULES exposed');
  var keys = Object.keys(dojo.RULES);
  ['liaison', 'nasalization', 'tensification', 'contractions'].forEach(function(r){
    assert(keys.indexOf(r) !== -1, 'Missing rule: ' + r);
  });
  var drill = dojo.buildDrill({ shuffle: false, shuffleChoices: false });
  assert(drill.length >= 16, 'Expected >= 16 drill items, got ' + drill.length);

  var pairs = {};
  drill.forEach(function(it){
    pairs[it.written] = it.spoken;
    assert(Array.isArray(it.choices) && it.choices.length === 3, 'Item ' + it.id + ' must have 3 choices');
    assert(new Set(it.choices).size === 3, 'Item ' + it.id + ' choices must be distinct');
    assert(it.choices.indexOf(it.spoken) !== -1, 'Item ' + it.id + ' choices must include spoken');
  });

  assert.strictEqual(pairs['한국어'], '한구거');
  assert.strictEqual(pairs['먹어요'], '머거요');
  assert.strictEqual(pairs['음악'], '으막');
  assert.strictEqual(pairs['학년'], '항년');
  assert.strictEqual(pairs['국물'], '궁물');
  assert.strictEqual(pairs['작년'], '장년');
  assert.strictEqual(pairs['학교'], '학꾜');
  assert.strictEqual(pairs['식당'], '식땅');
  assert.strictEqual(pairs['국수'], '국쑤');
  assert.strictEqual(pairs['무엇을'], '뭘');
  assert.strictEqual(pairs['어떻게 해'], '어떡해');
  assert.strictEqual(pairs['그것은'], '그건');
});

// 3. SpeechLevels tests
check('SpeechLevels OVERHEARD 8 dialogues, 1:1 glosses, whole-sentence questions', function(){
  var sl = sandbox.SpeechLevels;
  assert(sl && Array.isArray(sl.OVERHEARD), 'OVERHEARD exposed');
  assert.strictEqual(sl.OVERHEARD.length, 8, 'Expected 8 overheard dialogues');

  sl.OVERHEARD.forEach(function(d){
    assert(Array.isArray(d.lines) && d.lines.length >= 3, d.id + ' needs >= 3 lines');
    d.lines.forEach(function(ln, idx){
      var tokens = ln.ko.trim().split(/\s+/);
      var glosses = ln.gloss.split(';').filter(Boolean);
      assert.strictEqual(tokens.length, glosses.length, d.id + ' line ' + idx + ' 1:1 gloss mismatch');
    });
    assert(d.question && Array.isArray(d.question.choices) && d.question.choices.length === 3, d.id + ' needs 3 question choices');
    d.question.choices.forEach(function(ch){
      assert(ch.trim().split(/\s+/).length >= 3, d.id + ' choice must be a whole sentence, not 1-word giveaway: ' + ch);
    });
  });
});

check('SpeechLevels canUseBanmal & diagnoseRegister', function(){
  var sl = sandbox.SpeechLevels;
  var bok = sl.canUseBanmal('bok');
  assert.strictEqual(bok.allowed, true, 'bok at 4♥ should unlock banmal');
  assert.strictEqual(bok.promptKo, '말 놓을까요?');

  var jisu = sl.canUseBanmal('jisu');
  assert.strictEqual(jisu.allowed, false, 'jisu at 3♥ should not unlock banmal yet');

  var seahorse = sl.canUseBanmal('cafe-seahorse');
  assert.strictEqual(seahorse.allowed, false, 'non-peer adult should not unlock banmal');

  var okPolite = sl.diagnoseRegister('오늘 날씨가 정말 좋아요.', 'polite');
  assert.strictEqual(okPolite.ok, true);
  assert.strictEqual(okPolite.slip, false);

  var slipCasualInPolite = sl.diagnoseRegister('오늘 날씨가 정말 좋아.', 'polite');
  assert.strictEqual(slipCasualInPolite.ok, false);
  assert.strictEqual(slipCasualInPolite.slip, true);

  var slipPoliteInCasual = sl.diagnoseRegister('오늘 날씨가 정말 좋아요.', 'casual');
  assert.strictEqual(slipPoliteInCasual.ok, false);
  assert.strictEqual(slipPoliteInCasual.slip, true);

  var mixed = sl.diagnoseRegister('저는 오늘 집에서 자.', 'polite');
  assert.strictEqual(mixed.ok, false);
  assert.strictEqual(mixed.slip, true);
});

check('SpeechLevels XSS escaping', function(){
  var sl = sandbox.SpeechLevels;
  var fake = JSON.parse(JSON.stringify(sl.OVERHEARD[0]));
  fake.titleEn = '<script>bad()</script>';
  fake.lines[0].en = '<img src=x onerror=alert(2)>';
  var html = sl.renderBanterHTML(fake, { showEn: true });
  assert(html.indexOf('<script>') === -1, 'raw <script> leaked in SpeechLevels');
  assert(html.indexOf('<img ') === -1, 'raw <img> leaked in SpeechLevels');
  assert(html.indexOf('&lt;script&gt;') !== -1, 'escaped script expected in SpeechLevels');
});

// 4. ContentImporter tests
check('ContentImporter analyze, 1200-char cap, warmup, localStorage max 12, XSS', function(){
  var ci = sandbox.ContentImporter;
  assert(ci, 'ContentImporter exposed');

  var longText = '바다 '.repeat(500); // 1500 chars
  var resLong = ci.analyze(longText);
  assert(resLong.charCount <= 1200, 'Expected <= 1200 chars, got ' + resLong.charCount);

  var sample = '오늘 바다에서 맛있는 딸기 케이크와 따뜻한 차를 마셨어요.';
  var res = ci.analyze(sample);
  assert(res.uniqueWords.length >= 6, 'Expected Hangul tokens');
  assert(res.familiarCount >= 2, '바다 and 오늘 should be familiar');
  assert(res.warmup.length >= 3 && res.warmup.length <= 5, 'Expected 3-5 warmup words, got ' + res.warmup.length);

  // Save 14 stories -> bounded to 12 under cc-custom-stories-wendy
  for(var i = 0; i < 14; i++){
    ci.saveCustomStory('Story ' + i, '오늘 바다에서 산책했어요 ' + i, { profileId: 'wendy' });
  }
  var listed = ci.listCustomStories({ profileId: 'wendy' });
  assert.strictEqual(listed.length, 12, 'Expected max 12 custom stories, got ' + listed.length);
  assert(mockStorage.getItem('cc-custom-stories-wendy'), 'Expected cc-custom-stories-wendy in localStorage');

  var firstId = listed[0].id;
  assert.strictEqual(ci.deleteCustomStory(firstId, { profileId: 'wendy' }), true);
  assert.strictEqual(ci.listCustomStories({ profileId: 'wendy' }).length, 11);

  var xssStory = ci.saveCustomStory('<script>alert(1)</script>', '오늘 <img src=x onerror=alert(1)> 바다에서 노래했어요.', { profileId: 'wendy' });
  var readerHtml = ci.renderStoryReaderHTML(xssStory);
  assert(readerHtml.indexOf('<script>') === -1, 'raw <script> leaked in ContentImporter');
  assert(readerHtml.indexOf('<img ') === -1, 'raw <img> leaked in ContentImporter');
  assert(readerHtml.indexOf('&lt;script&gt;') !== -1, 'escaped script expected in ContentImporter');
});

if(failures.length){
  console.error('FAILURES:\n - ' + failures.join('\n - '));
  process.exit(1);
}

console.log('wave2_learning_test.js: all checks passed!');
process.exit(0);
