/* ============================================================================
   speech-levels.js — M6 Overheard 2-Speaker Banter + M7 Speech-Level Engine
   Exposes window.SpeechLevels = {
     OVERHEARD, PEER_IDS, canUseBanmal, diagnoseRegister,
     renderBanterHTML, openBanter, closeBanter
   }
   ============================================================================ */
(function(){
  'use strict';

  var root = typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this);

  function slEsc(s){
    if(typeof esc === 'function') return esc(s);
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function slSpeak(ko){
    if(!ko) return;
    try {
      if(typeof Sound !== 'undefined' && Sound && typeof Sound.isEnabled === 'function' && !Sound.isEnabled()) return;
      if(typeof Speech !== 'undefined' && Speech && typeof Speech.speak === 'function'){
        Speech.speak(ko);
      }
    } catch(_e){}
  }

  function renderTokens(ko, gloss){
    if(root.WorldWords && typeof root.WorldWords.render === 'function'){
      return root.WorldWords.render(ko, gloss, 'sl-tok');
    }
    var text = String(ko || '').trim();
    if(!text) return '';
    var tokens = text.split(/\s+/);
    var entries = String(gloss || '').split(';').filter(Boolean).map(function(seg){
      var p = seg.split('=');
      return { ko: (p[0] || '').trim(), en: (p[1] || '').trim(), base: (p[2] || '').trim() };
    });
    return tokens.map(function(tok, idx){
      var clean = tok.replace(/[.,!?~]+$/, '');
      var g = entries[idx] || null;
      return '<button type="button" class="ww-tok sl-tok" lang="ko" data-ww-ko="' + slEsc((g && g.ko) || clean || tok) + '" data-ww-en="' + slEsc((g && g.en) || '') + '" data-ww-base="' + slEsc((g && g.base) || '') + '">' + slEsc(tok) + '</button>';
    }).join(' ');
  }

  var PEER_IDS = ['bok', 'jisu', 'mira', 'echo', 'pip', 'hana', 'friend-seal'];

  function canUseBanmal(residentId){
    var id = String(residentId || '').trim();
    var isPeer = PEER_IDS.indexOf(id) !== -1;
    var hearts = 0;
    if(typeof WorldState !== 'undefined' && WorldState && typeof WorldState.getFriendship === 'function'){
      try {
        var f = WorldState.getFriendship(id);
        if(f && typeof f.hearts === 'number') hearts = f.hearts;
      } catch(_e){}
    }
    var allowed = isPeer && hearts >= 4;
    return {
      allowed: allowed,
      isPeer: isPeer,
      hearts: hearts,
      promptKo: allowed ? '말 놓을까요?' : '아직 존댓말이 좋아요.',
      promptEn: allowed
        ? 'You reached ' + hearts + '♥! Shall we switch to friendly casual speech (반말)?'
        : (isPeer ? 'Reach 4♥ friendship to unlock casual speech (반말).' : 'Use polite speech (존댓말) with adult residents.')
    };
  }

  function diagnoseRegister(text, expectedLevel){
    var raw = String(text || '').trim();
    var expected = expectedLevel === 'casual' ? 'casual' : 'polite';
    if(!raw){
      return {
        ok: false,
        detected: 'unknown',
        expected: expected,
        slip: false,
        messageKo: '문장을 입력해 주세요.',
        messageEn: 'Enter a Korean sentence to check its speech level.',
        suggestion: ''
      };
    }

    var clean = raw.replace(/[.!?~\s]+$/g, '');
    var politeEnd = /(습니다|ㅂ니다|세요|십시오|해요|이에요|예요|아요|어요|여요|까요|나요|군요|네요|거든요|잖아요|요)$/.test(clean);
    var politePronoun = /(^|\s)(저는|제가|저희|선생님|안녕하세요|감사합니다|고맙습니다|죄송합니다|미안합니다)(\s|$|[.,!?])/.test(raw);
    var casualEnd = /(해|야|지|니|냐|가|와|자|봐|사|타|써|줘|먹어|마셔|좋아|싫어|고마워|미안해|알았어|몰라|괜찮아|있어|없어|했어|갔어|왔어|볼래|할래|줄래|안녕)$/.test(clean);
    var casualPronoun = /(^|\s)(나는|내가|너는|네가|응|어|야)(\s|$|[.,!?])/.test(raw);

    var detected = 'unknown';
    if(politeEnd || (politePronoun && !casualEnd)) detected = 'polite';
    else if(casualEnd || casualPronoun) detected = 'casual';

    var mixedSlip = (politeEnd && casualPronoun) || (casualEnd && politePronoun);
    var slip = mixedSlip || (detected !== 'unknown' && detected !== expected);

    if(mixedSlip){
      return {
        ok: false,
        detected: detected,
        expected: expected,
        slip: true,
        messageKo: '높임말과 반말이 섞였어요!',
        messageEn: 'Polite (존댓말) and casual (반말) markers are mixed in one sentence.',
        suggestion: expected === 'polite' ? 'Use 저/제 with -아요/-어요/-요.' : 'Use 나/내 with casual endings (-아/-어/-야).'
      };
    }

    if(slip){
      if(expected === 'polite'){
        return {
          ok: false,
          detected: 'casual',
          expected: 'polite',
          slip: true,
          messageKo: '조금 더 공손한 존댓말이 좋아요.',
          messageEn: 'That sounds casual (반말). Use polite speech (존댓말, ending in -요/-습니다) here.',
          suggestion: 'Try adding -요 or -세요 at the end.'
        };
      }
      return {
        ok: false,
        detected: 'polite',
        expected: 'casual',
        slip: true,
        messageKo: '친구 사이니까 편하게 반말해도 돼요!',
        messageEn: 'You used polite speech (존댓말) — with a 4–5♥ peer friend you can drop -요 (반말)!',
        suggestion: 'Try dropping -요 for a warm casual tone.'
      };
    }

    return {
      ok: true,
      detected: detected,
      expected: expected,
      slip: false,
      messageKo: expected === 'polite' ? '자연스러운 존댓말이에요!' : '자연스러운 반말이에요!',
      messageEn: expected === 'polite' ? 'Natural polite speech (존댓말)!' : 'Natural friendly casual speech (반말)!',
      suggestion: ''
    };
  }

  var OVERHEARD = [
    {
      id: 'banter-cafe-morning',
      titleKo: '카페 아침 인사',
      titleEn: 'Morning at the Reef Cafe',
      region: 'town',
      register: 'polite',
      speakers: [
        { id: 'cafe-seahorse', name: 'Chef Seahorse', icon: '🐴' },
        { id: 'hana', name: 'Hana', icon: '🐢' }
      ],
      lines: [
        {
          speakerIdx: 0,
          ko: '어서 오세요! 오늘 날씨가 정말 좋지요?',
          en: 'Welcome! The weather is really nice today, isn’t it?',
          gloss: '어서=quickly;오세요=come in=오다;오늘=today;날씨가=weather=날씨;정말=really;좋지요=is good=좋다'
        },
        {
          speakerIdx: 1,
          ko: '네, 따뜻한 유자차 한 잔 주세요.',
          en: 'Yes, please give me one cup of warm yuja tea.',
          gloss: '네=yes;따뜻한=warm=따뜻하다;유자차=yuja tea;한=one;잔=cup;주세요=please give=주다'
        },
        {
          speakerIdx: 0,
          ko: '잠시만 기다려 주세요. 금방 나와요.',
          en: 'Please wait just a moment. It comes right out.',
          gloss: '잠시만=just a moment=잠시;기다려=wait=기다리다;주세요=please=주다;금방=right away;나와요=comes out=나오다'
        }
      ],
      question: {
        promptEn: 'What did Hana order at the cafe?',
        promptKo: '하나는 무엇을 주문했어요?',
        choices: [
          '따뜻한 유자차 한 잔을 주문했어요.',
          '시원한 아이스 커피를 주문했어요.',
          '달콤한 딸기 케이크를 주문했어요.'
        ],
        answerIdx: 0,
        explainEn: 'Hana asked for 따뜻한 유자차 한 잔 (one cup of warm yuja tea).'
      }
    },
    {
      id: 'banter-beach-shells',
      titleKo: '바닷가 조개 줍기',
      titleEn: 'Shell Hunting at the Beach',
      region: 'beach',
      register: 'casual',
      speakers: [
        { id: 'pip', name: 'Pip', icon: '🦀' },
        { id: 'mira', name: 'Mira', icon: '🐙' }
      ],
      lines: [
        {
          speakerIdx: 0,
          ko: '미라야, 여기 반짝이는 조개 좀 봐!',
          en: 'Mira, look at this sparkling shell here!',
          gloss: '미라야=Mira;여기=here;반짝이는=sparkling=반짝이다;조개=seashell;좀=a bit;봐=look=보다'
        },
        {
          speakerIdx: 1,
          ko: '우와, 색깔이 정말 예쁘다!',
          en: 'Whoa, the color is really pretty!',
          gloss: '우와=whoa;색깔이=color=색깔;정말=really;예쁘다=is pretty'
        },
        {
          speakerIdx: 0,
          ko: '우리 하나씩 나눠 가지자.',
          en: 'Let’s each take one and share.',
          gloss: '우리=we;하나씩=one each=하나;나눠=share=나누다;가지자=let us keep=가지다'
        }
      ],
      question: {
        promptEn: 'What did Pip and Mira decide to do?',
        promptKo: '핍과 미라는 무엇을 하기로 했어요?',
        choices: [
          '반짝이는 조개를 하나씩 나눠 가지기로 했어요.',
          '모래성을 크게 만들고 집에 가기로 했어요.',
          '바다에서 수영하고 점심을 먹기로 했어요.'
        ],
        answerIdx: 0,
        explainEn: 'Pip suggested 하나씩 나눠 가지자 (let’s share one each).'
      }
    },
    {
      id: 'banter-caves-echo',
      titleKo: '동굴 메아리 연습',
      titleEn: 'Echo Cave Practice',
      region: 'caves',
      register: 'casual',
      speakers: [
        { id: 'echo', name: 'Echo', icon: '🐬' },
        { id: 'jisu', name: 'Jisu', icon: '🐠' }
      ],
      lines: [
        {
          speakerIdx: 0,
          ko: '지수야, 내 목소리 크게 들려?',
          en: 'Jisu, can you hear my voice loudly?',
          gloss: '지수야=Jisu;내=my;목소리=voice;크게=loudly=크다;들려=is heard=들리다'
        },
        {
          speakerIdx: 1,
          ko: '응! 동굴이라서 소리가 맑게 울려.',
          en: 'Yeah! Because it is a cave, the sound rings clearly.',
          gloss: '응=yeah;동굴이라서=because it is a cave=동굴;소리가=sound=소리;맑게=clearly=맑다;울려=echoes=울리다'
        },
        {
          speakerIdx: 0,
          ko: '그럼 같이 노래 불러 보자!',
          en: 'Then let’s try singing a song together!',
          gloss: '그럼=then;같이=together;노래=song;불러=sing=부르다;보자=let us try=보다'
        }
      ],
      question: {
        promptEn: 'Why did Echo’s voice ring so clearly?',
        promptKo: '왜 에코의 목소리가 맑게 울렸어요?',
        choices: [
          '소리 동굴 안이라서 목소리가 맑게 울렸어요.',
          '바닷바람이 강하게 불어서 크게 들렸어요.',
          '마이크를 새로 사서 소리가 잘 나왔어요.'
        ],
        answerIdx: 0,
        explainEn: 'Jisu explained 동굴이라서 소리가 맑게 울려 (because it’s a cave).'
      }
    },
    {
      id: 'banter-restaurant-lunch',
      titleKo: '식당 점심 메뉴',
      titleEn: 'Lunch at Otter Kitchen',
      region: 'town',
      register: 'polite',
      speakers: [
        { id: 'restaurant-otter', name: 'Otter Chef', icon: '🦦' },
        { id: 'bok', name: 'Bok', icon: '🐡' }
      ],
      lines: [
        {
          speakerIdx: 0,
          ko: '오늘 점심은 김치찌개하고 비빔밥이 맛있어요.',
          en: 'For lunch today, kimchi stew and bibimbap are delicious.',
          gloss: '오늘=today;점심은=lunch=점심;김치찌개하고=kimchi stew and=김치찌개;비빔밥이=bibimbap=비빔밥;맛있어요=is delicious=맛있다'
        },
        {
          speakerIdx: 1,
          ko: '저는 맵지 않은 비빔밥으로 주세요.',
          en: 'Please give me the non-spicy bibimbap.',
          gloss: '저는=I (polite)=저;맵지=spicy=맵다;않은=not=않다;비빔밥으로=as bibimbap=비빔밥;주세요=please give=주다'
        },
        {
          speakerIdx: 0,
          ko: '알겠습니다! 고추장은 조금만 넣을게요.',
          en: 'Understood! I will put in just a little gochujang.',
          gloss: '알겠습니다=understood=알다;고추장은=gochujang=고추장;조금만=just a little=조금;넣을게요=I will put in=넣다'
        }
      ],
      question: {
        promptEn: 'What kind of bibimbap did Bok ask for?',
        promptKo: '복이는 어떤 비빔밥을 부탁했어요?',
        choices: [
          '맵지 않은 비빔밥을 부탁했어요.',
          '고추장을 많이 넣은 비빔밥을 부탁했어요.',
          '김치찌개와 같이 먹는 국수를 부탁했어요.'
        ],
        answerIdx: 0,
        explainEn: 'Bok asked for 맵지 않은 비빔밥 (non-spicy bibimbap).'
      }
    },
    {
      id: 'banter-lagoon-book',
      titleKo: '호수 책 추천',
      titleEn: 'Book Pick at Story Lagoon',
      region: 'lagoon',
      register: 'casual',
      speakers: [
        { id: 'hana', name: 'Hana', icon: '🐢' },
        { id: 'echo', name: 'Echo', icon: '🐬' }
      ],
      lines: [
        {
          speakerIdx: 0,
          ko: '에코야, 지금 읽는 책 재미있어?',
          en: 'Echo, is the book you are reading now interesting?',
          gloss: '에코야=Echo;지금=now;읽는=reading=읽다;책=book;재미있어=is interesting=재미있다'
        },
        {
          speakerIdx: 1,
          ko: '응, 바다 여행 이야기라서 시간 가는 줄 몰라.',
          en: 'Yeah, it’s a sea travel story so I lose track of time.',
          gloss: '응=yeah;바다=sea;여행=travel;이야기라서=because it is a story=이야기;시간=time;가는=passing=가다;줄=way;몰라=do not know=모르다'
        },
        {
          speakerIdx: 0,
          ko: '다 읽으면 나도 빌려줘!',
          en: 'When you finish reading it, lend it to me too!',
          gloss: '다=all;읽으면=if you read=읽다;나도=me too=나;빌려줘=lend me=빌려주다'
        }
      ],
      question: {
        promptEn: 'What is Echo’s book about?',
        promptKo: '에코가 읽는 책은 무슨 이야기예요?',
        choices: [
          '신나는 바다 여행 이야기예요.',
          '맛있는 요리 만드는 이야기예요.',
          '높은 산에 오르는 이야기예요.'
        ],
        answerIdx: 0,
        explainEn: 'Echo said 바다 여행 이야기라서 (because it is a sea travel story).'
      }
    },
    {
      id: 'banter-subway-direction',
      titleKo: '지하철 길 안내',
      titleEn: 'Subway Directions',
      region: 'town',
      register: 'polite',
      speakers: [
        { id: 'mira', name: 'Mira', icon: '🐙' },
        { id: 'subway-ray', name: 'Ray Stationmaster', icon: '🦈' }
      ],
      lines: [
        {
          speakerIdx: 0,
          ko: '실례지만 산호 도서관은 몇 번 출구예요?',
          en: 'Excuse me, which exit is the Coral Library?',
          gloss: '실례지만=excuse me but=실례;산호=coral;도서관은=library=도서관;몇=which;번=number;출구예요=is the exit=출구'
        },
        {
          speakerIdx: 1,
          ko: '삼 번 출구로 나가서 오른쪽으로 가세요.',
          en: 'Go out Exit 3 and head to the right.',
          gloss: '삼=three;번=number;출구로=through exit=출구;나가서=go out and=나가다;오른쪽으로=to the right=오른쪽;가세요=please go=가다'
        },
        {
          speakerIdx: 0,
          ko: '친절하게 알려 주셔서 감사합니다!',
          en: 'Thank you for telling me so kindly!',
          gloss: '친절하게=kindly=친절하다;알려=inform=알리다;주셔서=for giving=주다;감사합니다=thank you'
        }
      ],
      question: {
        promptEn: 'How do you get to Coral Library from the station?',
        promptKo: '산호 도서관에 가려면 어떻게 가야 해요?',
        choices: [
          '삼 번 출구로 나가서 오른쪽으로 가야 해요.',
          '일 번 출구로 나가서 왼쪽으로 가야 해요.',
          '지하철을 한 정거장 더 타고 가야 해요.'
        ],
        answerIdx: 0,
        explainEn: 'Ray said 삼 번 출구로 나가서 오른쪽으로 가세요 (Exit 3, then right).'
      }
    },
    {
      id: 'banter-light-stars',
      titleKo: '등대 별 구경',
      titleEn: 'Stargazing at the Lighthouse',
      region: 'light',
      register: 'casual',
      speakers: [
        { id: 'jisu', name: 'Jisu', icon: '🐠' },
        { id: 'bok', name: 'Bok', icon: '🐡' }
      ],
      lines: [
        {
          speakerIdx: 0,
          ko: '복아, 오늘 밤 하늘에 별이 진짜 많다!',
          en: 'Bok, there are really many stars in the night sky today!',
          gloss: '복아=Bok;오늘=today;밤=night;하늘에=in the sky=하늘;별이=stars=별;진짜=really;많다=are many'
        },
        {
          speakerIdx: 1,
          ko: '맞아, 등대 불빛도 물 위에서 빛나네.',
          en: 'Right, the lighthouse beam shines on the water too.',
          gloss: '맞아=right=맞다;등대=lighthouse;불빛도=light too=불빛;물=water;위에서=on top=위;빛나네=shines=빛나다'
        },
        {
          speakerIdx: 0,
          ko: '우리 사진 한 장 같이 찍자!',
          en: 'Let’s take a photo together!',
          gloss: '우리=we;사진=photo;한=one;장=sheet;같이=together;찍자=let us take=찍다'
        }
      ],
      question: {
        promptEn: 'What did Jisu suggest doing at the lighthouse?',
        promptKo: '지수는 등대에서 무엇을 하자고 했어요?',
        choices: [
          '같이 사진 한 장 찍자고 했어요.',
          '배가 고프니까 식당에 가자고 했어요.',
          '내일 아침에 다시 오자고 했어요.'
        ],
        answerIdx: 0,
        explainEn: 'Jisu said 우리 사진 한 장 같이 찍자! (Let’s take a photo together!)'
      }
    },
    {
      id: 'banter-pharmacy-care',
      titleKo: '약국 따뜻한 배려',
      titleEn: 'Care at the Reef Pharmacy',
      region: 'town',
      register: 'polite',
      speakers: [
        { id: 'pharmacy-shrimp', name: 'Dr. Shrimp', icon: '🦐' },
        { id: 'friend-seal', name: 'Seal', icon: '🦭' }
      ],
      lines: [
        {
          speakerIdx: 0,
          ko: '목이 아프면 따뜻한 물을 자주 마시세요.',
          en: 'If your throat hurts, please drink warm water often.',
          gloss: '목이=throat=목;아프면=if it hurts=아프다;따뜻한=warm=따뜻하다;물을=water=물;자주=often;마시세요=please drink=마시다'
        },
        {
          speakerIdx: 1,
          ko: '네, 오늘 밤에는 일찍 푹 쉴게요.',
          en: 'Yes, tonight I will rest deeply and early.',
          gloss: '네=yes;오늘=today;밤에는=at night=밤;일찍=early;푹=deeply;쉴게요=I will rest=쉬다'
        },
        {
          speakerIdx: 0,
          ko: '내일은 금방 괜찮아질 거예요.',
          en: 'Tomorrow you will feel better right away.',
          gloss: '내일은=tomorrow=내일;금방=soon;괜찮아질=become okay=괜찮아지다;거예요=will be'
        }
      ],
      question: {
        promptEn: 'What advice did Dr. Shrimp give Seal?',
        promptKo: '약사님은 물개에게 어떤 조언을 했어요?',
        choices: [
          '따뜻한 물을 자주 마시라고 했어요.',
          '차가운 얼음 물을 많이 마시라고 했어요.',
          '바닷바람을 맞으며 달리라고 했어요.'
        ],
        answerIdx: 0,
        explainEn: 'Dr. Shrimp advised 따뜻한 물을 자주 마시세요 (drink warm water often).'
      }
    }
  ];

  function renderBanterHTML(dialogue, opts){
    opts = opts || {};
    var d = dialogue || OVERHEARD[0];
    var showEn = !!opts.showEn;
    var regBadge = d.register === 'casual' ? '💬 반말 (Casual · Peers)' : '🙇 존댓말 (Polite)';

    var linesHtml = (d.lines || []).map(function(ln, idx){
      var sp = d.speakers[ln.speakerIdx] || d.speakers[0];
      return (
        '<div class="sl-turn sl-s' + (ln.speakerIdx % 2) + '">' +
          '<div class="sl-who">' +
            '<span>' + slEsc(sp.icon) + ' <b>' + slEsc(sp.name) + '</b></span>' +
            '<button type="button" class="sl-say" data-sl-say="' + idx + '" aria-label="Hear line ' + (idx + 1) + '">🔊</button>' +
          '</div>' +
          '<div class="sl-ko" lang="ko">' + renderTokens(ln.ko, ln.gloss) + '</div>' +
          '<div class="sl-en"' + (showEn ? '' : ' hidden') + '>' + slEsc(ln.en) + '</div>' +
        '</div>'
      );
    }).join('');

    var q = d.question;
    var qHtml = q ? (
      '<div class="sl-quiz">' +
        '<div class="sl-q-title">Check: ' + slEsc(q.promptEn) + ' <span lang="ko">(' + slEsc(q.promptKo) + ')</span></div>' +
        '<div class="sl-q-choices">' +
          q.choices.map(function(c, ci){
            return '<button type="button" class="sl-q-btn" lang="ko" data-sl-ans="' + ci + '">' + slEsc(c) + '</button>';
          }).join('') +
        '</div>' +
        '<div class="sl-q-fb" data-sl-fb hidden></div>' +
      '</div>'
    ) : '';

    return (
      '<div class="sl-card" role="dialog" aria-modal="true" aria-label="Overheard Reef Banter">' +
        '<header class="sl-head">' +
          '<div><span class="sl-badge">' + slEsc(regBadge) + '</span><h2><span lang="ko">' + slEsc(d.titleKo) + '</span> <small>' + slEsc(d.titleEn) + '</small></h2></div>' +
          '<div class="sl-head-btns">' +
            '<button type="button" class="sl-peek" data-sl-peek aria-pressed="' + (showEn ? 'true' : 'false') + '">' + (showEn ? 'Hide EN' : 'Peek EN') + '</button>' +
            '<button type="button" class="sl-close" data-sl-close aria-label="Close">×</button>' +
          '</div>' +
        '</header>' +
        '<div class="sl-body">' + linesHtml + qHtml + '</div>' +
      '</div>'
    );
  }

  function ensureStyle(){
    if(typeof document === 'undefined' || document.getElementById('speech-levels-style')) return;
    var st = document.createElement('style');
    st.id = 'speech-levels-style';
    st.textContent = [
      '#speech-levels-modal{position:fixed;inset:0;z-index:9992;background:rgba(12,20,34,.74);display:flex;align-items:center;justify-content:center;padding:10px;box-sizing:border-box}',
      '.sl-card{width:100%;max-width:480px;max-height:calc(100dvh - 20px);background:#fffdf9;color:#1b2836;border-radius:18px;border:2px solid #d7ccb4;box-shadow:0 16px 40px rgba(0,0,0,.35);display:flex;flex-direction:column;overflow:hidden;font-family:system-ui,-apple-system,sans-serif}',
      '.sl-head{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 12px;background:#f5efe0;border-bottom:1px solid #e1d6be}',
      '.sl-badge{font-size:11px;font-weight:700;color:#6e4f1d;display:block}',
      '.sl-head h2{margin:2px 0 0;font-size:16px} .sl-head h2 small{font-size:12px;color:#5a6875;font-weight:600}',
      '.sl-head-btns{display:flex;gap:6px;align-items:center}',
      '.sl-peek{border:1px solid #8c764c;background:#fff;border-radius:999px;padding:5px 10px;font-size:12px;font-weight:700;cursor:pointer}',
      '.sl-peek[aria-pressed="true"]{background:#1f6f68;color:#fff;border-color:#1f6f68}',
      '.sl-close{width:30px;height:30px;border-radius:50%;border:1px solid #c9bc9f;background:#fff;font-size:18px;cursor:pointer}',
      '.sl-body{padding:10px 12px;overflow-y:auto;display:grid;gap:8px}',
      '.sl-turn{border-radius:12px;padding:8px 10px;border:1px solid #e4decb;background:#fff}',
      '.sl-turn.sl-s1{background:#f3f9f8;border-color:#cfe6e3}',
      '.sl-who{display:flex;justify-content:space-between;align-items:center;font-size:12px;margin-bottom:4px}',
      '.sl-say{border:1px solid #d1e0de;background:#eef6f5;border-radius:999px;padding:2px 8px;cursor:pointer}',
      '.sl-ko{font-size:15px;line-height:1.5;display:flex;flex-wrap:wrap;gap:4px}',
      '.sl-tok{background:transparent;border:none;border-bottom:1px dashed #b9c7d4;padding:1px 2px;font-size:inherit;color:#152533;cursor:pointer;font-family:inherit}',
      '.sl-en{margin-top:4px;font-size:12px;color:#4f5f6e}',
      '.sl-quiz{background:#f8f5ec;border:1px solid #e2d7be;border-radius:12px;padding:10px}',
      '.sl-q-title{font-size:12px;font-weight:700;margin-bottom:6px;color:#2b3a4a}',
      '.sl-q-choices{display:grid;gap:6px}',
      '.sl-q-btn{text-align:left;border:1px solid #cfc3a8;background:#fff;border-radius:10px;padding:7px 10px;font-size:13px;cursor:pointer}',
      '.sl-q-btn.good{background:#e6f9ef;border-color:#1f9d5a;color:#0e5c33}',
      '.sl-q-btn.bad{background:#fdeceb;border-color:#d64545;color:#7c1d1d}',
      '.sl-q-fb{margin-top:6px;font-size:12px;color:#1f5e58;font-weight:600}'
    ].join('\n');
    document.head.appendChild(st);
  }

  function closeBanter(){
    if(typeof document === 'undefined') return;
    var el = document.getElementById('speech-levels-modal');
    if(el) el.remove();
  }

  function openBanter(idOrOpts){
    if(typeof document === 'undefined' || !document.body) return null;
    ensureStyle();
    closeBanter();
    var targetId = typeof idOrOpts === 'string' ? idOrOpts : (idOrOpts && idOrOpts.id);
    var dialogue = OVERHEARD.find(function(x){ return x.id === targetId; }) || OVERHEARD[0];
    var showEn = !!(idOrOpts && idOrOpts.showEn);

    var wrap = document.createElement('div');
    wrap.id = 'speech-levels-modal';
    wrap.innerHTML = renderBanterHTML(dialogue, { showEn: showEn });
    document.body.appendChild(wrap);

    wrap.addEventListener('click', function(ev){
      if(ev.target === wrap || ev.target.closest('[data-sl-close]')){
        closeBanter();
        return;
      }
      var peek = ev.target.closest('[data-sl-peek]');
      if(peek){
        showEn = !showEn;
        peek.setAttribute('aria-pressed', showEn ? 'true' : 'false');
        peek.textContent = showEn ? 'Hide EN' : 'Peek EN';
        wrap.querySelectorAll('.sl-en').forEach(function(p){ p.hidden = !showEn; });
        return;
      }
      var say = ev.target.closest('[data-sl-say]');
      if(say){
        var idx = parseInt(say.getAttribute('data-sl-say'), 10);
        if(dialogue.lines[idx]) slSpeak(dialogue.lines[idx].ko);
        return;
      }
      var ans = ev.target.closest('[data-sl-ans]');
      if(ans && dialogue.question){
        var picked = parseInt(ans.getAttribute('data-sl-ans'), 10);
        var ok = picked === dialogue.question.answerIdx;
        wrap.querySelectorAll('[data-sl-ans]').forEach(function(b){
          var bi = parseInt(b.getAttribute('data-sl-ans'), 10);
          if(bi === dialogue.question.answerIdx) b.classList.add('good');
          else if(b === ans && !ok) b.classList.add('bad');
          b.disabled = true;
        });
        var fb = wrap.querySelector('[data-sl-fb]');
        if(fb){
          fb.hidden = false;
          fb.textContent = (ok ? '✓ ' : '✗ ') + dialogue.question.explainEn;
        }
      }
    });

    return dialogue;
  }

  root.SpeechLevels = {
    OVERHEARD: OVERHEARD,
    PEER_IDS: PEER_IDS,
    canUseBanmal: canUseBanmal,
    diagnoseRegister: diagnoseRegister,
    renderBanterHTML: renderBanterHTML,
    openBanter: openBanter,
    closeBanter: closeBanter
  };
})();
