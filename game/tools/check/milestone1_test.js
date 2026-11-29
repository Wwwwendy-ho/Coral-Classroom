// Run with: node tools/check/milestone1_test.js
'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '../..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

// 1. Town Tier 1 & Tier 2 gloss alignment + connected nodes + oops hints
const TOWN_FOLK = new Function(read('src/js/town-talks.js') + '; return TOWN_FOLK;')();
assert.strictEqual(TOWN_FOLK.length, 8, '8 Harbor Town venues');
for (const f of TOWN_FOLK) {
  assert(f.tier2 && f.tier2.start && f.tier2.nodes, `${f.id} has tier2`);
  for (const [tierName, obj] of [['tier1', { start: f.start, nodes: f.nodes }], ['tier2', f.tier2]]) {
    const N = obj.nodes;
    const seen = new Set();
    let ends = 0;
    function walk(id) {
      if (seen.has(id)) return;
      seen.add(id);
      const n = N[id];
      assert(n, `${f.id}.${tierName}: missing node ${id}`);
      const toks = n.t[0].split(/\s+/).map(t => t.replace(/[.,!?~]/g, '')).filter(Boolean);
      const gloss = String(n.t[2] || '').split(';').map(p => p.split('=')[0]);
      assert.deepStrictEqual(toks, gloss, `${f.id}.${tierName}.${id} line gloss mismatch`);
      if (n.end) { ends++; return; }
      assert(Array.isArray(n.c) && n.c.length > 0, `${f.id}.${tierName}.${id} has choices`);
      assert(n.c.some(c => c.g === 'best'), `${f.id}.${tierName}.${id} has best choice`);
      n.c.forEach((c, idx) => {
        const ctoks = c.ko.split(/\s+/).map(t => t.replace(/[.,!?~]/g, '')).filter(Boolean);
        const cgloss = String(c.w || '').split(';').map(p => p.split('=')[0]);
        assert.deepStrictEqual(ctoks, cgloss, `${f.id}.${tierName}.${id}.c${idx} choice gloss mismatch`);
        if (c.g === 'oops') assert(c.hint, `${f.id}.${tierName}.${id}.c${idx} oops needs hint`);
        else walk(c.to);
      });
    }
    walk(obj.start);
    assert(ends > 0, `${f.id}.${tierName} reaches an end`);
    for (const k of Object.keys(N)) assert(seen.has(k), `${f.id}.${tierName} unreachable node ${k}`);
  }
}

// 2. Story Lagoon whole-sentence minimal-pair quiz options
const LAGOON_STORIES = new Function(read('src/js/lagoon-stories.js') + '; return LAGOON_STORIES;')();
assert.strictEqual(LAGOON_STORIES.length, 12, '12 Story Lagoon stories');
for (const s of LAGOON_STORIES) {
  assert(Array.isArray(s.qs) && s.qs.length >= 2, `${s.id} has >= 2 questions`);
  for (const q of s.qs) {
    assert(Number.isInteger(q.a) && q.a >= 0 && q.a < q.o.length, `${s.id} valid answer index`);
    for (const [ko] of q.o) {
      assert(ko.trim().split(/\s+/).length >= 2, `${s.id} quiz choice "${ko}" should be a multi-word sentence`);
    }
  }
}

// 3. town.js: townDiagnoseTypedSlip, townWarmupWords, townBuildChunks
const townCtx = {
  TOWN_FOLK,
  S: { profile: { id: 'wendy' }, town: {} },
  learnerKey: (s) => String(s || '').trim(),
  Learner: { retrievability: () => null },
  lagoonKnows: (w, deck) => !!(deck && deck[w.ko]),
  safeJsonParse: (s, fb) => { try { return JSON.parse(s); } catch (_) { return fb; } },
  app: { querySelector: () => null, querySelectorAll: () => [] },
  window: {},
  localStorage: { getItem: () => null, setItem: () => {} }
};
vm.createContext(townCtx);
vm.runInContext(read('src/js/town.js') + '; this.__town = { townDiagnoseTypedSlip, townWarmupWords, townBuildChunks };', townCtx);
const { townDiagnoseTypedSlip, townWarmupWords, townBuildChunks } = townCtx.__town;

