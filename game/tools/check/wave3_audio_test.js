'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..', '..');
const REEF_RADIO_JS = path.join(ROOT, 'src', 'js', 'reef-radio.js');
const MANIFEST_JSON = path.join(ROOT, 'assets', 'audio', 'cast', 'manifest.json');

const EXPECTED_CAST_IDS = [
  'shelly',
  'lumi',
  'cafe-seahorse',
  'restaurant-otter',
  'shop-octopus',
  'taxi-squid',
  'subway-ray',
  'hotel-whale',
  'pharmacy-shrimp',
  'friend-seal',
  'bok',
  'mira',
  'echo',
  'pip',
  'jisu',
  'hana',
  'captain-bay'
];

function createHarness(opts = {}) {
  let soundEnabled = opts.soundEnabled !== undefined ? !!opts.soundEnabled : true;
  let nextTimerId = 1;
  const timers = new Map();
  const speechCalls = [];
  const synthCalls = [];
  const audioPlays = [];
  const duckCalls = [];
  let speechStopCount = 0;

  function FakeAudio() {
    this.src = '';
    this.playbackRate = 1;
    this.defaultPlaybackRate = 1;
    this.paused = false;
    this.duration = 0;
    this.onended = null;
    this.onerror = null;
    this.pause = () => { this.paused = true; };
    this.play = () => {
      audioPlays.push({ src: this.src, playbackRate: this.playbackRate });
      if (opts.failAudio) return Promise.reject(new Error('Audio play blocked'));
      return Promise.resolve();
    };
  }

  const headChildren = [];
  const bodyChildren = [];
  const elementsById = new Map();

  function makeEl(tag) {
    const attrs = {};
    const el = {
      tagName: String(tag || 'div').toUpperCase(),
      id: '',
      className: '',
      textContent: '',
      _innerHTML: '',
      parentNode: null,
      listeners: {},
      setAttribute(k, v) { attrs[k] = String(v); },
      getAttribute(k) { return attrs[k] || null; },
      addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); },
      appendChild(child) {
        child.parentNode = this;
        if (child.id) elementsById.set(child.id, child);
        return child;
      },
      removeChild(child) {
        child.parentNode = null;
        if (child.id) elementsById.delete(child.id);
        return child;
      }
    };
    Object.defineProperty(el, 'innerHTML', {
      get() { return el._innerHTML; },
      set(v) { el._innerHTML = String(v); }
    });
    return el;
  }

  const fakeDocument = {
    head: {
      appendChild(child) {
        headChildren.push(child);
        if (child.id) elementsById.set(child.id, child);
        return child;
      }
    },
    body: {
      appendChild(child) {
        child.parentNode = fakeDocument.body;
        bodyChildren.push(child);
        if (child.id) elementsById.set(child.id, child);
        return child;
      },
      removeChild(child) {
        child.parentNode = null;
        const idx = bodyChildren.indexOf(child);
        if (idx >= 0) bodyChildren.splice(idx, 1);
        if (child.id) elementsById.delete(child.id);
        return child;
      }
    },
    createElement: (tag) => makeEl(tag),
    getElementById: (id) => elementsById.get(id) || null
  };

  const sandbox = {
    console,
    Math,
    Promise,
    Date,
    Object,
    Array,
    String,
    Number,
    Boolean,
    JSON,
    Audio: FakeAudio,
    document: fakeDocument,
    Sound: {
      isEnabled: () => soundEnabled
    },
    Speech: {
      speak: (text, speakOpts) => { speechCalls.push({ text, opts: speakOpts || {} }); },
      stop: () => { speechStopCount++; }
    },
    SpeechSynthesisUtterance: function (text) {
      this.text = text;
      this.lang = '';
      this.pitch = 1;
      this.rate = 1;
    },
    speechSynthesis: {
      speak: (u) => { synthCalls.push(u); }
    },
    reefMusicSpeechDuck: (active, forceReset) => {
      duckCalls.push({ active: !!active, forceReset: !!forceReset });
    },
    Learner: opts.Learner || {
      due: () => [
        { key: '물 주세요', text: '물 주세요', lang: 'ko', channel: 'hear', due: 1 }
      ]
    },
    S: opts.S || {
      myWords: [
        { ko: '얼마예요?', en: 'How much is it?' },
        { ko: '물 주세요', en: 'Water, please.' }
      ]
    },
    TOWN_FOLK: opts.TOWN_FOLK || [
      {
        id: 'cafe',
        en: 'Cafe owner',
        nodes: {
          a: {
            t: ['어서 오세요. 뭐 드릴까요?', 'Welcome. What can I get you?'],
            c: [
              { ko: '아이스 아메리카노 한 잔 주세요.', en: 'One iced americano, please.', g: 'best' }
            ]
          }
        }
      },
      {
        id: 'hotel',
        en: 'Hotel desk',
        nodes: {
          a: {
            t: ['체크인하시겠어요?', 'Would you like to check in?'],
            c: [
              { ko: '네, 예약했어요.', en: 'Yes, I have a reservation.', g: 'best' }
            ]
          }
        }
      }
    ],
    setTimeout: (fn, ms) => {
      const id = nextTimerId++;
      timers.set(id, { fn, ms });
      return id;
    },
    clearTimeout: (id) => {
      timers.delete(id);
    }
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;

  const code = fs.readFileSync(REEF_RADIO_JS, 'utf8');
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox);

  return {
    VoiceCast: sandbox.VoiceCast,
    ReefRadio: sandbox.ReefRadio,
    speechCalls,
    synthCalls,
    audioPlays,
    duckCalls,
    timers,
    bodyChildren,
    get speechStopCount() { return speechStopCount; },
    setSoundEnabled(v) { soundEnabled = !!v; },
    fireNextTimer() {
      const first = timers.entries().next();
      if (first.done) return false;
      const [id, entry] = first.value;
      timers.delete(id);
      entry.fn();
      return true;
    }
  };
}

