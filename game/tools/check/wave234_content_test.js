// Run: node tools/check/wave234_content_test.js
// Verifies exact 1:1 word-to-gloss alignment, valid node connectivity & reachability from start to end,
// minimal-pair multi-word quiz options, and exact counts across all 5 Wave 2/3/4 data modules.
'use strict';

var assert = require('assert');
var fs = require('fs');
var path = require('path');
var vm = require('vm');

var JS_DIR = path.join(__dirname, '../../src/js');

function loadModule(filename) {
  var code = fs.readFileSync(path.join(JS_DIR, filename), 'utf8');
  var sandbox = { window: {}, globalThis: null };
  sandbox.globalThis = sandbox.window;
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox, { filename: filename });
  return sandbox.window;
}

var bad = [];
var glossChecked = 0;

function checkGloss(where, ko, w) {
  if (typeof ko !== 'string' || !ko.trim()) {
    bad.push(where + ': empty Korean text');
    return;
  }
  if (typeof w !== 'string' || !w.trim()) {
    bad.push(where + ': empty gloss string');
    return;
  }
  var toks = ko.split(/\s+/).map(function(t) {
    return t.replace(/[.,!?~]/g, '');
  }).filter(Boolean);
  var rawParts = w.split(';');
  var parts = rawParts.map(function(p) {
    var segs = p.split('=');
    if (segs.length < 2 || !segs[0] || !segs[1]) {
      bad.push(where + ': malformed gloss entry "' + p + '"');
    }
    return segs[0];
  });
  if (toks.join('|') !== parts.join('|')) {
    bad.push(where + ': words [' + toks.join(' ') + '] vs glosses [' + parts.join(' ') + ']');
  }
  glossChecked++;
}

function checkMultiWordChoices(where, choices) {
  if (!Array.isArray(choices) || choices.length < 2) {
    bad.push(where + ': expected at least 2 choices');
    return;
  }
  var seen = {};
  choices.forEach(function(ch, idx) {
    var text = Array.isArray(ch) ? ch[0] : ch;
    var en = Array.isArray(ch) ? ch[1] : null;
    if (typeof text !== 'string' || !text.trim()) {
      bad.push(where + '.opt' + idx + ': empty choice text');
      return;
    }
    if (Array.isArray(ch) && (typeof en !== 'string' || !en.trim())) {
      bad.push(where + '.opt' + idx + ': empty English translation');
    }
    var words = text.trim().split(/\s+/).filter(Boolean);
    if (words.length < 2) {
      bad.push(where + '.opt' + idx + ': single-word giveaway choice "' + text + '"');
    }
    if (seen[text]) {
      bad.push(where + '.opt' + idx + ': duplicate choice "' + text + '"');
    }
    seen[text] = true;
  });
}

function checkDialogueGraph(where, graph) {
  var N = graph.nodes;
  if (!N || typeof N !== 'object') {
    bad.push(where + ': missing nodes object');
    return;
  }
  if (!graph.start || !N[graph.start]) {
    bad.push(where + ': missing start node "' + graph.start + '"');
    return;
  }
  var seen = {};
  var ends = 0;

  (function walk(id) {
    if (seen[id]) return;
    seen[id] = true;
    var n = N[id];
    if (!n) {
      bad.push(where + ': missing node "' + id + '"');
      return;
    }
    if (!Array.isArray(n.t) || n.t.length < 3) {
      bad.push(where + '.' + id + ': node t must be [ko, en, w]');
      return;
    }
    checkGloss(where + '.' + id, n.t[0], n.t[2]);
    if (n.end) {
      ends++;
      return;
    }
    if (!Array.isArray(n.c) || !n.c.length) {
      bad.push(where + '.' + id + ': non-end node has no choices');
      return;
    }
    if (!n.c.some(function(c) { return c.g === 'best'; })) {
      bad.push(where + '.' + id + ': no best answer');
    }
    n.c.forEach(function(c, i) {
      var cw = where + '.' + id + '.c' + i;
      checkGloss(cw, c.ko, c.w);
      if (['best', 'ok', 'oops'].indexOf(c.g) < 0) {
        bad.push(cw + ': invalid grade "' + c.g + '"');
      }
      if (c.g === 'oops') {
        if (!c.hint || typeof c.hint !== 'string') {
          bad.push(cw + ': oops choice needs a hint');
        }
      } else {
        if (!c.to) {
          bad.push(cw + ': non-oops choice missing "to"');
        } else {
          walk(c.to);
        }
      }
    });
  })(graph.start);

  if (ends === 0) {
    bad.push(where + ': no reachable end node from start');
  }
  Object.keys(N).forEach(function(k) {
    if (!seen[k]) {
      bad.push(where + ': unreachable node "' + k + '"');
    }
  });
}

