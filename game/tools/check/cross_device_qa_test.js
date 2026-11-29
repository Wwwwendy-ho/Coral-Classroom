// Cross-device (Desktop, Tablet, iPhone XS Portrait & Landscape) layout, UX & mobile WebGL budget gate.
// Run from game/: node tools/check/cross_device_qa_test.js [--shots <dir>]
'use strict';

const assert = require('assert');
const http = require('http');
const fs = require('fs');
const path = require('path');

// Resolve playwright from env override or local tools/check/node_modules if needed
let playwright;
try {
  playwright = require('playwright');
} catch (_) {
  try {
    playwright = require(path.join(__dirname, 'node_modules', 'playwright'));
  } catch (e2) {
    if (process.env.PLAYWRIGHT_PATH) playwright = require(process.env.PLAYWRIGHT_PATH);
    else throw e2;
  }
}
const { chromium } = playwright;

const GAME_DIR = path.resolve(__dirname, '..', '..');
const shotsIdx = process.argv.indexOf('--shots');
const SHOTS_DIR = shotsIdx >= 0 && process.argv[shotsIdx + 1] ? path.resolve(process.argv[shotsIdx + 1]) : null;
if (SHOTS_DIR) fs.mkdirSync(SHOTS_DIR, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2', '.glb': 'model/gltf-binary', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg'
};

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  ].filter(Boolean);
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  return undefined;
}

function startServer() {
  return new Promise(resolve => {
    const srv = http.createServer((req, res) => {
      const clean = decodeURIComponent((req.url || '/').split('?')[0]);
      let file = path.join(GAME_DIR, clean === '/' ? 'index.html' : clean);
      if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) file = path.join(GAME_DIR, 'index.html');
      res.writeHead(200, { 'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream' });
      fs.createReadStream(file).pipe(res);
    });
    srv.listen(0, '127.0.0.1', () => resolve({ srv, port: srv.address().port }));
  });
}

async function waitBoard(page, expectedRegion) {
  for (let i = 0; i < 120; i++) {
    const ok = await page.evaluate((reg) => {
      const v = window.__reef3dView && window.__reef3dView();
      if (!v || !v.scene || !v.cam || (v.frameN || 0) < 2) return false;
      const rid = v.region ? v.region.id : 'cove';
      return (!reg || rid === reg) && !document.querySelector('.region-travel');
    }, expectedRegion);
    if (ok) return true;
    await page.waitForTimeout(140);
  }
  throw new Error('Timed out waiting for board: ' + expectedRegion);
}

async function dismissAll(page) {
  await page.evaluate(() => {
    document.querySelectorAll('.r3-map, .jp-modal, .r3-panel, .cc-tour').forEach(el => el.remove());
    document.querySelectorAll('.r3-menu.open').forEach(el => {
      const mb = document.querySelector('.r3-menubtn');
      if (mb) mb.click();
    });
    const v = window.__reef3dView && window.__reef3dView();
    if (v && v.flyIn) v.flyIn.t0 = performance.now() - 9500;
  });
  await page.waitForTimeout(320);
  await page.evaluate(() => {
    document.querySelectorAll('.r3-cine').forEach(el => el.remove());
    document.body.classList.remove('r3-cine-active');
  });
  await page.waitForTimeout(120);
}

async function setPopulatedHud(page) {
  await page.evaluate(() => {
    const sh = document.querySelector('.r3-hud-shells b');
    if (sh) sh.textContent = '145';
    const pr = document.querySelector('.r3-hud-pearls b');
    if (pr) pr.textContent = '14';
  });
}

async function sailTo(page, seaId, expectedRegion) {
  await dismissAll(page);
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('.rb-map, .r3-top-map, [data-r3-map]'));
    const vis = btns.find(b => b.offsetParent !== null) || btns[0];
    if (vis) vis.click();
  });
  await page.waitForTimeout(260);
  await page.evaluate(() => {
    const tab = document.querySelector('.r3-map-tab[data-sea-tab="sea"]');
    if (tab) tab.click();
  });
  await page.waitForTimeout(200);
  await page.evaluate((id) => {
    const isle = document.querySelector(`.r3-sea-isle[data-sea="${id}"]`);
    if (isle) isle.click();
  }, seaId);
  await page.waitForTimeout(160);
  await page.evaluate((id) => {
    const go = document.querySelector(`[data-sea-go="${id}"]`);
    if (go) go.click();
  }, seaId);
  await waitBoard(page, expectedRegion);
  await page.evaluate(() => {
    const v = window.__reef3dView && window.__reef3dView();
    if (v && v.flyIn) v.flyIn.t0 = performance.now() - 9500;
  });
  await page.waitForTimeout(600);
  await dismissAll(page);
}