async function flushPromises() {
  for (let i = 0; i < 10; i++) await Promise.resolve();
}

(async () => {
  // 1. Validate manifest.json
  assert(fs.existsSync(MANIFEST_JSON), 'manifest.json must exist');
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_JSON, 'utf8'));
  assert.strictEqual(manifest.version, 1);
  assert.strictEqual(manifest.offlinePack, true);
  assert.strictEqual(Object.keys(manifest.cast).length, 17, 'manifest must contain 17 cast members');
  for (const id of EXPECTED_CAST_IDS) {
    assert(manifest.cast[id], `manifest missing cast profile: ${id}`);
    assert.strictEqual(manifest.cast[id].id, id);
    assert(typeof manifest.cast[id].pitch === 'number');
    assert(typeof manifest.cast[id].rate === 'number');
    assert(typeof manifest.cast[id].timbre === 'string' && manifest.cast[id].timbre.length > 0);
    assert(typeof manifest.cast[id].clipBase === 'string' && manifest.cast[id].clipBase.includes(id));
  }
  assert(Object.keys(manifest.clips).length >= 17, 'manifest should include core phrases');

  // 2. Verify all 17 VoiceCast profiles in reef-radio.js
  const h1 = createHarness();
  assert.strictEqual(h1.VoiceCast.IDS.length, 17, 'VoiceCast.IDS must have 17 members');
  assert.deepStrictEqual(Array.from(h1.VoiceCast.IDS), EXPECTED_CAST_IDS);
  const seenSignatures = new Set();
  for (const id of EXPECTED_CAST_IDS) {
    const prof = h1.VoiceCast.get(id);
    assert(prof, `VoiceCast.get(${id}) must return profile`);
    assert.strictEqual(prof.pitch, manifest.cast[id].pitch, `pitch mismatch for ${id}`);
    assert.strictEqual(prof.rate, manifest.cast[id].rate, `rate mismatch for ${id}`);
    assert.strictEqual(prof.timbre, manifest.cast[id].timbre, `timbre mismatch for ${id}`);
    assert.strictEqual(prof.clipBase, manifest.cast[id].clipBase, `clipBase mismatch for ${id}`);
    seenSignatures.add(`${prof.pitch}:${prof.rate}:${prof.timbre}`);
  }
  assert.strictEqual(seenSignatures.size, 17, 'all 17 cast members must have distinct voice profiles');

  // 3. Mute safety: Sound.isEnabled() === false never speaks
  const muted = createHarness({ soundEnabled: false });
  const muteRes = await muted.VoiceCast.speakAs('shelly', '안녕하세요');
  assert.strictEqual(muteRes, false, 'speakAs must return false when muted');
  assert.strictEqual(muted.speechCalls.length, 0, 'muted speakAs must never call Speech.speak');
  assert.strictEqual(muted.audioPlays.length, 0, 'muted speakAs must never call Audio.play');
  assert.strictEqual(muted.synthCalls.length, 0, 'muted speakAs must never call speechSynthesis.speak');
  assert.strictEqual(muted.ReefRadio.play(), false, 'ReefRadio.play must return false when muted');
  assert.strictEqual(muted.speechCalls.length, 0, 'muted ReefRadio.play must never call Speech.speak');

  // 4. Cached clip manifest lookup vs Speech.speak fallback
  const clipH = createHarness();
  clipH.VoiceCast.setManifest({
    clips: {
      'cafe-seahorse|아이스 아메리카노 한 잔 주세요': {
        residentId: 'cafe-seahorse',
        ko: '아이스 아메리카노 한 잔 주세요',
        file: 'ice-americano.mp3',
        synthesized: true
      }
    }
  });
  // Cached clip plays via Audio
  clipH.VoiceCast.speakAs('cafe-seahorse', '아이스 아메리카노 한 잔 주세요.');
  await flushPromises();
  assert.strictEqual(clipH.audioPlays.length, 1, 'cached clip must play via Audio');
  assert.strictEqual(clipH.audioPlays[0].src, 'assets/audio/cast/cafe-seahorse/ice-americano.mp3');
  assert.strictEqual(clipH.speechCalls.length, 0, 'cached clip should not fall back when Audio succeeds');

  // Uncached phrase falls back to Speech.speak with resident pitch/rate
  await clipH.VoiceCast.speakAs('hotel-whale', '체크인하고 싶어요');
  assert.strictEqual(clipH.speechCalls.length, 1);
  assert.strictEqual(clipH.speechCalls[0].text, '체크인하고 싶어요');
  assert.strictEqual(clipH.speechCalls[0].opts.pitch, 0.78);
  assert.strictEqual(clipH.speechCalls[0].opts.rate, 0.82);
  assert.strictEqual(clipH.speechCalls[0].opts.residentId, 'hotel-whale');

  // Failed Audio playback falls back smoothly to Speech.speak
  const failAudioH = createHarness({ failAudio: true });
  failAudioH.VoiceCast.setManifest({
    clips: {
      'shelly|안녕하세요': { url: 'assets/audio/cast/shelly/hi.mp3', synthesized: true }
    }
  });
  await failAudioH.VoiceCast.speakAs('shelly', '안녕하세요');
  await flushPromises();
  assert.strictEqual(failAudioH.speechCalls.length, 1, 'failed Audio playback must fall back to Speech.speak');
  assert.strictEqual(failAudioH.speechCalls[0].opts.pitch, 1.06);

  // 5. ReefRadio playlist generation, Korean -> pause -> English -> Korean sequence, controls, and ducking
  const radioH = createHarness();
  const playlist = radioH.ReefRadio.buildPlaylist();
  assert(playlist.length >= 4, 'playlist should combine Learner.due, S.myWords, and TOWN_FOLK');
  assert.strictEqual(playlist[0].ko, '물 주세요', 'Learner.due() item should be prioritized first');
  assert.strictEqual(playlist[0].en, 'Water, please.', 'English gloss should be enriched from S.myWords');
  const townCafe = playlist.find((p) => p.ko.includes('어서 오세요'));
  assert(townCafe && townCafe.residentId === 'cafe-seahorse', 'town cafe line should map to cafe-seahorse');

  assert.strictEqual(radioH.ReefRadio.play(), true);
  assert.strictEqual(radioH.ReefRadio.getState().step, 'ko1');
  assert(radioH.duckCalls.some((d) => d.active === true), 'ReefRadio.play must duck ambient music');
  assert.strictEqual(radioH.speechCalls.length, 1);
  assert.strictEqual(radioH.speechCalls[0].text, '물 주세요');

  // Step 2: pause (no new speech)
  assert.strictEqual(radioH.fireNextTimer(), true);
  assert.strictEqual(radioH.ReefRadio.getState().step, 'pause');
  assert.strictEqual(radioH.speechCalls.length, 1);

  // Step 3: English
  assert.strictEqual(radioH.fireNextTimer(), true);
  assert.strictEqual(radioH.ReefRadio.getState().step, 'en');
  assert.strictEqual(radioH.speechCalls.length, 2);
  assert.strictEqual(radioH.speechCalls[1].text, 'Water, please.');

  // Step 4: Korean repeat
  assert.strictEqual(radioH.fireNextTimer(), true);
  assert.strictEqual(radioH.ReefRadio.getState().step, 'ko2');
  assert.strictEqual(radioH.speechCalls.length, 3);
  assert.strictEqual(radioH.speechCalls[2].text, '물 주세요');

  // Advances to next track
  assert.strictEqual(radioH.fireNextTimer(), true);
  assert.strictEqual(radioH.ReefRadio.getState().index, 1);
  assert.strictEqual(radioH.ReefRadio.getState().step, 'ko1');

  // Rate, next, pause, close
  assert.strictEqual(radioH.ReefRadio.setRate(0.75), 0.75);
  radioH.ReefRadio.next();
  assert.strictEqual(radioH.ReefRadio.getState().index, 2);
  radioH.ReefRadio.pause();
  assert.strictEqual(radioH.ReefRadio.getState().playing, false);
  assert(radioH.duckCalls.some((d) => d.active === false), 'ReefRadio.pause must release music ducking');

  // 6. XSS safety in ReefRadio modal DOM
  const xssH = createHarness({
    Learner: { due: () => [{ key: '안녕<script>alert(1)</script>', text: '안녕<script>alert(1)</script>' }] },
    S: { myWords: [{ ko: '물<img src=x onerror=alert(1)>', en: '<script>evil()</script>' }] },
    TOWN_FOLK: []
  });
  const modal = xssH.ReefRadio.open();
  assert(modal && typeof modal.innerHTML === 'string', 'open() must render modal');
  assert(!modal.innerHTML.includes('<script>'), 'raw <script> tag must never appear in modal HTML');
  assert(!modal.innerHTML.includes('<img src=x'), 'raw <img> injection must never appear in modal HTML');
  assert(modal.innerHTML.includes('&lt;script&gt;'), 'malicious input must be HTML-escaped');
  xssH.ReefRadio.close();
  assert.strictEqual(xssH.ReefRadio.getState().open, false);

  console.log('Passed wave3_audio_test: 17 VoiceCast profiles, mute safety, manifest.json, ReefRadio KO->pause->EN->KO, ducking, and XSS safety.');
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