// 1. M5 Weather & Tide Korean Chatter
var w5 = loadModule('weather-chatter.js');
assert(w5.WeatherChatter, 'WeatherChatter must be exposed');
var wc = w5.WeatherChatter;
assert.deepStrictEqual(Object.keys(wc.WEATHERS).sort(), ['aurora', 'morning', 'rain', 'starlight', 'sunset']);
assert.deepStrictEqual(Object.keys(wc.TIDES).sort(), ['high', 'low', 'mid']);
Object.keys(wc.WEATHERS).forEach(function(k) {
  var item = wc.WEATHERS[k];
  checkGloss('WeatherChatter.WEATHERS.' + k, item.ko, item.w);
});
Object.keys(wc.TIDES).forEach(function(k) {
  var item = wc.TIDES[k];
  checkGloss('WeatherChatter.TIDES.' + k, item.ko, item.w);
});
assert(Array.isArray(wc.CHATTER) && wc.CHATTER.length >= 15, 'Expected rich CHATTER entries');
wc.CHATTER.forEach(function(item, i) {
  checkGloss('WeatherChatter.CHATTER[' + i + ']', item.ko, item.w);
  assert(item.en && item.speaker, 'CHATTER item needs en and speaker');
});
assert(wc.getChatter('rain', 'mid') && wc.getChatter('rain', 'mid').ko, 'getChatter must return item');

// 2. M8 Lantern Festival + M10 Culture Immersion Packs
var w8 = loadModule('lantern-festival-data.js');
assert(Array.isArray(w8.LANTERN_FESTIVAL_CHAPTERS), 'LANTERN_FESTIVAL_CHAPTERS must be an array');
assert.strictEqual(w8.LANTERN_FESTIVAL_CHAPTERS.length, 5, 'Expected exactly 5 festival chapters');
w8.LANTERN_FESTIVAL_CHAPTERS.forEach(function(ch, i) {
  checkDialogueGraph('Festival.ch' + (i + 1) + '(' + ch.id + ')', ch);
});
assert(w8.CULTURE_IMMERSION_PACKS && w8.CULTURE_IMMERSION_PACKS.jeju && w8.CULTURE_IMMERSION_PACKS.seoul,
  'CULTURE_IMMERSION_PACKS must include jeju and seoul');
['jeju', 'seoul'].forEach(function(region) {
  var pack = w8.CULTURE_IMMERSION_PACKS[region];
  (pack.greetings || []).forEach(function(g, i) { checkGloss('Culture.' + region + '.greetings[' + i + ']', g.ko, g.w); });
  (pack.dialectNotes || []).forEach(function(d, i) { checkGloss('Culture.' + region + '.dialect[' + i + ']', d.ko, d.w); });
  (pack.vocabulary || []).forEach(function(v, i) { checkGloss('Culture.' + region + '.vocab[' + i + ']', v.ko, v.w); });
  (pack.festivalCustoms || []).forEach(function(f, i) { checkGloss('Culture.' + region + '.customs[' + i + ']', f.ko, f.w); });
});

// 3. M11 Visit 3 "Unexpected Twist" Tier 3 Dialogues
var w11 = loadModule('town-tier3-data.js');
assert(w11.TOWN_TIER3 && typeof w11.TOWN_TIER3 === 'object', 'TOWN_TIER3 must be exposed');
var expectedVenues = ['cafe', 'friend', 'hotel', 'pharmacy', 'restaurant', 'shop', 'subway', 'taxi'];
assert.deepStrictEqual(Object.keys(w11.TOWN_TIER3).sort(), expectedVenues, 'TOWN_TIER3 must have all 8 venues');
expectedVenues.forEach(function(vid) {
  var t3 = w11.TOWN_TIER3[vid];
  assert.strictEqual(t3.label, 'Unexpected twist', vid + ' label must be "Unexpected twist"');
  checkDialogueGraph('TOWN_TIER3.' + vid, t3);
});