assert(/한\/두\/세\/네/.test(townDiagnoseTypedSlip('하나 잔 주세요')), 'catches 하나 잔');
assert(/한\/두\/세\/네/.test(townDiagnoseTypedSlip('둘 명이에요')), 'catches 둘 명');
assert(/주세요/.test(townDiagnoseTypedSlip('아메리카노 있어요')), 'catches 있어요 ordering slip');
assert(/는 instead of 은/.test(townDiagnoseTypedSlip('커피은 맛있어요')), 'catches 커피은');
assert(/은 instead of 는/.test(townDiagnoseTypedSlip('물는 주세요')), 'catches 물는');
assert(/을 instead of 를/.test(townDiagnoseTypedSlip('빵를 주세요')), 'catches 빵를');
assert(/이 instead of 가/.test(townDiagnoseTypedSlip('가방가 있어요')), 'catches 가방가');
assert(/이 instead of 가/.test(townDiagnoseTypedSlip('책가 비싸요')), 'catches 책가');
assert(/가 instead of 이/.test(townDiagnoseTypedSlip('사과이 달아요')), 'catches 사과이');

for (const okTxt of ['작은 컵', '고양이', '누가 왔어요', '서울', '물은 셀프예요', '커피는 맛있어요']) {
  assert.strictEqual(townDiagnoseTypedSlip(okTxt), '', `no false positive for "${okTxt}"`);
}

const cafeWu = townWarmupWords(TOWN_FOLK[0], 1, {});
assert(cafeWu.length >= 3 && cafeWu.length <= 5, 'townWarmupWords returns 3-5 unmastered words');
const cafeChunks = townBuildChunks(TOWN_FOLK[0].nodes.a);
assert(cafeChunks.length >= 4, 'townBuildChunks builds shuffled tokens + decoys');

// 4. lagoon.js: lagoonWarmupWords
const lagCtx = {
  LAGOON_STORIES,
  S: { profile: { id: 'wendy' }, lagoon: {} },
  learnerKey: (s) => String(s || '').trim(),
  Learner: { retrievability: () => null },
  lagoonKnows: (w, deck) => !!(deck && deck[w.ko]),
  safeJsonParse: (s, fb) => { try { return JSON.parse(s); } catch (_) { return fb; } },
  app: { querySelector: () => null, querySelectorAll: () => [] },
  window: {},
  localStorage: { getItem: () => null, setItem: () => {} }
};
vm.createContext(lagCtx);
vm.runInContext(read('src/js/lagoon.js') + '; this.__lagoon = { lagoonWarmupWords };', lagCtx);
const lagWu = lagCtx.__lagoon.lagoonWarmupWords(LAGOON_STORIES[0], {});
assert(lagWu.length >= 3 && lagWu.length <= 5, 'lagoonWarmupWords returns 3-5 unmastered words');

// 5. jamboree-gameplay.js: jpBuildFsrsShowtimePrompts minimal-pair & <4 fallback
const jpSrc = read('src/js/reef3d/jamboree-gameplay.js');
const jpCtx = {
  window: {},
  document: { querySelector: () => null, querySelectorAll: () => [] },
  TOWN_FOLK,
  S: { myWords: [] },
  Learner: { due: () => [] },
  learnerKey: (s) => String(s || '').trim()
};
jpCtx.window = jpCtx;
vm.createContext(jpCtx);
vm.runInContext(jpSrc.slice(jpSrc.indexOf('  var JP_DEFAULT_SHOWTIME ='), jpSrc.indexOf('  function jpStartShowtime(')), jpCtx);
const fsrsBistro = jpCtx.jpBuildFsrsShowtimePrompts('bistro');
assert(Array.isArray(fsrsBistro) && fsrsBistro.length >= 4 && fsrsBistro.length <= 6, 'FSRS bistro builds 4-6 prompts');
assert(fsrsBistro[0].isFsrs && fsrsBistro[0].choices.length === 3, 'FSRS prompt has 3 choices');
jpCtx.TOWN_FOLK = [];
assert.strictEqual(jpCtx.jpBuildFsrsShowtimePrompts('bistro'), null, '< 4 items returns null for fallback');

// 6. room-interactions.js: react & awardRoomHeart -> WorldState.addFriendshipXP
let xpCalls = [];
const riCtx = {
  window: {
    WorldState: {
      addFriendshipXP: (rid, xp) => xpCalls.push({ rid, xp })
    }
  },
  document: {},
  THREE: {}
};
vm.createContext(riCtx);
vm.runInContext(read('src/js/reef3d/room-interactions.js'), riCtx);
assert.strictEqual(typeof riCtx.window.JamboreeRooms.react, 'function', 'JamboreeRooms.react exported');
assert(read('src/js/reef3d/room-interactions.js').includes('awardRoomHeart(st.kind, 5)'), 'prop tap awards +5 friendship XP');
assert(read('src/js/reef3d/room-interactions.js').includes('awardRoomHeart(k, 15)'), 'order serve awards +15 friendship XP');

console.log('PASS: milestone1_test.js — all checks passed.');
