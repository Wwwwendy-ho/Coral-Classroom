  /* ---------- The sea chart: every region of Coral Classroom on one map ----------
     The treasure map gains a second page, The sea: a drawn chart with an island for each region of the language
     school (see the architecture doc). Coral Cove, the flashcard reef, is in the middle and is where you are;
     the others show what they will teach and open one by one as they're built (open, with a `go` function that
     starts it, and the icon on its button). Story Lagoon (lagoon.js) was the first, Harbor Town (town.js) the second, Echo Caves (caves.js) the third, Pattern Reef (patterns.js) the fourth, Bottle Beach (beach.js) the fifth and the Lighthouse (light.js) the sixth. Only profiles with a language
     course see it for now (reefCourseOn). Tapping an island shows its card; Coral Cove's card leads back to the
     board's own map. */
  var REEF_REGIONS = [
    { id:'cove', say:'Coral Cove, for vocabulary and memory.', name:'Coral Cove', teaches:'Vocabulary and memory', x:150, y:198, open:true,
      about:'The flashcard reef. Every word you meet anywhere ends up here, reviewed just when you are about to forget it.' },
    { id:'deck', say:'Captain\'s Deck, for your plan and progress.', name:'Captain\'s Deck', teaches:'Plan and progress', x:150, y:58, open:true, go:'openCaptain', icon:'anchor',
      about:'Today\'s voyage, your course with its dates, checkpoints, and what you can now do.' },
    { id:'lagoon', say:'Story Lagoon, for listening and reading.', name:'Story Lagoon', teaches:'Listening and reading', x:62, y:124, open:true, go:'openLagoon', icon:'story',
      about:'Short stories and conversations made from words you know, to listen to first and then read.' },
    { id:'caves', say:'Echo Caves, for pronunciation.', name:'Echo Caves', teaches:'Pronunciation', x:238, y:124, open:true, go:'openCaves', icon:'mic',
      about:'The sounds you mix up, the sound rules of Korean, and shadowing the voice with your pitch shown beside it.' },
    { id:'town', say:'Harbor Town, for conversation.', name:'Harbor Town', teaches:'Conversation', x:52, y:252, open:true, go:'openTown', icon:'talk',
      about:'Townsfolk for each part of your trip: a cafe, a taxi, a shop, the hotel and a new friend. Listen, then answer in Korean.' },
    { id:'reef', say:'Pattern Pier, for grammar.', name:'Pattern Pier', teaches:'Grammar', x:248, y:252, open:true, go:'openPatterns', icon:'sentence',
      about:'A painted wooden pier over harbor water. Build Korean sentence patterns one piece at a time.' },
    { id:'beach', say:'Bottle Beach, for writing.', name:'Bottle Beach', teaches:'Writing', x:92, y:340, open:true, go:'openBeach', icon:'bottle',
      about:'Messages in bottles, a travel journal, and a pen-pal who writes back.' },
    { id:'light', say:'The Lighthouse, for culture and real life.', name:'The Lighthouse', teaches:'Culture and real life', x:210, y:340, open:true, go:'openLight', icon:'lighthouse', openAs:'the Lighthouse',
      about:'Real menus, signs and tickets, and the manners that go with them.' }
  ];
  // Each island's picture, drawn around (0, 0) in map ink and soft colour
  var SEA_ART = {
    cove: '<path d="M-14 6c-2-8 1-14 4-18M-14 6c-6-5-9-9-9-15M-14 6c5-4 9-10 9-17M4 6c0-9 3-13 7-17M4 6c-5-6-6-11-5-17M14 6c3-6 7-8 10-11" stroke="#e8604e" stroke-width="3.2" stroke-linecap="round" fill="none"/><circle cx="-23" cy="-9" r="2.4" fill="#e8604e"/><circle cx="11" cy="-11" r="2.4" fill="#e8604e"/><circle cx="24" cy="-5" r="2.4" fill="#e8604e"/>',
    deck: '<circle r="13" fill="none" stroke="#7a4f22" stroke-width="3"/><circle r="4" fill="#7a4f22"/><path d="M0-21V21M-21 0H21M-15-15 15 15M15-15-15 15" stroke="#7a4f22" stroke-width="2.4" stroke-linecap="round"/>',
    lagoon: '<path d="M-16-2h14v14h-14zM2-2h14v14H2z" fill="#fff8e6" stroke="#7a4f22" stroke-width="2" stroke-linejoin="round"/><path d="M-13 3h8M-13 7h8M5 3h8M5 7h8" stroke="#2f8f95" stroke-width="1.6" stroke-linecap="round"/><path d="M-2-2c0-4 4-6 4-6" stroke="#7a4f22" stroke-width="1.6" fill="none"/>',
    caves: '<path d="M-20 10c0-16 8-26 20-26S20-6 20 10z" fill="#6f6a5c" stroke="#4a3115" stroke-width="2"/><path d="M-9 10c0-9 4-14 9-14s9 5 9 14z" fill="#2b2a26"/><path d="M24-12c3 3 3 7 0 10M28-16c5 5 5 13 0 18" stroke="#2f8f95" stroke-width="2" fill="none" stroke-linecap="round"/>',
    town: '<path d="M-20 10V-4l8-7 8 7v14zM-2 10V-8l9-8 9 8v18z" fill="#fff8e6" stroke="#7a4f22" stroke-width="2" stroke-linejoin="round"/><path d="M-21-3l9-9 9 9M-3-7l10-10 10 10" fill="none" stroke="#c2553e" stroke-width="3" stroke-linejoin="round"/><path d="M-14 10V3h4v7M5 10V2h4v8" fill="#2f8f95"/><path d="M18 10h12M22 10v5M28 10v5" stroke="#7a4f22" stroke-width="2"/>',
    reef: '<rect x="-17" y="-2" width="11" height="11" rx="2" fill="#2f8f95"/><rect x="-5" y="-2" width="11" height="11" rx="2" fill="#e8a33d"/><rect x="7" y="-2" width="11" height="11" rx="2" fill="#2f8f95"/><rect x="-11" y="-14" width="11" height="11" rx="2" fill="#e8604e"/><rect x="1" y="-14" width="11" height="11" rx="2" fill="#7a4fc2"/>',
    beach: '<g transform="rotate(-28)"><rect x="-6" y="-12" width="12" height="20" rx="5" fill="#8fd3a8" stroke="#2f6b4f" stroke-width="2"/><rect x="-3" y="-18" width="6" height="7" rx="1.5" fill="#8fd3a8" stroke="#2f6b4f" stroke-width="2"/><rect x="-3" y="-21" width="6" height="4" rx="1" fill="#a8814f"/><path d="M-3-4h6M-3 0h6" stroke="#fff8e6" stroke-width="1.6"/></g>',
    light: '<path d="M-7 12l3-26h8l3 26z" fill="#fff8e6" stroke="#7a4f22" stroke-width="2" stroke-linejoin="round"/><path d="M-6 4h12M-5-4h10" stroke="#c2553e" stroke-width="4"/><rect x="-6" y="-21" width="12" height="7" rx="1.5" fill="#ffd36b" stroke="#7a4f22" stroke-width="2"/><path d="M-4-23l4-5 4 5" fill="#c2553e"/><path d="M8-18l18-7M8-17l18 4" stroke="#ffd36b" stroke-width="2.4" stroke-linecap="round" opacity=".9"/>'
  };
  var SEA_SKILLS = [
    { id:'hear', label:'Hear', icon:'👂' },
    { id:'read', label:'Read', icon:'📖' },
    { id:'recall', label:'Recall', icon:'🧠' },
    { id:'say', label:'Say', icon:'🗣️' },
    { id:'use', label:'Use', icon:'🧩' }
  ];
  function reefSeaFocus(){
    try { return typeof Learner !== 'undefined' && typeof Learner.regionFocus === 'function' ? Learner.regionFocus() : null; }
    catch(e){ return null; }
  }
  function reefSeaSkillsHTML(focus){
    var byCh = focus && focus.byChannel;
    var weak = focus && focus.weakestChannel;
    return '<div class="r3-sea-skills" aria-label="Skill focus">' + SEA_SKILLS.map(function(sk){
      var n = byCh && byCh[sk.id] ? byCh[sk.id] : 0;
      var isWeak = weak === sk.id && n > 0;
      return '<span class="r3-sea-skill' + (isWeak ? ' weak' : n ? ' due' : '') + '"' +
        (isWeak ? ' aria-label="' + esc(sk.label) + ': ' + n + ' to focus on"' : '') + '>' +
        '<i aria-hidden="true">' + sk.icon + '</i><b>' + esc(sk.label) + '</b><em>' + n + '</em></span>';
    }).join('') + '</div>';
  }
  function reefSeaHTML(view){
    var W = 320, H = 410, c = REEF_REGIONS[0];
    var sx = function(x){ return x * (W / 300); }, sy = function(y){ return y * (H / 390); };
    var here = view.region ? ({ patterns:'reef', captain:'deck' }[view.region.id] || view.region.id) : 'cove';
    var focus = reefSeaFocus(), recReg = focus && focus.recommended ? ({ patterns:'reef' }[focus.recommended] || focus.recommended) : null;
    var defs = '<defs>' +
      '<radialGradient id="seaOcean" cx="50%" cy="46%" r="65%"><stop offset="0%" stop-color="#3bc0cf"/><stop offset="52%" stop-color="#1b8ea8"/><stop offset="100%" stop-color="#115d7a"/></radialGradient>' +
      '<radialGradient id="seaShoal" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#8ff3eb" stop-opacity=".72"/><stop offset="62%" stop-color="#58d7dc" stop-opacity=".35"/><stop offset="100%" stop-color="#58d7dc" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="seaSand" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#fff4d2"/><stop offset="100%" stop-color="#e4c283"/></linearGradient>' +
      '</defs>';
    // Illustrated ocean canvas + subtle nautical rhumb lines & bathymetry rings
    var ocean = '<rect width="' + W + '" height="' + H + '" fill="url(#seaOcean)"/>' +
      '<circle cx="' + sx(c.x).toFixed(1) + '" cy="' + sy(c.y).toFixed(1) + '" r="88" fill="none" stroke="rgba(255,255,255,.11)" stroke-width="1"/>' +
      '<circle cx="' + sx(c.x).toFixed(1) + '" cy="' + sy(c.y).toFixed(1) + '" r="148" fill="none" stroke="rgba(255,255,255,.09)" stroke-width="1" stroke-dasharray="4 6"/>' +
      '<path d="M0 ' + sy(c.y).toFixed(0) + 'H' + W + 'M' + sx(c.x).toFixed(0) + ' 0V' + H + '" stroke="rgba(255,255,255,.08)" stroke-width="1"/>';
    var routes = REEF_REGIONS.slice(1).map(function(r){
      var cx0 = sx(c.x), cy0 = sy(c.y), rx = sx(r.x), ry = sy(r.y);
      var mx = (cx0 + rx) / 2 + (ry - cy0) * .16, my = (cy0 + ry) / 2 - (rx - cx0) * .16;
      return '<path d="M' + cx0.toFixed(1) + ' ' + cy0.toFixed(1) + 'Q' + mx.toFixed(1) + ' ' + my.toFixed(1) + ' ' + rx.toFixed(1) + ' ' + ry.toFixed(1) + '" fill="none" stroke="rgba(255,244,210,.55)" stroke-width="2.2" stroke-dasharray="2 7" stroke-linecap="round"/>';
    }).join('');
    var isles = REEF_REGIONS.map(function(r){
      var rx = sx(r.x), ry = sy(r.y) - 4;
      var isHere = r.id === here;
      return '<g transform="translate(' + rx.toFixed(1) + ' ' + ry.toFixed(1) + ')">' +
        '<ellipse cx="0" cy="12" rx="46" ry="22" fill="url(#seaShoal)"/>' +
        (isHere ? '<ellipse cx="0" cy="12" rx="39" ry="17" fill="none" stroke="#ffe17d" stroke-width="2.4" stroke-dasharray="4 3"/>' : '') +
        '<ellipse cx="0" cy="13" rx="31" ry="12" fill="url(#seaSand)" stroke="#b38448" stroke-width="1.4"/>' +
        '<g transform="scale(.92)">' + SEA_ART[r.id] + '</g></g>';
    }).join('');
    var waves = [[28, 36], [282, 42], [116, 306], [212, 286], [26, 204], [286, 198], [158, 392]].map(function(p){
      return '<path d="M' + p[0] + ' ' + p[1] + 'q6-4 12 0t12 0" fill="none" stroke="rgba(218,252,255,.35)" stroke-width="1.6" stroke-linecap="round"/>'; }).join('');
    var compass = '<g transform="translate(288 370)" opacity=".88"><circle r="16" fill="rgba(14,72,96,.45)" stroke="rgba(255,236,184,.72)" stroke-width="1.3"/><path d="M0-14L3.5 0 0 14-3.5 0z" fill="#ffdf7a"/><path d="M-14 0L0 3 14 0 0-3z" fill="rgba(255,250,235,.75)"/><text y="-18" text-anchor="middle" font-size="8.5" font-weight="900" fill="#fff4d2">N</text></g>';
    var shortNames = { cove:'Coral Cove', deck:'Captain’s Deck', lagoon:'Story Lagoon', caves:'Echo Caves', town:'Harbor Town', reef:'Pattern Pier', beach:'Bottle Beach', light:'Lighthouse' };
    var labels = REEF_REGIONS.map(function(r){
      var isRec = recReg === r.id && r.id !== here;
      var isHere = r.id === here;
      return '<button type="button" class="r3-sea-isle' + (r.open ? ' open' : '') + (isRec ? ' rec' : '') + (isHere ? ' here' : '') + '" data-sea="' + r.id + '" style="left:' + (r.x / 300 * 100).toFixed(1) + '%;top:' + (r.y / 390 * 100).toFixed(1) + '%" aria-label="' + esc(r.name) + ': ' + esc(r.teaches) + (isRec ? ', recommended next' : '') + (isHere ? ', you are here' : '') + '" aria-pressed="false">' +
        '<span class="r3-sea-tag">' + esc(shortNames[r.id] || r.name) + '</span></button>';
    }).join('');
    var hasDue = !!(focus && focus.byChannel && Object.keys(focus.byChannel).some(function(k){ return focus.byChannel[k] > 0; }));
    return '<div class="r3-sea" role="tabpanel" aria-label="The sea"><div class="r3-sea-chart"><svg viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true">' + defs + ocean + waves + routes + compass + isles +
      '</svg>' + labels + '<span class="r3-sea-me" style="left:' + (c.x / 300 * 100).toFixed(1) + '%;top:' + ((c.y - 26) / 390 * 100).toFixed(1) + '%" aria-hidden="true">' + reefGuideMini(view.night) + '</span></div>' +
      '<div class="r3-sea-side"><div class="r3-sea-info" aria-live="polite"></div>' + (hasDue ? reefSeaSkillsHTML(focus) : '') + '</div></div>';
  }
  function reefSeaInfo(ov, id, focusAction){
    var r = REEF_REGIONS.find(function(x){ return x.id === id; }), box = ov.querySelector('.r3-sea-info'); if(!r || !box) return;
    ov.querySelectorAll('.r3-sea-isle').forEach(function(b){ var picked = b.dataset.sea === id; b.classList.toggle('picked', picked); b.setAttribute('aria-pressed', String(picked)); });
    var focus = reefSeaFocus(), fKey = r.id;
    var dueN = focus && focus.dueByRegion && focus.dueByRegion[fKey] ? focus.dueByRegion[fKey] : 0;
    var isRec = !!(focus && (focus.recommended === fKey || (fKey === 'reef' && focus.recommended === 'patterns')));
    var badge = isRec ? ' <span class="r3-sea-rec">🎯 Recommended' + (dueN ? ' · ' + dueN + ' due' : '') + '</span>' : (dueN ? ' <span class="r3-sea-due">' + dueN + ' due</span>' : '');
    box.innerHTML = '<b>' + esc(r.name) + badge + '</b><small>' + esc(r.teaches) + '</small><p>' + esc(r.about) + '</p>' +
      (r.id === 'cove' ? '<button type="button" class="r3-btn main" ' + (R3.view && R3.view.region ? 'data-sea-go="cove"' : 'data-sea-tab="cove"') + '>' + ccIcon('map') + ' Open Coral Cove</button>' :
       r.open ? '<button type="button" class="r3-btn main" data-sea-go="' + r.id + '">' + ccIcon(r.icon || 'story') + ' Open ' + esc(r.openAs || r.name) + '</button>' :
       '<span class="r3-sea-soon">' + ccIcon('sparkle') + ' Opening soon</span>');
    if(focusAction){ var action = box.querySelector('button'); if(action) action.focus(); }
    try { Speech.speak(r.say); } catch(e){}
  }
  // Leaves the board for an open region: the map closes and the water covers the change, as when diving into a deck
  function reefSeaGo(ov, id){
    var r = REEF_REGIONS.find(function(x){ return x.id === id; }), fn = id === 'cove' ? goHomeNow : r && { openLagoon: openLagoon, openTown: openTown, openCaves: openCaves, openPatterns: openPatterns, openBeach: openBeach, openLight: openLight, openCaptain: openCaptain }[r.go];
    if(!fn) return;
    try { Speech.stop(); } catch(e){}
    ov.remove();
    try { Sound.bloop(520); } catch(e){}
    regionTravel(id, fn);
  }
