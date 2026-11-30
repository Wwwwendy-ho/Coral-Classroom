  /* ---------- The sea chart: every region of Coral Classroom on one map ----------
     The treasure map gains a second page, The sea: a drawn chart with an island for each region of the language
     school (see the architecture doc). Coral Cove, the flashcard reef, is in the middle and is where you are;
     the others show what they will teach and open one by one as they're built (open, with a `go` function that
     starts it, and the icon on its button). Story Lagoon (lagoon.js) was the first, Harbor Town (town.js) the second, Echo Caves (caves.js) the third, Pattern Reef (patterns.js) the fourth, Bottle Beach (beach.js) the fifth and the Lighthouse (light.js) the sixth. Only profiles with a language
     course see it for now (reefCourseOn). Tapping an island shows its card; Coral Cove's card leads back to the
     board's own map. */
  // Non-symmetric Sanho Bay Crescent Geography (mirrors OpenWorld 3D coordinates 1:1!)
  // Mainland bay curves NW (Story Lagoon) -> W (Harbor Town + Pattern Pier jetty) -> NE (Echo Caves),
  // opening south past Coral Cove shoal, SW Bottle Beach spit, SE Lighthouse headland, and deep-water Captain's Deck.
  var REEF_REGIONS = [
    { id:'cove', say:'Coral Cove, for vocabulary and memory.', name:'Coral Cove', teaches:'Vocabulary and memory', x:154, y:244, open:true,
      about:'The flashcard reef. Every word you meet anywhere ends up here, reviewed just when you are about to forget it.' },
    { id:'deck', say:'Captain\'s Deck, for your plan and progress.', name:'Captain\'s Deck', teaches:'Plan and progress', x:202, y:336, open:true, go:'openCaptain', icon:'anchor',
      about:'Today\'s voyage, your course with its dates, checkpoints, and what you can now do.' },
    { id:'lagoon', say:'Story Lagoon, for listening and reading.', name:'Story Lagoon', teaches:'Listening and reading', x:68, y:76, open:true, go:'openLagoon', icon:'story',
      about:'Short stories and conversations made from words you know, to listen to first and then read.' },
    { id:'caves', say:'Echo Caves, for pronunciation.', name:'Echo Caves', teaches:'Pronunciation', x:234, y:80, open:true, go:'openCaves', icon:'mic',
      about:'The sounds you mix up, the sound rules of Korean, and shadowing the voice with your pitch shown beside it.' },
    { id:'town', say:'Harbor Town, for conversation.', name:'Harbor Town', teaches:'Conversation', x:58, y:176, open:true, go:'openTown', icon:'talk',
      about:'Townsfolk for each part of your trip: a cafe, a taxi, a shop, the hotel and a new friend. Listen, then answer in Korean.' },
    { id:'reef', say:'Pattern Pier, for grammar.', name:'Pattern Pier', teaches:'Grammar', x:138, y:162, open:true, go:'openPatterns', icon:'sentence',
      about:'A painted wooden pier jutting straight out of Harbor Town over calm shallows. Build Korean sentence patterns one piece at a time.' },
    { id:'beach', say:'Bottle Beach, for writing.', name:'Bottle Beach', teaches:'Writing', x:64, y:316, open:true, go:'openBeach', icon:'bottle',
      about:'Messages in bottles, a travel journal, and a pen-pal who writes back.' },
    { id:'light', say:'The Lighthouse, for culture and real life.', name:'The Lighthouse', teaches:'Culture and real life', x:246, y:228, open:true, go:'openLight', icon:'lighthouse', openAs:'the Lighthouse',
      about:'Real menus, signs and tickets, and the manners that go with them.' }
  ];
  // Hand-illustrated 2.5D game-cartography mini-islands & bespoke coastline silhouettes (Wind Waker / Mario Party style — ZERO identical ovals!)
  var SEA_ISLE_COAST = {
    cove:   'M-34 8 C-36-4 -20-12 0-12 C22-12 37-3 34 9 C31 20 14 23 -2 22 C-20 22 -32 18 -34 8 Z',
    deck:   'M-30 13 C-16 6 16 6 30 13 C22 20 -22 20 -30 13 Z',
    lagoon: 'M-34 10 C-32-3 -16-11 2-9 C19-7 34 1 32 12 C28 21 10 23 -6 19 C-18 16 -24 22 -34 10 Z',
    caves:  'M-31 12 C-34 1 -22-9 -4-12 C16-14 33-2 32 11 C30 21 14 22 -4 21 C-19 20 -28 19 -31 12 Z',
    town:   'M-36 12 C-34-1 -19-8 4-9 C22-9 36 0 34 12 C32 21 14 22 -4 22 C-24 22 -37 19 -36 12 Z',
    reef:   'M-32 11 C-28 0 -10-8 10-7 C26-6 36 3 34 13 C31 21 10 22 -8 21 C-24 20 -35 18 -32 11 Z',
    beach:  'M-34 12 C-26 2 22 2 34 12 C26 22 -24 22 -34 12 Z',
    light:  'M-29 12 C-28-2 -14-10 2-11 C19-11 31-1 30 12 C28 21 12 22 -3 21 C-19 21 -30 19 -29 12 Z'
  };
  var SEA_ART = {
    // Coral Cove: crescent reef lagoon + spiral pearl pavilion + vivid branching corals
    cove: '<ellipse cx="0" cy="8" rx="18" ry="6" fill="#46d4df" opacity=".82"/>' +
          '<path d="M-19 9c-2-9 1-14 4-18M-19 9c-6-4-9-8-8-14M-19 9c5-3 8-8 8-15" stroke="#eb5a4d" stroke-width="3" stroke-linecap="round" fill="none"/>' +
          '<path d="M-4 9c0-11 7-17 14-17s14 6 14 17z" fill="#b79bf2" stroke="#5a3c8a" stroke-width="1.6"/>' +
          '<path d="M10-8v17M1-2h18" stroke="#e4fffd" stroke-width="1.2" opacity=".85"/>' +
          '<circle cx="17" cy="2" r="5" fill="#f3d6ff" stroke="#7d58b4" stroke-width="1.3"/>' +
          '<circle cx="-27" cy="-5" r="2.2" fill="#ff8e66"/><circle cx="-11" cy="-6" r="2.2" fill="#ffcf5c"/>',
    // Captain's Deck: full wooden galleon flagship riding foamy waves!
    deck: '<path d="M-24 6 L-18 16 L18 16 L26 4 L14 6 L-14 6 Z" fill="#8b552a" stroke="#4a2b12" stroke-width="1.8" stroke-linejoin="round"/>' +
          '<path d="M-16 11 H16" stroke="#f2c45a" stroke-width="2"/>' +
          '<path d="M-4 6 V-22 M8 6 V-16" stroke="#5c3518" stroke-width="2.4" stroke-linecap="round"/>' +
          '<path d="M-4-20 C10-16 12-4 -4-1 Z" fill="#fff7e2" stroke="#9e7a46" stroke-width="1.4"/>' +
          '<path d="M8-15 C18-12 20-2 8 1 Z" fill="#ffe8c2" stroke="#9e7a46" stroke-width="1.3"/>' +
          '<path d="M-4-22 L-13-19 L-4-16 Z" fill="#e6534b"/>' +
          '<path d="M-24 17 q6-3 12 0 t12 0 t12 0 t12 0" fill="none" stroke="#e8ffff" stroke-width="2" stroke-linecap="round"/>',
    // Story Lagoon: emerald jungle cliff + cascading turquoise waterfall + storybook pavilion
    lagoon: '<path d="M-26 11 C-26-8 -16-18 -4-16 C4-15 8-6 10 11 Z" fill="#2d7a4f" stroke="#18472e" stroke-width="1.6"/>' +
            '<path d="M-13-13 C-10-4 -10 4 -12 12" stroke="#9efcf8" stroke-width="4.5" stroke-linecap="round"/>' +
            '<ellipse cx="-12" cy="13" rx="8" ry="2.8" fill="#d8ffff" opacity=".9"/>' +
            '<path d="M4 11 V0 L14-7 L24 0 V11 Z" fill="#fff4d6" stroke="#7a4f22" stroke-width="1.5"/>' +
            '<path d="M2 0 L14-9 L26 0 Z" fill="#e6644c" stroke="#7a341e" stroke-width="1.4"/>' +
            '<circle cx="-22" cy="-10" r="6" fill="#4cb866"/><circle cx="-14" cy="-16" r="5" fill="#6cd478"/>',
    // Echo Caves: jagged slate sea-cavern peak + glowing cyan & amethyst crystal spires!
    caves: '<path d="M-24 12 L-16-14 L-2-22 L14-12 L24 12 Z" fill="#465678" stroke="#232c44" stroke-width="1.8" stroke-linejoin="round"/>' +
           '<path d="M-10 12 C-10 1 -5-5 0-5 C5-5 10 1 10 12 Z" fill="#17223a"/>' +
           '<path d="M-19 10 L-23-4 L-15-2 Z" fill="#5cf6ff" stroke="#196b82" stroke-width="1.1"/>' +
           '<path d="M16 10 L21-7 L12-3 Z" fill="#c68cff" stroke="#5b3494" stroke-width="1.1"/>' +
           '<path d="M-2-14 L2-25 L6-14 Z" fill="#82fff8"/>' +
           '<circle cx="0" cy="6" r="4" fill="none" stroke="#64f4ff" stroke-width="1.5" opacity=".85"/>',
    // Harbor Town: pastel coastal cottages + red terracotta roofs + clocktower & pier
    town: '<path d="M-24 12 V-4 L-15-12 L-6-4 V12 Z" fill="#fff4db" stroke="#7a4f22" stroke-width="1.5"/>' +
          '<path d="M-26-3 L-15-13 L-4-3 Z" fill="#d95c48"/>' +
          '<path d="M-6 12 V-11 L4-19 L14-11 V12 Z" fill="#c7eee6" stroke="#426b6e" stroke-width="1.5"/>' +
          '<path d="M-8-10 L4-20 L16-10 Z" fill="#2d5f78"/>' +
          '<path d="M12 12 V-2 L20-8 L28-2 V12 Z" fill="#ffd9b4" stroke="#8a5232" stroke-width="1.5"/>' +
          '<path d="M10-1 L20-9 L30-1 Z" fill="#e26e4e"/>' +
          '<rect x="-18" y="2" width="5" height="6" rx="1" fill="#ffd470"/><rect x="1" y="-5" width="6" height="6" rx="1" fill="#ffd470"/><rect x="17" y="3" width="5" height="5" rx="1" fill="#ffd470"/>',
    // Pattern Pier: timber boardwalk jetty + colorful striped seaside awning & carnival flags!
    reef: '<path d="M-26 11 H26 V16 H-26 Z" fill="#b87e48" stroke="#5e3a1c" stroke-width="1.5"/>' +
          '<path d="M-20 16 V21 M-6 16 V21 M8 16 V21 M20 16 V21" stroke="#5e3a1c" stroke-width="2.6" stroke-linecap="round"/>' +
          '<path d="M-16 11 V-4 M6 11 V-4" stroke="#6e4422" stroke-width="2.2"/>' +
          '<path d="M-20-3 H10 L7-12 H-17 Z" fill="#fff7e2" stroke="#7a4f22" stroke-width="1.4"/>' +
          '<path d="M-16-12 H-10 L-11-3 H-18 Z M-4-12 H2 L1-3 H-5 Z M4-12 H8 L10-3 H5 Z" fill="#e85a5a"/>' +
          '<path d="M12-10 Q19-4 26-9" fill="none" stroke="#4a3115" stroke-width="1.2"/>' +
          '<polygon points="14,-9 18,-8 16,-3" fill="#ffd166"/><polygon points="20,-8 24,-9 22,-3" fill="#2ec4b6"/>',
    // Bottle Beach: literally a giant translucent emerald sea-glass bottle with a BIG CORK floating on waves!
    beach: '<g transform="rotate(-12)">' +
           '<rect x="-24" y="-8" width="34" height="20" rx="9" fill="#6ee8dc" fill-opacity=".75" stroke="#1c6e72" stroke-width="2"/>' +
           '<path d="M-18 6 C-12 0 0 0 6 6 Z" fill="#f6dfa0"/>' +
           '<path d="M-8 3 V-4 M-8-4 C-13-6 -14-3 -10-2 M-8-4 C-3-6 -2-3 -6-2" stroke="#2d8a4e" stroke-width="1.6" stroke-linecap="round" fill="none"/>' +
           '<rect x="9" y="-3" width="10" height="10" rx="2.5" fill="#7cf2e6" fill-opacity=".82" stroke="#1c6e72" stroke-width="1.8"/>' +
           '<rect x="17" y="-4" width="9" height="12" rx="2" fill="#c98b4e" stroke="#6b411c" stroke-width="1.6"/>' +
           '<path d="M-18-3 H4" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity=".75"/>' +
           '</g>',
    // The Lighthouse: rocky headland + red-and-white lighthouse tower + sweeping golden searchlight beam!
    light: '<path d="M6-18 L34-26 L34-10 Z" fill="#ffe070" opacity=".48"/>' +
           '<path d="M-8 12 L-5-16 H5 L8 12 Z" fill="#fff7e6" stroke="#6b4420" stroke-width="1.8" stroke-linejoin="round"/>' +
           '<path d="M-7 4 H7 M-6-4 H6" stroke="#d95440" stroke-width="4.2"/>' +
           '<rect x="-6" y="-22" width="12" height="7" rx="1.5" fill="#ffe27a" stroke="#6b4420" stroke-width="1.6"/>' +
           '<path d="M-7-22 L0-29 L7-22 Z" fill="#d95440" stroke="#6b4420" stroke-width="1.4"/>'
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
  function reefSeaSummary(){
    try { return typeof Learner !== 'undefined' && typeof Learner.summary === 'function' ? Learner.summary() : null; }
    catch(e){ return null; }
  }
  function reefSeaSkillsHTML(focus){
    var byCh = focus && focus.byChannel;
    var weak = focus && focus.weakestChannel;
    var sum = reefSeaSummary();
    var chStats = sum && sum.byChannel;
    return '<div class="r3-sea-skills-card" aria-label="Your 5 Korean skills">' +
      '<div class="r3-sea-card-head"><b>5 Korean Skills</b><small>' + (sum && sum.items ? (sum.items + ' words tracked') : 'Ready to explore') + '</small></div>' +
      '<div class="r3-sea-skills">' + SEA_SKILLS.map(function(sk){
        var dueN = byCh && byCh[sk.id] ? byCh[sk.id] : 0;
        var st = chStats && chStats[sk.id] ? chStats[sk.id] : { seen: 0, known: 0 };
        var pct = st.seen ? Math.min(100, Math.round((st.known / Math.max(1, st.seen)) * 100)) : 0;
        var isWeak = weak === sk.id && dueN > 0;
        return '<span class="r3-sea-skill' + (isWeak ? ' weak' : dueN ? ' due' : '') + '"' +
          (isWeak ? ' aria-label="' + esc(sk.label) + ': ' + dueN + ' to focus on"' : '') + '>' +
          '<span class="r3-sea-sk-top"><i aria-hidden="true">' + sk.icon + '</i><b>' + esc(sk.label) + '</b><em>' + (dueN ? (dueN + ' due') : (st.known + '/' + st.seen)) + '</em></span>' +
          '<span class="r3-sea-sk-bar"><i style="width:' + pct + '%"></i></span></span>';
      }).join('') + '</div></div>';
  }
  function reefSeaVoyageHTML(focus, here, recReg){
    var sum = reefSeaSummary() || { items: 0, known: 0 };
    var hearts = 0;
    try {
      var st = window.WorldState && typeof window.WorldState.get === 'function' ? window.WorldState.get() : null;
      if(st && st.friendships) Object.keys(st.friendships).forEach(function(k){ hearts += Number(st.friendships[k] && st.friendships[k].hearts) || 0; });
      else if(st && st.hearts) Object.keys(st.hearts).forEach(function(k){ hearts += Number(st.hearts[k]) || 0; });
    } catch(e){}
    var recObj = recReg && recReg !== here ? REEF_REGIONS.find(function(x){ return x.id === recReg; }) : null;
    var nextObj = recObj || REEF_REGIONS.find(function(x){ return x.id !== here && x.id !== 'cove'; });
    return '<div class="r3-sea-voyage" aria-label="Voyage snapshot">' +
      '<div class="r3-sea-card-head"><b>Voyage Snapshot</b><small>FSRS-6 Guided</small></div>' +
      '<div class="r3-sea-stats">' +
        '<span><b>' + (sum.items || 0) + '</b><small>Words met</small></span>' +
        '<span><b>' + (sum.known || 0) + '</b><small>Mastered</small></span>' +
        '<span><b>' + hearts + ' ♥</b><small>Town hearts</small></span>' +
      '</div>' +
      '<div class="r3-sea-quick-row">' +
        (nextObj ? '<button type="button" class="r3-btn r3-sea-quick" data-sea-go="' + nextObj.id + '">' + ccIcon(nextObj.icon || 'anchor') + ' ' + (recObj ? ('Next: ' + esc(recObj.name)) : ('Sail: ' + esc(nextObj.name))) + '</button>' : '') +
        '<button type="button" class="r3-btn r3-sea-quick ow" data-sea-openworld>' + ccIcon('island') + ' Free Swim</button>' +
      '</div>' +
    '</div>';
  }
  function reefSeaHTML(view){
    var W = 320, H = 410, c = REEF_REGIONS[0];
    var sx = function(x){ return x * (W / 300); }, sy = function(y){ return y * (H / 390); };
    var here = view.region ? ({ patterns:'reef', captain:'deck' }[view.region.id] || view.region.id) : 'cove';
    var hereReg = REEF_REGIONS.find(function(x){ return x.id === here; }) || c;
    var focus = reefSeaFocus(), recReg = focus && focus.recommended ? ({ patterns:'reef' }[focus.recommended] || focus.recommended) : null;
    var defs = '<defs>' +
      '<radialGradient id="seaOcean" cx="50%" cy="44%" r="72%"><stop offset="0%" stop-color="#3bc4d6"/><stop offset="48%" stop-color="#1e8fb2"/><stop offset="82%" stop-color="#146389"/><stop offset="100%" stop-color="#0d486a"/></radialGradient>' +
      '<radialGradient id="seaAtollGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#9cfbf0" stop-opacity=".76"/><stop offset="56%" stop-color="#52d6de" stop-opacity=".34"/><stop offset="100%" stop-color="#52d6de" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="seaLand" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#fff3cb"/><stop offset="68%" stop-color="#e7c47d"/><stop offset="100%" stop-color="#c49552"/></linearGradient>' +
      '<linearGradient id="seaGrass" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#8ae07a"/><stop offset="100%" stop-color="#48a862"/></linearGradient>' +
      '</defs>';
    // Layered bathymetric nautical chart ocean (organic depth shelves, subtle compass watermark, hand-drawn wave crests & tiny sailing ship!)
    var ocean = '<rect width="' + W + '" height="' + H + '" fill="url(#seaOcean)"/>' +
      // Organic outer archipelago bathymetry depth rings (hand-drawn feel, not rigid circles)
      '<path d="M22 92 C48 28 124 14 198 22 C272 30 308 86 302 186 C296 292 276 382 178 394 C78 404 16 346 14 236 C12 162 8 128 22 92 Z" fill="rgba(78,214,224,.12)" stroke="rgba(182,248,252,.18)" stroke-width="1.4" stroke-dasharray="6 5"/>' +
      '<path d="M62 128 C98 72 214 70 254 128 C286 176 282 282 224 334 C166 382 86 352 54 276 C32 224 38 164 62 128 Z" fill="rgba(118,236,240,.10)" stroke="rgba(255,244,210,.14)" stroke-width="1"/>' +
      // Subtle parchment-style nautical rhumb compass watermark behind Coral Cove
      '<g opacity=".12" stroke="#fff6d6" stroke-width=".9" fill="none">' +
        '<path d="M0 208 H320 M160 0 V410 M24 72 L296 344 M296 72 L24 344"/>' +
        '<circle cx="160" cy="208" r="118"/>' +
      '</g>';
    // Organic curving Sanho Bay crescent sea-lanes matching OpenWorld.CHANNELS
    var pairs = [['cove','reef'],['reef','town'],['town','lagoon'],['town','beach'],['cove','beach'],['cove','caves'],['cove','light'],['cove','deck'],['light','deck'],['lagoon','caves']];
    var byId = {}; REEF_REGIONS.forEach(function(r){ byId[r.id] = r; });
    var routes = pairs.map(function(pr, idx){
      var a = byId[pr[0]], b = byId[pr[1]]; if(!a || !b) return '';
      var ax = sx(a.x), ay = sy(a.y), bx = sx(b.x), by = sy(b.y);
      var bend = (idx % 2 ? 1 : -1) * .13;
      var mx = (ax + bx) / 2 + (by - ay) * bend, my = (ay + by) / 2 - (bx - ax) * bend;
      var mainLane = pr[0] === 'cove';
      return '<path d="M' + ax.toFixed(1) + ' ' + ay.toFixed(1) + 'Q' + mx.toFixed(1) + ' ' + my.toFixed(1) + ' ' + bx.toFixed(1) + ' ' + by.toFixed(1) + '" fill="none" stroke="' + (mainLane ? 'rgba(255,238,184,.68)' : 'rgba(222,250,255,.32)') + '" stroke-width="' + (mainLane ? '2.4' : '1.6') + '" stroke-dasharray="' + (mainLane ? '3 7' : '2 6') + '" stroke-linecap="round"/>';
    }).join('');
    // Hand-drawn nautical sea details: wave crests, jumping whale tail & tiny sailing ship on the trade route!
    var seaDecor =
      [[30,44],[274,48],[118,144],[202,152],[26,204],[288,196],[154,328],[28,358]].map(function(p){
        return '<path d="M' + p[0] + ' ' + p[1] + 'q5-3.5 10 0t10 0" fill="none" stroke="rgba(224,254,255,.42)" stroke-width="1.6" stroke-linecap="round"/>';
      }).join('') +
      // Cute tiny wooden sailboat cruising between Harbor Town & Bottle Beach
      '<g transform="translate(132 292) scale(.82)" opacity=".92"><path d="M-9 2 L-6 7 L6 7 L9 2 Z" fill="#c45c44" stroke="#5c2818" stroke-width="1"/><path d="M0 2 V-8 L7 1 Z" fill="#fff8e4"/></g>' +
      // Whimsical whale fluke splashing gently in upper-left deep water
      '<g transform="translate(36 86) scale(.75)" opacity=".55"><path d="M0 4 C-3-2 -9-4 -11-1 C-7 1 -4 4 -2 6 L2 6 C4 4 7 1 11-1 C9-4 3-2 0 4 Z" fill="#0d405c"/><path d="M-12 7 q6-2 12 0 t12 0" fill="none" stroke="#c8f8ff" stroke-width="1.6" stroke-linecap="round"/></g>';
    var isles = REEF_REGIONS.map(function(r){
      var rx = sx(r.x), ry = sy(r.y) - 5;
      var isHere = r.id === here;
      var coast = SEA_ISLE_COAST[r.id] || SEA_ISLE_COAST.cove;
      var hasTurf = r.id === 'lagoon' || r.id === 'light' || r.id === 'town';
      return '<g transform="translate(' + rx.toFixed(1) + ' ' + ry.toFixed(1) + ')">' +
        '<ellipse cx="0" cy="11" rx="48" ry="23" fill="url(#seaAtollGlow)"/>' +
        (isHere ? '<ellipse cx="0" cy="8" rx="38" ry="15" fill="none" stroke="#ffe168" stroke-width="2.4" stroke-dasharray="5 3"/>' : '') +
        (r.id !== 'deck' && r.id !== 'beach'
          ? '<path d="' + coast + '" fill="none" stroke="rgba(235,255,255,.68)" stroke-width="4.2"/>' +
            '<path d="' + coast + '" fill="url(#seaLand)" stroke="#9a6b34" stroke-width="1.5"/>' +
            (hasTurf ? '<ellipse cx="0" cy="7" rx="22" ry="8" fill="url(#seaGrass)" opacity=".75"/>' : '')
          : '') +
        '<g transform="scale(.92)">' + SEA_ART[r.id] + '</g></g>';
    }).join('');
    // Handcrafted brass & gold cartographer's compass rose tucked cleanly in open upper-right ocean (100% clear of all labels!)
    var compass = '<g transform="translate(282 44) scale(.92)">' +
      '<circle r="20" fill="#124e6c" stroke="#e8bd62" stroke-width="2.2"/>' +
      '<circle r="15" fill="none" stroke="rgba(255,238,184,.5)" stroke-width="1" stroke-dasharray="2 2"/>' +
      '<path d="M0-16 L4 0 L0 16 L-4 0 Z" fill="#ffd966" stroke="#7a4f16" stroke-width=".8"/>' +
      '<path d="M-16 0 L0 3.5 L16 0 L0-3.5 Z" fill="#fff5d8" stroke="#7a4f16" stroke-width=".8"/>' +
      '<circle r="3" fill="#e6534b"/>' +
      '<text y="-22" text-anchor="middle" font-size="9" font-weight="900" fill="#fff4cf" stroke="#124e6c" stroke-width="2" paint-order="stroke">N</text></g>';
    var shortNames = { cove:'Coral Cove', deck:'Captain’s Deck', lagoon:'Story Lagoon', caves:'Echo Caves', town:'Harbor Town', reef:'Pattern Pier', beach:'Bottle Beach', light:'Lighthouse' };
    var labels = REEF_REGIONS.map(function(r){
      var isRec = recReg === r.id && r.id !== here;
      var isHere = r.id === here;
      var pinDue = focus && focus.dueByRegion && (focus.dueByRegion[r.id] || (r.id === 'reef' ? focus.dueByRegion.patterns : 0)) || 0;
      return '<button type="button" class="r3-sea-isle' + (r.open ? ' open' : '') + (isRec ? ' rec' : '') + (isHere ? ' here' : '') + '" data-sea="' + r.id + '" style="left:' + (r.x / 300 * 100).toFixed(1) + '%;top:' + (r.y / 390 * 100).toFixed(1) + '%" aria-label="' + esc(r.name) + ': ' + esc(r.teaches) + (isRec ? ', recommended next' : '') + (isHere ? ', you are here' : '') + (pinDue ? (', ' + pinDue + ' due') : '') + '" aria-pressed="false">' +
        (pinDue > 0 ? '<em class="r3-sea-pin-due" aria-hidden="true">' + (pinDue > 99 ? '99+' : pinDue) + '</em>' : '') +
        '<span class="r3-sea-tag">' + (isHere ? '★ ' : '') + esc(shortNames[r.id] || r.name) + '</span></button>';
    }).join('');
    return '<div class="r3-sea" role="tabpanel" aria-label="The sea"><div class="r3-sea-chart"><svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + defs + ocean + seaDecor + routes + compass + isles +
      '</svg>' + labels + '<span class="r3-sea-me" style="left:' + (hereReg.x / 300 * 100).toFixed(1) + '%;top:' + ((hereReg.y - 28) / 390 * 100).toFixed(1) + '%" aria-hidden="true">' + reefGuideMini(view.night) + '</span></div>' +
      '<div class="r3-sea-side"><div class="r3-sea-info" aria-live="polite"></div>' + reefSeaSkillsHTML(focus) + reefSeaVoyageHTML(focus, here, recReg) + '</div></div>';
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
  }
  // Leaves the board for an open region: the map closes and the water covers the change, as when diving into a deck
  function reefSeaGo(ov, id){
    var r = REEF_REGIONS.find(function(x){ return x.id === id; }), fn = id === 'cove' ? goHomeNow : r && { openLagoon: openLagoon, openTown: openTown, openCaves: openCaves, openPatterns: openPatterns, openBeach: openBeach, openLight: openLight, openCaptain: openCaptain }[r.go];
    if(!fn) return;
    try { Speech.stop(); } catch(e){}
    document.querySelectorAll('.r3-map').forEach(function(n){ n.remove(); });
    try { Sound.bloop(520); } catch(e){}
    regionTravel(id, fn);
  }
