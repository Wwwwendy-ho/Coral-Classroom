// Run with: node tools/check/milestone2_test.js
'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '../..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

// 1. Load world-signs.js in a clean VM with mock Learner
let retMap = {};
const ctx = {
  window: {},
  document: {},
  S: { profile: { id: 'wendy' } },
  Learner: {
    retrievability: (kw) => (Object.prototype.hasOwnProperty.call(retMap, kw) ? retMap[kw] : null)
  },
  localStorage: { getItem: () => null }
};
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(read('src/js/reef3d/world-signs.js'), ctx);

const defs = ctx.WORLD_SIGN_DEFS;
assert.strictEqual(defs.length, 11, '11 WorldSigns defined (7 town, 2 cove, 1 beach, 1 patterns)');
const townTargets = defs.filter(d => d.region === 'town').map(d => d.matchTarget).sort();
assert.deepStrictEqual(Array.from(townTargets), ['cafe', 'hotel', 'pharmacy', 'restaurant', 'shop', 'subway', 'taxi'], 'all 7 Harbor Town storefronts covered');

// Exact 1:1 gloss alignment on every sign phrase
for (const d of defs) {
  const toks = d.phrase.split(/\s+/).map(t => t.replace(/[.,!?~]/g, '')).filter(Boolean);
  const gloss = String(d.gloss || '').split(';').map(p => p.split('=')[0]);
  assert.deepStrictEqual(Array.from(toks), Array.from(gloss), `${d.id} phrase gloss alignment`);
}

// 2. WorldSigns.stageFor transitions 0 -> 1 -> 2
const cafeDef = defs.find(d => d.id === 'town-cafe');
retMap = {};
assert.strictEqual(ctx.WorldSigns.stageFor(cafeDef), 0, 'stage 0 when unlearned');
retMap = { '카페': 0.55 };
assert.strictEqual(ctx.WorldSigns.stageFor(cafeDef), 1, 'stage 1 bilingual when 0.40..0.77');
retMap = { '카페': 0.85 };
assert.strictEqual(ctx.WorldSigns.stageFor(cafeDef), 2, 'stage 2 Korean mastered when >= 0.78');

// 3. WorldWords.render XSS escaping & attributes
const xss = ctx.WorldWords.render('<script>alert(1)</script> 카페', 'x=bad;카페=cafe');
assert(!xss.includes('<script>'), 'XSS script tag escaped');
assert(xss.includes('&lt;script&gt;'), 'XSS angle brackets escaped');
assert(xss.includes('class="ww-tok"') && xss.includes('data-ww-ko="카페"') && xss.includes('data-ww-en="cafe"'), 'renders .ww-tok buttons with ko/en data');

// 4. Bok's Item Shop & Surprise Blocks include Korean + WorldWords integration
const jpSrc = read('src/js/reef3d/jamboree-gameplay.js');
assert(jpSrc.includes('어서 오세요! 오늘은 뭐가 필요하세요?'), 'Bok Shop greets in Korean');
assert(jpSrc.includes('jp-bok-say'), 'Bok Shop renders greeting bar');
const partySrc = read('src/js/reef3d/party.js');
assert(partySrc.includes('REEF3D_SURPRISE_KO') && partySrc.includes('반짝이는 진주를 찾았어요!'), 'Surprise Blocks speak Korean');
assert(partySrc.includes("closest('.ww-tok, [data-prize-say]')"), 'Surprise Block card does not close on word tap');

console.log('PASS: milestone2_test.js — all checks passed.');