async function auditScreen(page, label, runBench = false) {
  return await page.evaluate(({ lbl, bench }) => {
    const vw = window.innerWidth, vh = window.innerHeight;
    const isVis = (el) => {
      if (!el || !el.isConnected) return false;
      for (let p = el; p; p = p.parentElement) {
        const st = getComputedStyle(p);
        if (st.display === 'none' || st.visibility === 'hidden' || parseFloat(st.opacity) < 0.08) return false;
      }
      const r = el.getBoundingClientRect();
      return r.width > 2 && r.height > 2;
    };

    const sels = [
      '.r3-hud', '.r3-topbtn', '.r3-menubtn', '.rb-actions > button',
      '.r3-cine-banner', '.r3-person-guide', '.r3-map-close', '.r3-map-tab',
      '.r3-sea-tag', '.jmb-close'
    ];
    const items = [], seen = new Set();
    for (const sel of sels) {
      document.querySelectorAll(sel).forEach(el => {
        if (seen.has(el) || !isVis(el)) return;
        seen.add(el);
        const r = el.getBoundingClientRect();
        const clipped = r.left < -1 || r.top < -1 || r.right > vw + 1 || r.bottom > vh + 1;
        items.push({
          el,
          tag: el.tagName + '.' + Array.from(el.classList).slice(0, 2).join('.'),
          text: (el.innerText || el.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 28),
          x: Math.round(r.left), y: Math.round(r.top), r: Math.round(r.right), b: Math.round(r.bottom),
          w: Math.round(r.width), h: Math.round(r.height),
          clipped
        });
      });
    }

    const overlaps = [];
    for (let i = 0; i < items.length; i++) {
      for (let j = i + 1; j < items.length; j++) {
        const a = items[i], b = items[j];
        if (a.el.contains(b.el) || b.el.contains(a.el)) continue;
        const ox = Math.min(a.r, b.r) - Math.max(a.x, b.x);
        const oy = Math.min(a.b, b.b) - Math.max(a.y, b.y);
        if (ox > 1 && oy > 1) {
          overlaps.push({ a: a.tag + '(' + a.text + ')', b: b.tag + '(' + b.text + ')', ox, oy });
        }
      }
    }

    const tightGaps = [];
    const hud = items.find(i => i.tag.includes('r3-hud'));
    if (hud) {
      for (const btn of items) {
        if (btn === hud) continue;
        if (btn.tag.includes('r3-topbtn') || btn.tag.includes('rb-roll') || btn.tag.includes('rb-map') || btn.tag.includes('r3-menubtn')) {
          const gap = btn.x - hud.r;
          const vOverlap = Math.min(hud.b, btn.b) - Math.max(hud.y, btn.y);
          if (vOverlap > 0 && gap < 6) tightGaps.push({ hud: hud.text, btn: btn.tag, gap });
        }
      }
    }

    const modalClipped = [];
    document.querySelectorAll('.r3-menu.open, .r3-map-card, .r3-panel-card, .jp-card, .r3-cine-banner').forEach(el => {
      if (!isVis(el)) return;
      const r = el.getBoundingClientRect();
      if (r.left < -1 || r.top < -1 || r.right > vw + 1 || r.bottom > vh + 1) {
        modalClipped.push({ cls: el.className.toString().slice(0, 36), x: Math.round(r.left), y: Math.round(r.top), r: Math.round(r.right), b: Math.round(r.bottom), vw, vh });
      }
    });

    // Check sea chart tag clipping inside .r3-sea-chart
    const seaTagClipped = [];
    const chart = document.querySelector('.r3-sea-chart');
    if (chart && isVis(chart)) {
      const cr = chart.getBoundingClientRect();
      chart.querySelectorAll('.r3-sea-tag').forEach(t => {
        if (!isVis(t)) return;
        const tr = t.getBoundingClientRect();
        if (tr.left < cr.left - 2 || tr.right > cr.right + 2 || tr.top < cr.top - 2 || tr.bottom > cr.bottom + 2) {
          seaTagClipped.push({ text: t.textContent.trim(), tr: [Math.round(tr.left), Math.round(tr.top), Math.round(tr.right), Math.round(tr.bottom)], cr: [Math.round(cr.left), Math.round(cr.top), Math.round(cr.right), Math.round(cr.bottom)] });
        }
      });
    }

    let perf = null;
    try {
      const v = window.__reef3dView && window.__reef3dView();
      if (v && v.renderer) {
        const info = v.renderer.info;
        let meshes = 0, trans = 0, stdPhong = 0, ptLights = 0, outMeshes = 0;
        v.scene.traverse(o => {
          if (o.isPointLight && o.visible) ptLights++;
          if (o.isMesh && o.visible) {
            meshes++;
            for (const m of [].concat(o.material)) {
              if (!m) continue;
              if (m.transparent) trans++;
              if (m.isMeshStandardMaterial || m.isMeshPhongMaterial) stdPhong++;
            }
          }
        });
        if (v.livingWorld && v.livingWorld.root) {
          const og = v.livingWorld.root.children.find(c => /^RegionOutskirts/.test(c.name || ''));
          if (og) og.traverse(o => { if (o.isMesh) outMeshes++; });
        }
        let benchRes = null;
        if (bench && window.__reef3dBench) benchRes = window.__reef3dBench(4);
        perf = {
          calls: info.render.calls, tris: info.render.triangles,
          geoms: info.memory.geometries, texs: info.memory.textures,
          dpr: +(v.renderer.getPixelRatio()).toFixed(2),
          shadowOn: !!(v.renderer.shadowMap && v.renderer.shadowMap.enabled),
          meshes, trans, stdPhong, ptLights, outMeshes, bench: benchRes
        };
      }
    } catch (_) {}

    return {
      label: lbl, vw, vh, overlaps, tightGaps, seaTagClipped,
      clipped: items.filter(x => x.clipped).map(({ el, ...rest }) => rest),
      modalClipped, perf
    };
  }, { lbl: label, bench: runBench });
}