// 4. M12 Story Lagoon 16 Tiered Graded Readers
var w12 = loadModule('graded-readers-data.js');
assert(Array.isArray(w12.GRADED_READERS), 'GRADED_READERS must be an array');
assert.strictEqual(w12.GRADED_READERS.length, 16, 'Expected exactly 16 graded readers');
var tierCounts = { A1: 0, 'A1+': 0, A2: 0 };
w12.GRADED_READERS.forEach(function(r, idx) {
  assert(tierCounts.hasOwnProperty(r.level), 'Reader ' + r.id + ' invalid level: ' + r.level);
  tierCounts[r.level]++;
  assert(r.lines.length >= 6 && r.lines.length <= 8, 'Reader ' + r.id + ' must have 6-8 lines');
  r.lines.forEach(function(ln, li) {
    checkGloss('Reader[' + idx + ':' + r.id + '].line' + li, ln[1], ln[3]);
  });
  assert(Array.isArray(r.qs) && r.qs.length >= 2 && r.qs.length <= 3, 'Reader ' + r.id + ' must have 2-3 qs');
  r.qs.forEach(function(q, qi) {
    checkMultiWordChoices('Reader[' + idx + ':' + r.id + '].q' + qi, q.o);
    assert(typeof q.a === 'number' && q.a >= 0 && q.a < q.o.length, 'Invalid answer index in ' + r.id);
  });
});
assert(tierCounts.A1 > 0 && tierCounts['A1+'] > 0 && tierCounts.A2 > 0, 'All 3 tiers A1, A1+, A2 must be populated');

// 5. M13 Pattern Pier 2.0 (40 A2-B1 Patterns) + Real-World Simulator Data (12 Sims)
var w13 = loadModule('patterns-a2b1-data.js');
assert(Array.isArray(w13.PATTERNS_A2B1), 'PATTERNS_A2B1 must be an array');
assert.strictEqual(w13.PATTERNS_A2B1.length, 40, 'Expected exactly 40 A2-B1 patterns');
var patIds = {};
w13.PATTERNS_A2B1.forEach(function(p, idx) {
  assert(!patIds[p.id], 'Duplicate pattern id: ' + p.id);
  patIds[p.id] = true;
  assert(p.level === 'A2' || p.level === 'B1', 'Pattern ' + p.id + ' must be A2 or B1');
  assert(p.ko && p.en && p.explain, 'Pattern ' + p.id + ' needs ko, en, explain');
  assert(Array.isArray(p.examples) && p.examples.length >= 2, 'Pattern ' + p.id + ' needs >= 2 examples');
  p.examples.forEach(function(ex, ei) {
    checkGloss('Pattern[' + idx + ':' + p.id + '].ex' + ei, ex.ko, ex.w);
  });
  assert(p.quiz && p.quiz.prompt, 'Pattern ' + p.id + ' needs quiz');
  checkMultiWordChoices('Pattern[' + idx + ':' + p.id + '].quiz', p.quiz.choices);
  assert(typeof p.quiz.answer === 'number' && p.quiz.answer >= 0 && p.quiz.answer < p.quiz.choices.length,
    'Invalid quiz answer in ' + p.id);
});

assert(Array.isArray(w13.REALWORLD_SIM_DATA), 'REALWORLD_SIM_DATA must be an array');
assert.strictEqual(w13.REALWORLD_SIM_DATA.length, 12, 'Expected exactly 12 real-world simulations');
w13.REALWORLD_SIM_DATA.forEach(function(sim, idx) {
  assert(sim.id && sim.category && sim.title && sim.titleKo, 'Sim ' + idx + ' missing metadata');
  assert(Array.isArray(sim.lines) && sim.lines.length >= 2, 'Sim ' + sim.id + ' needs lines');
  sim.lines.forEach(function(ln, li) {
    checkGloss('Sim[' + idx + ':' + sim.id + '].line' + li, ln.ko, ln.w);
  });
  assert(sim.task && sim.task.q, 'Sim ' + sim.id + ' needs task');
  checkMultiWordChoices('Sim[' + idx + ':' + sim.id + '].task', sim.task.choices);
  assert(typeof sim.task.a === 'number' && sim.task.a >= 0 && sim.task.a < sim.task.choices.length,
    'Invalid task answer in ' + sim.id);
});

if (bad.length) {
  console.error('FAILED with ' + bad.length + ' issue(s):');
  console.error(bad.join('\n'));
  process.exit(1);
}

console.log(
  'PASSED wave234_content_test: ' +
  glossChecked + ' Korean lines/glosses 1:1 aligned; ' +
  '5 festival chapters + 2 culture packs (jeju/seoul); ' +
  '8 Tier3 venues; ' +
  '16 graded readers (A1:' + tierCounts.A1 + ', A1+:' + tierCounts['A1+'] + ', A2:' + tierCounts.A2 + '); ' +
  '40 A2-B1 patterns; 12 real-world sims.'
);