const PROFILES = [
  { name: 'xs-port', width: 375, height: 812, dpr: 3, touch: true, mobile: true, ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1' },
  { name: 'xs-land', width: 812, height: 375, dpr: 3, touch: true, mobile: true, ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1' },
  { name: 'tab-port', width: 768, height: 1024, dpr: 2, touch: true, mobile: false },
  { name: 'tab-land', width: 1024, height: 768, dpr: 2, touch: true, mobile: false },
  { name: 'desktop', width: 1440, height: 900, dpr: 1, touch: false, mobile: false }
];

const ALL_REGIONS = [
  ['town', 'town'],
  ['beach', 'beach'],
  ['light', 'light'],
  ['lagoon', 'lagoon'],
  ['reef', 'patterns'],
  ['caves', 'caves'],
  ['deck', 'captain']
];

(async () => {
  const { srv, port } = await startServer();
  const execPath = findChrome();
  const browser = await chromium.launch({
    executablePath: execPath,
    headless: true,
    args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist']
  });

  const failures = [];
  const summary = { profiles: {} };

  function checkClean(res, opts = {}) {
    if (res.overlaps.length) failures.push(`${res.label}: overlaps ${JSON.stringify(res.overlaps)}`);
    if (res.tightGaps.length) failures.push(`${res.label}: tight HUD gap ${JSON.stringify(res.tightGaps)}`);
    if (res.clipped.length) failures.push(`${res.label}: clipped ${JSON.stringify(res.clipped)}`);
    if (res.modalClipped.length) failures.push(`${res.label}: modalClipped ${JSON.stringify(res.modalClipped)}`);
    if (res.seaTagClipped.length) failures.push(`${res.label}: seaTagClipped ${JSON.stringify(res.seaTagClipped)}`);
    if (opts.maxCalls && res.perf && res.perf.calls > opts.maxCalls) {
      failures.push(`${res.label}: draw calls ${res.perf.calls} > budget ${opts.maxCalls}`);
    }
    if (opts.expectNoShadow && res.perf && res.perf.shadowOn) {
      failures.push(`${res.label}: live shadowMap should be disabled on mobile baked board`);
    }
    if (opts.maxOutMeshes != null && res.perf && res.perf.outMeshes > opts.maxOutMeshes) {
      failures.push(`${res.label}: RegionOutskirts unmerged (${res.perf.outMeshes} > ${opts.maxOutMeshes})`);
    }
  }

  async function snap(page, filename) {
    if (SHOTS_DIR) await page.screenshot({ path: path.join(SHOTS_DIR, filename) });
  }

  try {
    for (const prof of PROFILES) {
      console.log(`\n=== ${prof.name} (${prof.width}x${prof.height} dpr=${prof.dpr}) ===`);
      const ctxOpts = { viewport: { width: prof.width, height: prof.height }, deviceScaleFactor: prof.dpr, hasTouch: prof.touch, isMobile: prof.mobile };
      if (prof.ua) ctxOpts.userAgent = prof.ua;
      const ctx = await browser.newContext(ctxOpts);
      const page = await ctx.newPage();
      const errors = [];
      page.on('pageerror', e => errors.push('PAGEERROR: ' + e.message));
      page.on('console', m => { if (m.type() === 'error') errors.push('CONSOLE: ' + m.text()); });

      await page.addInitScript(() => {
        try {
          localStorage.setItem('cc-theme', 'light');
          localStorage.setItem('cc-calm', '0');
          const allIds = ['menu-and-travel','coral-classroom','sea-chart','what-you-know','my-words','story-lagoon','harbor-town','echo-caves','pattern-reef','bottle-beach','lighthouse','captains-deck','harbor-town-board','region-worlds','richer-regions-and-voyages','people-places-and-richer-music','gentle-hops-and-lucky-blocks'];
          ['guest','wendy','p-wendy','adult-1','profile-1'].forEach(k => localStorage.setItem('cc-new-seen-' + k, JSON.stringify(allIds)));
        } catch (_) {}
      });

      await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(850);
      const profRes = [];

      // 0. Lobby
      const rLobby = await auditScreen(page, `${prof.name}:lobby`);
      checkClean(rLobby); profRes.push(rLobby);

      // Enter Wendy
      await page.evaluate(() => {
        const b = Array.from(document.querySelectorAll('button')).find(x => /wendy/i.test(x.textContent || ''));
        if (b) b.click();
      });
      await waitBoard(page, 'cove');
      await page.waitForTimeout(450);

      // 1. Coral Cove Mario Party intro banner (elevated 360° fly-in overview camera)
      const rIntro = await auditScreen(page, `${prof.name}:cove-intro`);
      checkClean(rIntro, prof.name === 'xs-port' ? { maxCalls: 110, expectNoShadow: true } : {});
      profRes.push(rIntro);
      if (prof.name === 'xs-port' || prof.name === 'xs-land') await snap(page, `${prof.name}-01-intro.png`);

      // 2. Coral Cove Day with 145 shells & 14 pearls
      await dismissAll(page);
      await setPopulatedHud(page);
      await page.waitForTimeout(150);
      const rCove = await auditScreen(page, `${prof.name}:cove-day`, prof.name === 'xs-port');
      checkClean(rCove, prof.name === 'xs-port' ? { maxCalls: 90, expectNoShadow: true } : {});
      profRes.push(rCove);
      await snap(page, `${prof.name}-02-cove-day.png`);

      // 3. Pause Menu
      await page.evaluate(() => { const b = document.querySelector('.r3-menubtn'); if (b) b.click(); });
      await page.waitForTimeout(280);
      const rMenu = await auditScreen(page, `${prof.name}:menu`);
      checkClean(rMenu); profRes.push(rMenu);
      if (prof.name === 'xs-port' || prof.name === 'xs-land') await snap(page, `${prof.name}-03-menu.png`);
      await page.evaluate(() => { const b = document.querySelector('.r3-menubtn'); if (b) b.click(); });
      await page.waitForTimeout(180);

      // 4. Local Map + Sea Chart
      await page.evaluate(() => { const b = document.querySelector('.r3-top-map, [data-r3-map]'); if (b) b.click(); });
      await page.waitForTimeout(300);
      const rLMap = await auditScreen(page, `${prof.name}:local-map`);
      checkClean(rLMap); profRes.push(rLMap);
      if (prof.name === 'xs-land') await snap(page, `${prof.name}-04-localmap.png`);
      await page.evaluate(() => { const b = document.querySelector('.r3-map-tab[data-sea-tab="sea"]'); if (b) b.click(); });
      await page.waitForTimeout(300);
      const rSMap = await auditScreen(page, `${prof.name}:sea-map`);
      checkClean(rSMap); profRes.push(rSMap);
      await snap(page, `${prof.name}-04-seamap.png`);
      await dismissAll(page);

      // 5. Bok's Item Shop + Minigame Corner Back-button check (on xs-port & desktop)
      if (prof.name === 'xs-port' || prof.name === 'xs-land' || prof.name === 'desktop') {
        await page.evaluate(() => { const b = document.querySelector('.r3-menubtn'); if (b) b.click(); });
        await page.waitForTimeout(220);
        await page.evaluate(() => {
          const b = Array.from(document.querySelectorAll('.r3-menu button')).find(x => /Item shop/i.test(x.textContent || ''));
          if (b) b.click();
        });
        await page.waitForTimeout(350);
        const rShop = await auditScreen(page, `${prof.name}:shop`);
        checkClean(rShop); profRes.push(rShop);
        await snap(page, `${prof.name}-05-shop.png`);
        await dismissAll(page);

        // Minigame Corner: open first game and confirm Back button exists
        await page.evaluate(() => { const b = document.querySelector('.r3-menubtn'); if (b) b.click(); });
        await page.waitForTimeout(220);
        await page.evaluate(() => {
          const b = Array.from(document.querySelectorAll('.r3-menu button')).find(x => /Minigames/i.test(x.textContent || ''));
          if (b) b.click();
        });
        await page.waitForTimeout(300);
        const hasCornerClose = await page.evaluate(() => !!document.querySelector('.r3-corner [data-close]'));
        if (!hasCornerClose) failures.push(`${prof.name}: Minigame Corner missing Close button`);
        await page.evaluate(() => { const g = document.querySelector('.r3-corner [data-game]'); if (g) g.click(); });
        await page.waitForTimeout(300);
        const hasIntroBack = await page.evaluate(() => !!document.querySelector('.r3-mini [data-skip]'));
        if (!hasIntroBack) failures.push(`${prof.name}: Minigame intro card missing Back button`);
        if (prof.name === 'xs-port') await snap(page, `${prof.name}-06-minigame-intro.png`);
        await dismissAll(page);
      }

      // 6. Visit regions (all 7 on xs-port; Harbor Town + Captain's Deck on all other viewports)
      const regList = prof.name === 'xs-port' ? ALL_REGIONS : [['town', 'town'], ['deck', 'captain']];
      for (const [seaId, rid] of regList) {
        await sailTo(page, seaId, rid);
        await setPopulatedHud(page);
        await page.waitForTimeout(150);
        const doBench = prof.name === 'xs-port' && (rid === 'town' || rid === 'light' || rid === 'caves' || rid === 'beach');
        const rReg = await auditScreen(page, `${prof.name}:region-${rid}`, doBench);
        checkClean(rReg, prof.name === 'xs-port' ? { maxCalls: 65, expectNoShadow: true, maxOutMeshes: 4 } : {});
        profRes.push(rReg);
        if (rid === 'captain' || rid === 'town' || (prof.name === 'xs-port' && (rid === 'light' || rid === 'beach' || rid === 'caves'))) {
          await snap(page, `${prof.name}-region-${rid}.png`);
        }
      }

      // 7. NPC Encounter Intro & Split-screen Lesson on Harbor Town
      if (prof.name === 'xs-port' || prof.name === 'tab-port' || prof.name === 'desktop') {
        await sailTo(page, 'town', 'town');
        await page.evaluate(() => {
          const b = document.querySelector('.r3-person-label:not([hidden]), .r3-person-guide:not([hidden])');
          if (b) b.click();
        });
        await page.waitForTimeout(650);
        const rNpc = await auditScreen(page, `${prof.name}:npc-intro`);
        checkClean(rNpc); profRes.push(rNpc);
        await snap(page, `${prof.name}-07-npc-intro.png`);
        await page.evaluate(() => {
          const b = document.querySelector('.r3-person-panel .r3-btn.main, .r3-person-panel .r3-btn');
          if (b) b.click();
        });
        await page.waitForTimeout(650);
        await snap(page, `${prof.name}-08-npc-lesson.png`);
      }

      if (errors.length) failures.push(`${prof.name}: runtime errors ${JSON.stringify(errors)}`);

      for (const r of profRes) {
        const p = r.perf ? ` [calls=${r.perf.calls} tris=${r.perf.tris} sh=${r.perf.shadowOn} std=${r.perf.stdPhong} tr=${r.perf.trans} out=${r.perf.outMeshes}${r.perf.bench ? ` still=${r.perf.bench.still}ms mov=${r.perf.bench.moving}ms` : ''}]` : '';
        console.log(`  ${r.label}: OK${p}`);
      }
      summary.profiles[prof.name] = { errors, checks: profRes };
      await ctx.close();
    }
  } finally {
    await browser.close();
    srv.close();
  }

  if (SHOTS_DIR) {
    fs.writeFileSync(path.join(SHOTS_DIR, 'qa_report.json'), JSON.stringify(summary, null, 2));
  }

  if (failures.length) {
    console.error('\nCROSS-DEVICE QA FAILURES:');
    for (const f of failures) console.error('  -', f);
    process.exit(1);
  }
  console.log('\nPASSED: 0 errors, 0 overlaps, 0 clipping, and all iPhone XS mobile WebGL budgets met across all 5 viewports!');
})();
