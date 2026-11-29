/* ============================================================================
   patterns-a2b1-data.js — M13 Pattern Pier 2.0 (40 A2-B1 Grammar Patterns)
   + Authentic Korean Real-World Simulator Data (12 Simulations)
   Exposes window.PATTERNS_A2B1 and window.REALWORLD_SIM_DATA
   ============================================================================ */
(function(root){
  'use strict';

  var PATTERNS_A2B1 = [
    // 1
    {
      id: 'try_doing',
      ko: '-아/어 보다',
      en: 'Try doing something',
      level: 'A2',
      explain: 'Attach -아/어 보다 to a verb stem to express trying something out or having an experience.',
      examples: [
        { ko: '한국 음식을 먹어 보세요.', en: 'Try eating Korean food.', w: '한국=Korea=한국;음식을=food=음식;먹어=eat=먹어요;보세요=try=보다' },
        { ko: '제주도에 가 봤어요.', en: 'I have been to Jeju Island.', w: '제주도에=to Jeju Island=제주도;가=go=가요;봤어요=tried (experienced)=보다' }
      ],
      quiz: {
        prompt: 'Which sentence means "Try drinking warm tea"?',
        promptEn: 'Pick the natural polite sentence.',
        choices: ['따뜻한 차를 마셔 보세요.', '따뜻한 차를 마시고 싶어요.', '따뜻한 차를 마셔야 해요.'],
        answer: 0,
        why: '-아/어 보다 expresses trying something: 마셔 보세요.'
      }
    },
    // 2
    {
      id: 'can_cannot',
      ko: '-(으)ㄹ 수 있다/없다',
      en: 'Can / Cannot',
      level: 'A2',
      explain: 'Expresses ability or possibility. Use -ㄹ 수 있다 after vowels, -을 수 있다 after consonants.',
      examples: [
        { ko: '한국어를 읽을 수 있어요.', en: 'I can read Korean.', w: '한국어를=Korean=한국어;읽을=read=읽어요;수=way=수;있어요=can=있어요' },
        { ko: '오늘 밤에는 갈 수 없어요.', en: 'I cannot go tonight.', w: '오늘=today=오늘;밤에는=at night=밤;갈=go=가요;수=way=수;없어요=cannot=없어요' }
      ],
      quiz: {
        prompt: 'Which sentence means "I can swim well"?',
        promptEn: 'Choose the correct ability pattern.',
        choices: ['수영을 잘할 수 있어요.', '수영을 잘해야 해요.', '수영을 잘하고 있어요.'],
        answer: 0,
        why: '-(으)ㄹ 수 있어요 expresses ability ("can").'
      }
    },
    // 3
    {
      id: 'must_have_to',
      ko: '-아/어야 하다',
      en: 'Must / Have to',
      level: 'A2',
      explain: 'Indicates obligation or necessity ("must" or "should").',
      examples: [
        { ko: '내일 일찍 일어나야 해요.', en: 'I have to wake up early tomorrow.', w: '내일=tomorrow=내일;일찍=early=일찍;일어나야=must wake up=일어나다;해요=do=해요' },
        { ko: '여권을 꼭 챙겨야 해요.', en: 'You must be sure to pack your passport.', w: '여권을=passport=여권;꼭=surely=꼭;챙겨야=must pack=챙기다;해요=do=해요' }
      ],
      quiz: {
        prompt: 'Which sentence means "I must go home now"?',
        promptEn: 'Pick the obligation pattern.',
        choices: ['지금 집에 가야 해요.', '지금 집에 가고 싶어요.', '지금 집에 가도 돼요.'],
        answer: 0,
        why: '-아/어야 해요 expresses necessity ("must").'
      }
    },
    // 4
    {
      id: 'may_allowed',
      ko: '-아/어도 되다',
      en: 'May / Allowed to',
      level: 'A2',
      explain: 'Used to ask for or grant permission ("May I...?" / "You may...").',
      examples: [
        { ko: '여기에 앉아도 돼요?', en: 'May I sit here?', w: '여기에=here=여기;앉아도=even if sit=앉아요;돼요=is okay=되다' },
        { ko: '사진을 찍어도 돼요.', en: 'You may take photos.', w: '사진을=photo=사진;찍어도=even if take=찍다;돼요=is okay=되다' }
      ],
      quiz: {
        prompt: 'Which sentence asks "May I open the window?"',
        promptEn: 'Pick the permission question.',
        choices: ['창문을 열어도 돼요?', '창문을 열어야 해요?', '창문을 열 수 없어요?'],
        answer: 0,
        why: '-아/어도 돼요? asks for permission.'
      }
    },
    // 5
    {
      id: 'prohibition',
      ko: '-(으)면 안 되다',
      en: 'Must not / Not allowed',
      level: 'A2',
      explain: 'Expresses prohibition or something that should not be done.',
      examples: [
        { ko: '여기에서 뛰면 안 돼요.', en: 'You must not run here.', w: '여기에서=here=여기;뛰면=if run=뛰다;안=not=안;돼요=is okay=되다' },
        { ko: '도서관에서 떠들면 안 돼요.', en: 'You must not make noise in the library.', w: '도서관에서=in library=도서관;떠들면=if make noise=떠들다;안=not=안;돼요=is okay=되다' }
      ],
      quiz: {
        prompt: 'Which sentence means "You must not park here"?',
        promptEn: 'Pick the prohibition sentence.',
        choices: ['여기에 주차하면 안 돼요.', '여기에 주차해도 돼요.', '여기에 주차할 수 있어요.'],
        answer: 0,
        why: '-(으)면 안 돼요 expresses prohibition ("must not").'
      }
    },
    // 6
    {
      id: 'because_aseo',
      ko: '-아/어서',
      en: 'Because / So (cause)',
      level: 'A2',
      explain: 'Connects a reason or cause to a natural result. Never used with past tense -았/었- before -어서.',
      examples: [
        { ko: '비가 와서 집에 있어요.', en: 'Because it is raining, I am at home.', w: '비가=rain=비;와서=because coming=와요;집에=at home=집;있어요=am=있어요' },
        { ko: '배가 고파서 밥을 먹었어요.', en: 'Because I was hungry, I ate a meal.', w: '배가=stomach=배;고파서=because hungry=고프다;밥을=meal=밥;먹었어요=ate=먹어요' }
      ],
      quiz: {
        prompt: 'Which sentence correctly says "Because I was busy, I could not go"?',
        promptEn: 'Remember: no past tense before -아/어서.',
        choices: ['바빠서 못 갔어요.', '바빴어서 못 갔어요.', '바쁘지만 못 갔어요.'],
        answer: 0,
        why: 'Past tense -았/었- is not attached before -아/어서; use 바빠서.'
      }
    },
    // 7
    {
      id: 'because_nikka',
      ko: '-(으)니까',
      en: 'Since / Because (with suggestions)',
      level: 'A2',
      explain: 'Gives a reason, especially before imperatives (-세요) or suggestions (-을까요, -ㅂ시다).',
      examples: [
        { ko: '날씨가 추우니까 코트를 입으세요.', en: 'Since it is cold, please wear a coat.', w: '날씨가=weather=날씨;추우니까=since cold=춥다;코트를=coat=코트;입으세요=please wear=입다' },
        { ko: '시간이 없으니까 빨리 가요.', en: 'Since we have no time, let us go quickly.', w: '시간이=time=시간;없으니까=since none=없어요;빨리=quickly=빨리;가요=let us go=가요' }
      ],
      quiz: {
        prompt: 'Which sentence naturally says "Since it is raining, take an umbrella"?',
        promptEn: 'Use -(으)니까 before a polite command.',
        choices: ['비가 오니까 우산을 쓰세요.', '비가 오면서 우산을 쓰세요.', '비가 오지만 우산을 쓰세요.'],
        answer: 0,
        why: '-(으)니까 pairs naturally with polite requests like 쓰세요.'
      }
    },
    // 8
    {
      id: 'because_gi_ttaemune',
      ko: '-기 때문에',
      en: 'Because of (clear reason)',
      level: 'A2',
      explain: 'States a clear, objective reason ("because...").',
      examples: [
        { ko: '감기에 걸렸기 때문에 쉬어야 해요.', en: 'Because I caught a cold, I have to rest.', w: '감기에=cold=감기;걸렸기=caught=걸리다;때문에=because=때문;쉬어야=must rest=쉬다;해요=do=해요' },
        { ko: '눈이 오기 때문에 길이 미끄러워요.', en: 'Because it is snowing, the road is slippery.', w: '눈이=snow=눈;오기=coming=오다;때문에=because=때문;길이=road=길;미끄러워요=is slippery=미끄럽다' }
      ],
      quiz: {
        prompt: 'Which sentence means "Because I like music, I listen often"?',
        promptEn: 'Pick the -기 때문에 pattern.',
        choices: ['음악을 좋아하기 때문에 자주 들어요.', '음악을 좋아하기 전에 자주 들어요.', '음악을 좋아하기 위해서 자주 들어요.'],
        answer: 0,
        why: '-기 때문에 states the reason ("because").'
      }
    },
    // 9
    {
      id: 'contrast_jiman',
      ko: '-지만',
      en: 'But / Although',
      level: 'A2',
      explain: 'Connects two contrasting clauses ("...but...").',
      examples: [
        { ko: '한국어는 어렵지만 재미있어요.', en: 'Korean is difficult, but it is fun.', w: '한국어는=Korean=한국어;어렵지만=difficult but=어렵다;재미있어요=is fun=재미있어요' },
        { ko: '가격은 비싸지만 품질이 좋아요.', en: 'The price is expensive, but the quality is good.', w: '가격은=price=가격;비싸지만=expensive but=비싸요;품질이=quality=품질;좋아요=is good=좋아요' }
      ],
      quiz: {
        prompt: 'Which sentence means "It is small, but cozy"?',
        promptEn: 'Pick the contrast connector.',
        choices: ['작지만 아늑해요.', '작아서 아늑해요.', '작으면 아늑해요.'],
        answer: 0,
        why: '-지만 connects two contrasting ideas ("small, but cozy").'
      }
    },
    // 10
    {
      id: 'background_neunde',
      ko: '-(으)ㄴ/는데',
      en: 'Background / Soft contrast',
      level: 'A2',
      explain: 'Sets background context or introduces a gentle contrast. Use -는데 for verbs, -(으)ㄴ데 for adjectives.',
      examples: [
        { ko: '시간이 없는데 어떻게 하죠?', en: 'We have no time, so what shall we do?', w: '시간이=time=시간;없는데=none so=없어요;어떻게=how=어떻게;하죠=shall we do=하다' },
        { ko: '이 옷은 예쁜데 좀 작아요.', en: 'This outfit is pretty, though it is a bit small.', w: '이=this=이;옷은=clothes=옷;예쁜데=pretty but=예뻐요;좀=a bit=좀;작아요=is small=작아요' }
      ],
      quiz: {
        prompt: 'Which sentence sets background: "It is raining outside, so take an umbrella"?',
        promptEn: 'Pick the -는데 background clause.',
        choices: ['밖에 비가 오는데 우산 가져가세요.', '밖에 비가 오려고 우산 가져가세요.', '밖에 비가 오다가 우산 가져가세요.'],
        answer: 0,
        why: '-는데 provides background context for the following request.'
      }
    },
    // 11
    {
      id: 'if_when_myeon',
      ko: '-(으)면',
      en: 'If / When',
      level: 'A2',
      explain: 'Expresses a condition ("if") or general "when".',
      examples: [
        { ko: '봄이 오면 꽃이 피어요.', en: 'When spring comes, flowers bloom.', w: '봄이=spring=봄;오면=when comes=와요;꽃이=flowers=꽃;피어요=bloom=피다' },
        { ko: '시간이 있으면 같이 점심 먹어요.', en: 'If you have time, let us eat lunch together.', w: '시간이=time=시간;있으면=if have=있어요;같이=together=같이;점심=lunch=점심;먹어요=eat=먹어요' }
      ],
      quiz: {
        prompt: 'Which sentence means "If you press this button, the door opens"?',
        promptEn: 'Pick the conditional sentence.',
        choices: ['이 버튼을 누르면 문이 열려요.', '이 버튼을 눌러서 문이 열려요.', '이 버튼을 누르지만 문이 열려요.'],
        answer: 0,
        why: '-(으)면 expresses a condition ("if you press").'
      }
    },
    // 12
    {
      id: 'when_eul_ttae',
      ko: '-(으)ㄹ 때',
      en: 'When (at the time of)',
      level: 'A2',
      explain: 'Marks the time when an action or state happens.',
      examples: [
        { ko: '피곤할 때 따뜻한 차를 마셔요.', en: 'When I am tired, I drink warm tea.', w: '피곤할=tired=피곤하다;때=when=때;따뜻한=warm=따뜻해요;차를=tea=차;마셔요=drink=마셔요' },
        { ko: '한국에 갈 때 연락하세요.', en: 'Contact me when you go to Korea.', w: '한국에=to Korea=한국;갈=go=가요;때=when=때;연락하세요=please contact=연락하다' }
      ],
      quiz: {
        prompt: 'Which sentence means "When I listen to music, I feel happy"?',
        promptEn: 'Pick the -(으)ㄹ 때 time clause.',
        choices: ['음악을 들을 때 기분이 좋아요.', '음악을 듣기 전에 기분이 좋아요.', '음악을 들은 후에 기분이 좋아요.'],
        answer: 0,
        why: '-(으)ㄹ 때 means "when (doing something)".'
      }
    },
    // 13
    {
      id: 'before_gi_jeone',
      ko: '-기 전에',
      en: 'Before doing',
      level: 'A2',
      explain: 'Attach -기 전에 directly to any verb stem to mean "before doing...".',
      examples: [
        { ko: '자기 전에 손을 씻어요.', en: 'I wash my hands before sleeping.', w: '자기=sleeping=자다;전에=before=전;손을=hands=손;씻어요=wash=씻다' },
        { ko: '출발하기 전에 표를 확인해요.', en: 'Check the ticket before departing.', w: '출발하기=departing=출발하다;전에=before=전;표를=ticket=표;확인해요=check=확인하다' }
      ],
      quiz: {
        prompt: 'Which sentence means "Wash your hands before eating"?',
        promptEn: 'Pick the -기 전에 pattern.',
        choices: ['밥을 먹기 전에 손을 씻으세요.', '밥을 먹은 후에 손을 씻으세요.', '밥을 먹으면서 손을 씻으세요.'],
        answer: 0,
        why: '-기 전에 means "before" doing the action.'
      }
    },
    // 14
    {
      id: 'after_eun_hue',
      ko: '-(으)ㄴ 후에',
      en: 'After doing',
      level: 'A2',
      explain: 'Attach -(으)ㄴ 후에 to a verb stem to express "after doing...".',
      examples: [
        { ko: '수업이 끝난 후에 카페에 가요.', en: 'After class ends, I go to a cafe.', w: '수업이=class=수업;끝난=ended=끝나다;후에=after=후;카페에=to cafe=카페;가요=go=가요' },
        { ko: '식사한 후에 산책할까요?', en: 'Shall we take a walk after eating?', w: '식사한=ate meal=식사하다;후에=after=후;산책할까요=shall we walk=산책하다' }
      ],
      quiz: {
        prompt: 'Which sentence means "I drink coffee after waking up"?',
        promptEn: 'Pick the -(으)ㄴ 후에 pattern.',
        choices: ['일어난 후에 커피를 마셔요.', '일어나기 전에 커피를 마셔요.', '일어나면서 커피를 마셔요.'],
        answer: 0,
        why: '-(으)ㄴ 후에 means "after" an action.'
      }
    },
    // 15
    {
      id: 'while_myeonseo',
      ko: '-(으)면서',
      en: 'While doing two things',
      level: 'A2',
      explain: 'Shows two actions happening simultaneously by the same subject.',
      examples: [
        { ko: '음악을 들으면서 공부해요.', en: 'I study while listening to music.', w: '음악을=music=음악;들으면서=while listening=듣다;공부해요=study=공부해요' },
        { ko: '걸으면서 이야기해요.', en: 'Let us talk while walking.', w: '걸으면서=while walking=걷다;이야기해요=talk=이야기하다' }
      ],
      quiz: {
        prompt: 'Which sentence means "I eat breakfast while reading the news"?',
        promptEn: 'Pick the simultaneous action pattern.',
        choices: ['뉴스를 보면서 아침을 먹어요.', '뉴스를 보기 전에 아침을 먹어요.', '뉴스를 본 후에 아침을 먹어요.'],
        answer: 0,
        why: '-(으)면서 connects two simultaneous actions by the same person.'
      }
    },
    // 16
    {
      id: 'progressive_go_itda',
      ko: '-고 있다',
      en: 'Be doing (progressive)',
      level: 'A2',
      explain: 'Expresses an ongoing action in progress ("is/am -ing").',
      examples: [
        { ko: '지금 한국어를 배우고 있어요.', en: 'I am learning Korean right now.', w: '지금=now=지금;한국어를=Korean=한국어;배우고=learning=배우다;있어요=am=있어요' },
        { ko: '친구가 밖에서 기다리고 있어요.', en: 'My friend is waiting outside.', w: '친구가=friend=친구;밖에서=outside=밖;기다리고=waiting=기다리다;있어요=is=있어요' }
      ],
      quiz: {
        prompt: 'Which sentence means "It is snowing right now"?',
        promptEn: 'Pick the ongoing action.',
        choices: ['지금 눈이 오고 있어요.', '지금 눈이 올 거예요.', '지금 눈이 왔었어요.'],
        answer: 0,
        why: '-고 있어요 expresses an action currently in progress.'
      }
    },
    // 17
    {
      id: 'promise_eul_geyo',
      ko: '-(으)ㄹ게요',
      en: 'I will (promise/intention)',
      level: 'A2',
      explain: 'Used in first person to state a promise or immediate decision to the listener.',
      examples: [
        { ko: '제가 내일 다시 전화할게요.', en: 'I will call again tomorrow.', w: '제가=I=저;내일=tomorrow=내일;다시=again=다시;전화할게요=I will call=전화하다' },
        { ko: '잠시만요, 금방 갈게요.', en: 'Just a moment, I will be right there.', w: '잠시만요=just a moment=잠시;금방=right away=금방;갈게요=I will go=가요' }
      ],
      quiz: {
        prompt: 'Which sentence means "I will help you right away"?',
        promptEn: 'Pick the speaker\'s promise.',
        choices: ['제가 바로 도와드릴게요.', '제가 바로 도와드렸어요.', '제가 바로 도와드려도 돼요.'],
        answer: 0,
        why: '-(으)ㄹ게요 expresses the speaker\'s willing promise.'
      }
    },
    // 18
    {
      id: 'shall_we_eul_kkayo',
      ko: '-(으)ㄹ까요?',
      en: 'Shall we? / Do you think?',
      level: 'A2',
      explain: 'Used to suggest doing something together ("Shall we...?") or ask the listener\'s opinion.',
      examples: [
        { ko: '우리 같이 점심 먹을까요?', en: 'Shall we eat lunch together?', w: '우리=we=우리;같이=together=같이;점심=lunch=점심;먹을까요=shall we eat=먹어요' },
        { ko: '창문을 조금 열까요?', en: 'Shall I open the window a little?', w: '창문을=window=창문;조금=a little=조금;열까요=shall I open=열다' }
      ],
      quiz: {
        prompt: 'Which sentence asks "Shall we take a photo together?"',
        promptEn: 'Pick the polite suggestion.',
        choices: ['같이 사진 찍을까요?', '같이 사진 찍었어요?', '같이 사진 찍어야 해요?'],
        answer: 0,
        why: '-(으)ㄹ까요? invites or asks the listener\'s opinion.'
      }
    },
    // 19
    {
      id: 'want_to_eul_laeyo',
      ko: '-(으)ㄹ래요',
      en: 'Want to / Will you?',
      level: 'A2',
      explain: 'Expresses casual-polite intention ("I want to...") or asks a friend\'s preference ("Do you want to...?").',
      examples: [
        { ko: '저는 따뜻한 녹차 마실래요.', en: 'I want to drink warm green tea.', w: '저는=I=저;따뜻한=warm=따뜻해요;녹차=green tea=녹차;마실래요=want to drink=마셔요' },
        { ko: '주말에 영화 보러 갈래요?', en: 'Do you want to go see a movie on the weekend?', w: '주말에=on weekend=주말;영화=movie=영화;보러=to watch=봐요;갈래요=want to go=가요' }
      ],
      quiz: {
        prompt: 'Which sentence means "I want to sit by the window"?',
        promptEn: 'Pick the -(으)ㄹ래요 preference.',
        choices: ['창가 자리에 앉을래요.', '창가 자리에 앉으세요.', '창가 자리에 앉았어요.'],
        answer: 0,
        why: '-(으)ㄹ래요 expresses personal preference or intention.'
      }
    },
    // 20
    {
      id: 'in_order_to_reo',
      ko: '-(으)러 가다/오다',
      en: 'Go/Come in order to',
      level: 'A2',
      explain: 'States the purpose of going or coming somewhere.',
      examples: [
        { ko: '책을 빌리러 도서관에 가요.', en: 'I go to the library to borrow books.', w: '책을=books=책;빌리러=to borrow=빌리다;도서관에=to library=도서관;가요=go=가요' },
        { ko: '친구를 만나러 카페에 왔어요.', en: 'I came to the cafe to meet a friend.', w: '친구를=friend=친구;만나러=to meet=만나다;카페에=to cafe=카페;왔어요=came=와요' }
      ],
      quiz: {
        prompt: 'Which sentence means "I am going to the market to buy fruit"?',
        promptEn: 'Pick the purpose-of-movement pattern.',
        choices: ['과일을 사러 시장에 가요.', '과일을 사면서 시장에 가요.', '과일을 샀지만 시장에 가요.'],
        answer: 0,
        why: '-(으)러 가다 expresses the purpose of going somewhere.'
      }
    },
    // 21
    {
      id: 'try_to_gi_ro_hada',
      ko: '-기로 하다',
      en: 'Decide to do',
      level: 'A2',
      explain: 'Expresses a decision or plan made by the speaker or group.',
      examples: [
        { ko: '내일부터 매일 운동하기로 했어요.', en: 'I decided to exercise every day starting tomorrow.', w: '내일부터=from tomorrow=내일;매일=every day=매일;운동하기로=to exercise=운동하다;했어요=decided=해요' },
        { ko: '주말에 바다에 가기로 했어요.', en: 'We decided to go to the sea on the weekend.', w: '주말에=on weekend=주말;바다에=to sea=바다;가기로=to go=가요;했어요=decided=해요' }
      ],
      quiz: {
        prompt: 'Which sentence means "We decided to meet at six"?',
        promptEn: 'Pick the decision pattern.',
        choices: ['여섯 시에 만나기로 했어요.', '여섯 시에 만나야 해요.', '여섯 시에 만날 수 있어요.'],
        answer: 0,
        why: '-기로 했어요 expresses a decision or arrangement.'
      }
    },
    // 22
    {
      id: 'noun_modifier_past',
      ko: '-(으)ㄴ (관형형)',
      en: 'Past / Adjective noun modifier',
      level: 'A2',
      explain: 'Modifies a noun: past action for verbs (먹은 음식), current state for adjectives (예쁜 꽃).',
      examples: [
        { ko: '어제 본 영화가 정말 감동적이었어요.', en: 'The movie I watched yesterday was really touching.', w: '어제=yesterday=어제;본=watched=봐요;영화가=movie=영화;정말=really=정말;감동적이었어요=was touching=감동적이다' },
        { ko: '제가 만든 케이크를 드셔 보세요.', en: 'Please try the cake I made.', w: '제가=I=저;만든=made=만들다;케이크를=cake=케이크;드셔=eat=먹어요;보세요=try=보다' }
      ],
      quiz: {
        prompt: 'Which phrase means "the book I read yesterday"?',
        promptEn: 'Pick the past noun modifier.',
        choices: ['어제 읽은 책이 재미있어요.', '어제 읽을 책이 재미있어요.', '어제 읽는 책이 재미있어요.'],
        answer: 0,
        why: '-(으)ㄴ modifies a noun with a completed past action.'
      }
    },
    // 23
    {
      id: 'noun_modifier_present',
      ko: '-는 (관형형)',
      en: 'Present action noun modifier',
      level: 'A2',
      explain: 'Modifies a noun with an ongoing or habitual action ("the person who is doing...").',
      examples: [
        { ko: '지금 노래하는 사람이 제 친구예요.', en: 'The person singing right now is my friend.', w: '지금=now=지금;노래하는=singing=노래하다;사람이=person=사람;제=my=저;친구예요=is friend=친구' },
        { ko: '제가 자주 가는 카페가 저기예요.', en: 'The cafe I often go to is over there.', w: '제가=I=저;자주=often=자주;가는=going=가요;카페가=cafe=카페;저기예요=is over there=저기' }
      ],
      quiz: {
        prompt: 'Which sentence means "This is the music I listen to often"?',
        promptEn: 'Pick the present noun modifier.',
        choices: ['제가 자주 듣는 음악이에요.', '제가 자주 들은 음악이에요.', '제가 자주 들을 음악이에요.'],
        answer: 0,
        why: '-는 modifies a noun with a habitual or current action.'
      }
    },
    // 24
    {
      id: 'noun_modifier_future',
      ko: '-(으)ㄹ (관형형)',
      en: 'Future / Planned noun modifier',
      level: 'A2',
      explain: 'Modifies a noun with a future or planned action ("the place to visit...").',
      examples: [
        { ko: '내일 입을 옷을 미리 골랐어요.', en: 'I chose the clothes to wear tomorrow in advance.', w: '내일=tomorrow=내일;입을=to wear=입다;옷을=clothes=옷;미리=in advance=미리;골랐어요=chose=고르다' },
        { ko: '주말에 읽을 책을 샀어요.', en: 'I bought a book to read on the weekend.', w: '주말에=on weekend=주말;읽을=to read=읽어요;책을=book=책;샀어요=bought=사요' }
      ],
      quiz: {
        prompt: 'Which sentence means "I have a lot of work to do today"?',
        promptEn: 'Pick the future noun modifier.',
        choices: ['오늘 할 일이 많아요.', '오늘 한 일이 많아요.', '오늘 하는 일이 많아요.'],
        answer: 0,
        why: '-(으)ㄹ modifies a noun with something to be done.'
      }
    },
    // 25
    {
      id: 'looks_like_gatda',
      ko: '-(으)ㄴ/는 것 같다',
      en: 'It seems / I think',
      level: 'A2',
      explain: 'Softens an opinion or guess ("It seems like...", "I think...").',
      examples: [
        { ko: '곧 비가 올 것 같아요.', en: 'It looks like it will rain soon.', w: '곧=soon=곧;비가=rain=비;올=come=와요;것=thing=것;같아요=seems=같다' },
        { ko: '이 음식이 아주 맛있는 것 같아요.', en: 'I think this food is very delicious.', w: '이=this=이;음식이=food=음식;아주=very=아주;맛있는=delicious=맛있어요;것=thing=것;같아요=seems=같다' }
      ],
      quiz: {
        prompt: 'Which sentence means "I think my friend is coming now"?',
        promptEn: 'Pick the polite guess pattern.',
        choices: ['친구가 지금 오는 것 같아요.', '친구가 지금 와야 하는 것 같아요.', '친구가 지금 오기 때문이에요.'],
        answer: 0,
        why: '-는 것 같아요 expresses a polite guess or impression.'
      }
    },
    // 26
    {
      id: 'experience_jeok',
      ko: '-(으)ㄴ 적이 있다/없다',
      en: 'Have / Have never experienced',
      level: 'B1',
      explain: 'Talks about life experiences ("have ever done" / "have never done").',
      examples: [
        { ko: '한복을 입어 본 적이 있어요.', en: 'I have tried wearing hanbok before.', w: '한복을=hanbok=한복;입어=wear=입다;본=tried=보다;적이=occasion=적;있어요=have=있어요' },
        { ko: '눈을 본 적이 한 번도 없어요.', en: 'I have never seen snow even once.', w: '눈을=snow=눈;본=seen=봐요;적이=occasion=적;한=one=하나;번도=time even=번;없어요=have not=없어요' }
      ],
      quiz: {
        prompt: 'Which sentence means "I have been to Busan before"?',
        promptEn: 'Pick the experience pattern.',
        choices: ['부산에 가 본 적이 있어요.', '부산에 가야 할 적이 있어요.', '부산에 가는 적이 있어요.'],
        answer: 0,
        why: '-(으)ㄴ 적이 있어요 expresses past life experience.'
      }
    },
    // 27
    {
      id: 'become_ae_jida',
      ko: '-아/어지다',
      en: 'Become (change of state)',
      level: 'B1',
      explain: 'Attach to adjectives to show a gradual change of state ("become warmer", "get better").',
      examples: [
        { ko: '날씨가 점점 따뜻해져요.', en: 'The weather is gradually becoming warm.', w: '날씨가=weather=날씨;점점=gradually=점점;따뜻해져요=becomes warm=따뜻해지다' },
        { ko: '연습하니까 한국어가 쉬워졌어요.', en: 'Because I practiced, Korean became easier.', w: '연습하니까=since practicing=연습하다;한국어가=Korean=한국어;쉬워졌어요=became easy=쉬워지다' }
      ],
      quiz: {
        prompt: 'Which sentence means "The sky became bright"?',
        promptEn: 'Pick the change-of-state pattern.',
        choices: ['하늘이 밝아졌어요.', '하늘이 밝았어요.', '하늘이 밝을 거예요.'],
        answer: 0,
        why: '-아/어지다 expresses becoming or changing state.'
      }
    },
    // 28
    {
      id: 'do_for_someone',
      ko: '-아/어 주다 (드리다)',
      en: 'Do something for someone',
      level: 'A2',
      explain: 'Shows an action is done for someone else\'s benefit. Use 드리다 when doing for elders/guests.',
      examples: [
        { ko: '길을 친절하게 알려 주었어요.', en: 'They kindly showed me the way.', w: '길을=way=길;친절하게=kindly=친절하다;알려=inform=알리다;주었어요=gave (did for me)=주다' },
        { ko: '제가 가방을 들어 드릴게요.', en: 'I will carry the bag for you.', w: '제가=I=저;가방을=bag=가방;들어=lift=들다;드릴게요=I will do for you=드리다' }
      ],
      quiz: {
        prompt: 'Which sentence politely offers "I will take a photo for you"?',
        promptEn: 'Pick the polite benefactive form.',
        choices: ['제가 사진을 찍어 드릴게요.', '제가 사진을 찍어 주세요.', '제가 사진을 찍어 봤어요.'],
        answer: 0,
        why: '-아/어 드릴게요 offers to do something for the listener.'
      }
    },
    // 29
    {
      id: 'end_up_ge_doeda',
      ko: '-게 되다',
      en: 'Come to / End up doing',
      level: 'B1',
      explain: 'Describes a situation that came about naturally or due to circumstances.',
      examples: [
        { ko: '이번에 한국에서 일하게 되었어요.', en: 'I came to work in Korea this time.', w: '이번에=this time=이번;한국에서=in Korea=한국;일하게=work=일하다;되었어요=came to=되다' },
        { ko: '자주 듣다 보니 가사를 외우게 됐어요.', en: 'Listening often, I ended up memorizing the lyrics.', w: '자주=often=자주;듣다=listen=듣다;보니=after=보다;가사를=lyrics=가사;외우게=memorize=외우다;됐어요=came to=되다' }
      ],
      quiz: {
        prompt: 'Which sentence means "I ended up liking Korean tea"?',
        promptEn: 'Pick the -게 되다 pattern.',
        choices: ['한국 차를 좋아하게 되었어요.', '한국 차를 좋아하고 싶어요.', '한국 차를 좋아해야 해요.'],
        answer: 0,
        why: '-게 되다 expresses a change or outcome ("came to / ended up").'
      }
    },
    // 30
    {
      id: 'intend_ryeogo',
      ko: '-(으)려고 하다',
      en: 'Intend to / Plan to',
      level: 'A2',
      explain: 'Expresses the speaker\'s intention or plan ("I am planning to...").',
      examples: [
        { ko: '내일 아침 일찍 출발하려고 해요.', en: 'I plan to depart early tomorrow morning.', w: '내일=tomorrow=내일;아침=morning=아침;일찍=early=일찍;출발하려고=intend to depart=출발하다;해요=do=해요' },
        { ko: '한국 친구에게 편지를 쓰려고 해요.', en: 'I am planning to write a letter to my Korean friend.', w: '한국=Korea=한국;친구에게=to friend=친구;편지를=letter=편지;쓰려고=intend to write=쓰다;해요=do=해요' }
      ],
      quiz: {
        prompt: 'Which sentence means "I intend to learn Korean cooking"?',
        promptEn: 'Pick the intention pattern.',
        choices: ['한국 요리를 배우려고 해요.', '한국 요리를 배운 적이 있어요.', '한국 요리를 배울 수 없어요.'],
        answer: 0,
        why: '-(으)려고 해요 expresses a plan or intention.'
      }
    },
    // 31
    {
      id: 'in_order_to_wihae',
      ko: '-기 위해서',
      en: 'In order to / For the sake of',
      level: 'B1',
      explain: 'Expresses a clear goal or purpose ("in order to...").',
      examples: [
        { ko: '건강을 지키기 위해서 매일 걸어요.', en: 'I walk every day in order to stay healthy.', w: '건강을=health=건강;지키기=protect=지키다;위해서=in order to=위하다;매일=every day=매일;걸어요=walk=걷다' },
        { ko: '시험에 합격하기 위해서 열심히 공부해요.', en: 'I study hard in order to pass the exam.', w: '시험에=exam=시험;합격하기=pass=합격하다;위해서=in order to=위하다;열심히=hard=열심히;공부해요=study=공부해요' }
      ],
      quiz: {
        prompt: 'Which sentence means "I save money in order to travel"?',
        promptEn: 'Pick the -기 위해서 purpose pattern.',
        choices: ['여행을 가기 위해서 돈을 모아요.', '여행을 가기 전에 돈을 모아요.', '여행을 갔기 때문에 돈을 모아요.'],
        answer: 0,
        why: '-기 위해서 states the goal ("in order to").'
      }
    },
    // 32
    {
      id: 'even_though_ado',
      ko: '-아/어도',
      en: 'Even if / Even though',
      level: 'B1',
      explain: 'Shows that the second clause happens regardless of the first ("even if...").',
      examples: [
        { ko: '비가 와도 축제는 열려요.', en: 'Even if it rains, the festival will be held.', w: '비가=rain=비;와도=even if comes=와요;축제는=festival=축제;열려요=opens=열리다' },
        { ko: '조금 늦어도 괜찮으니까 천천히 오세요.', en: 'Even if you are a little late it is fine, so come slowly.', w: '조금=a little=조금;늦어도=even if late=늦다;괜찮으니까=since okay=괜찮아요;천천히=slowly=천천히;오세요=please come=와요' }
      ],
      quiz: {
        prompt: 'Which sentence means "Even though it is spicy, it is delicious"?',
        promptEn: 'Pick the -아/어도 concession.',
        choices: ['조금 매워도 정말 맛있어요.', '조금 매워서 정말 맛있어요.', '조금 매우면 정말 맛있어요.'],
        answer: 0,
        why: '-아/어도 expresses "even though / even if".'
      }
    },
    // 33
    {
      id: 'or_geona',
      ko: '-거나',
      en: 'Or (between actions)',
      level: 'A2',
      explain: 'Connects two verbs or adjectives as alternatives ("do A or B").',
      examples: [
        { ko: '주말에는 책을 읽거나 영화를 봐요.', en: 'On weekends, I read books or watch movies.', w: '주말에는=on weekend=주말;책을=books=책;읽거나=read or=읽어요;영화를=movies=영화;봐요=watch=봐요' },
        { ko: '심심할 때 산책하거나 음악을 들어요.', en: 'When bored, I take a walk or listen to music.', w: '심심할=bored=심심하다;때=when=때;산책하거나=walk or=산책하다;음악을=music=음악;들어요=listen=듣다' }
      ],
      quiz: {
        prompt: 'Which sentence means "I drink coffee or green tea in the morning"?',
        promptEn: 'Pick the -거나 alternative.',
        choices: ['아침에 커피를 마시거나 녹차를 마셔요.', '아침에 커피를 마시면서 녹차를 마셔요.', '아침에 커피를 마시기 전에 녹차를 마셔요.'],
        answer: 0,
        why: '-거나 lists two alternative actions ("or").'
      }
    },
    // 34
    {
      id: 'while_interrupt_daga',
      ko: '-다가',
      en: 'While doing, then switches',
      level: 'B1',
      explain: 'Shows an action in progress being interrupted or switching to another action.',
      examples: [
        { ko: '길을 걷다가 우연히 친구를 만났어요.', en: 'While walking down the street, I met a friend by chance.', w: '길을=street=길;걷다가=while walking=걷다;우연히=by chance=우연히;친구를=friend=친구;만났어요=met=만나다' },
        { ko: '공부하다가 잠깐 쉬었어요.', en: 'While studying, I rested for a moment.', w: '공부하다가=while studying=공부하다;잠깐=briefly=잠깐;쉬었어요=rested=쉬다' }
      ],
      quiz: {
        prompt: 'Which sentence means "While cooking, I got a phone call"?',
        promptEn: 'Pick the -다가 interruption pattern.',
        choices: ['요리하다가 전화를 받았어요.', '요리하기 전에 전화를 받았어요.', '요리하기 위해서 전화를 받았어요.'],
        answer: 0,
        why: '-다가 marks an action interrupted by a new event.'
      }
    },
    // 35
    {
      id: 'only_man_bakke',
      ko: '-밖에 + 없다',
      en: 'Nothing but / Only',
      level: 'B1',
      explain: 'Follow a noun with -밖에 and end with a negative verb (없어요, 안 해요) to emphasize "only".',
      examples: [
        { ko: '지갑에 천 원밖에 없어요.', en: 'I only have one thousand won in my wallet.', w: '지갑에=in wallet=지갑;천=thousand=천;원밖에=only won=원;없어요=not have=없어요' },
        { ko: '시간이 십 분밖에 안 남았어요.', en: 'Only ten minutes are left.', w: '시간이=time=시간;십=ten=십;분밖에=only minutes=분;안=not=안;남았어요=remained=남다' }
      ],
      quiz: {
        prompt: 'Which sentence correctly uses -밖에 to mean "Only two people came"?',
        promptEn: 'Remember: -밖에 requires a negative verb.',
        choices: ['두 명밖에 안 왔어요.', '두 명밖에 많이 왔어요.', '두 명밖에 꼭 왔어요.'],
        answer: 0,
        why: '-밖에 must always pair with a negative verb like 안 왔어요 or 없어요.'
      }
    },
    // 36
    {
      id: 'as_soon_as_ja_maja',
      ko: '-자마자',
      en: 'As soon as',
      level: 'B1',
      explain: 'Indicates that the second action happens immediately after the first.',
      examples: [
        { ko: '집에 도착하자마자 손을 씻었어요.', en: 'As soon as I arrived home, I washed my hands.', w: '집에=at home=집;도착하자마자=as soon as arrived=도착하다;손을=hands=손;씻었어요=washed=씻다' },
        { ko: '알람이 울리자마자 일어났어요.', en: 'As soon as the alarm rang, I got up.', w: '알람이=alarm=알람;울리자마자=as soon as rang=울리다;일어났어요=got up=일어나다' }
      ],
      quiz: {
        prompt: 'Which sentence means "As soon as the rain stopped, a rainbow appeared"?',
        promptEn: 'Pick the -자마자 pattern.',
        choices: ['비가 그치자마자 무지개가 떴어요.', '비가 그치기 전에 무지개가 떴어요.', '비가 그쳐도 무지개가 떴어요.'],
        answer: 0,
        why: '-자마자 expresses "as soon as".'
      }
    },
    // 37
    {
      id: 'exclaim_neyo',
      ko: '-네요',
      en: 'Oh, I see! (newly noticed)',
      level: 'A2',
      explain: 'Expresses mild surprise or realization about something newly noticed.',
      examples: [
        { ko: '오늘 바다가 정말 잔잔하네요.', en: 'Oh, the sea is really calm today!', w: '오늘=today=오늘;바다가=sea=바다;정말=really=정말;잔잔하네요=is calm indeed=잔잔하다' },
        { ko: '한국어를 정말 잘하시네요.', en: 'Wow, you speak Korean really well!', w: '한국어를=Korean=한국어;정말=really=정말;잘하시네요=do well indeed=잘하다' }
      ],
      quiz: {
        prompt: 'Which sentence expresses noticing "Oh, it is snowing outside!"',
        promptEn: 'Pick the -네요 realization ending.',
        choices: ['밖에 눈이 오네요!', '밖에 눈이 오세요!', '밖에 눈이 오십시오!'],
        answer: 0,
        why: '-네요 expresses immediate realization or admiration.'
      }
    },
    // 38
    {
      id: 'confirm_jiyo',
      ko: '-지요 / -죠',
      en: 'Isn\'t it? / Right?',
      level: 'A2',
      explain: 'Seeks agreement or confirms shared information with the listener.',
      examples: [
        { ko: '이 김치찌개가 정말 맛있죠?', en: 'This kimchi stew is really delicious, right?', w: '이=this=이;김치찌개가=kimchi stew=김치;정말=really=정말;맛있죠=is delicious right=맛있어요' },
        { ko: '내일이 축제 날이지요?', en: 'Tomorrow is the festival day, isn\'t it?', w: '내일이=tomorrow=내일;축제=festival=축제;날이지요=is day right=날' }
      ],
      quiz: {
        prompt: 'Which sentence asks "Today is warm, isn\'t it?"',
        promptEn: 'Pick the confirmation ending.',
        choices: ['오늘 날씨가 따뜻하죠?', '오늘 날씨가 따뜻할까요?', '오늘 날씨가 따뜻하세요?'],
        answer: 0,
        why: '-죠? seeks friendly confirmation ("isn\'t it?").'
      }
    },
    // 39
    {
      id: 'indirect_quote_dago',
      ko: '-다고 하다',
      en: 'Indirect quotation (heard that)',
      level: 'B1',
      explain: 'Reports what someone said or what you heard ("They said that...").',
      examples: [
        { ko: '내일은 날씨가 맑다고 해요.', en: 'They say the weather will be clear tomorrow.', w: '내일은=tomorrow=내일;날씨가=weather=날씨;맑다고=that clear=맑다;해요=say=해요' },
        { ko: '친구가 곧 도착한다고 했어요.', en: 'My friend said they will arrive soon.', w: '친구가=friend=친구;곧=soon=곧;도착한다고=that arriving=도착하다;했어요=said=해요' }
      ],
      quiz: {
        prompt: 'Which sentence reports "They say this restaurant is famous"?',
        promptEn: 'Pick the indirect quotation.',
        choices: ['이 식당이 유명하다고 해요.', '이 식당이 유명하기 때문에요.', '이 식당이 유명해도 돼요.'],
        answer: 0,
        why: '-다고 해요 reports what others say.'
      }
    },
    // 40
    {
      id: 'suppose_na_boda',
      ko: '-(으)ㄴ/나 보다',
      en: 'Must be / Looks like (guessing)',
      level: 'B1',
      explain: 'Draws a natural conclusion based on observed evidence ("I guess...", "It looks like...").',
      examples: [
        { ko: '손님이 많은 걸 보니 맛집인가 봐요.', en: 'Seeing many customers, it must be a great restaurant.', w: '손님이=customers=손님;많은=many=많아요;걸=thing=것;보니=seeing=보다;맛집인가=great eatery=맛집;봐요=seems=보다' },
        { ko: '우산을 쓴 걸 보니 비가 오나 봐요.', en: 'Seeing umbrellas, it must be raining.', w: '우산을=umbrella=우산;쓴=using=쓰다;걸=thing=것;보니=seeing=보다;비가=rain=비;오나=coming=와요;봐요=seems=보다' }
      ],
      quiz: {
        prompt: 'Which sentence means "Everyone is smiling, so they must be happy"?',
        promptEn: 'Pick the evidence-based guess.',
        choices: ['모두 웃는 걸 보니 기쁜가 봐요.', '모두 웃는 걸 보니 기쁘지 마세요.', '모두 웃는 걸 보니 기쁘기 전에요.'],
        answer: 0,
        why: '-(으)ㄴ/나 봐요 infers a state from visible clues.'
      }
    }
  ];

  var REALWORLD_SIM_DATA = [
    // 3 Cafe Kiosks
    {
      id: 'kiosk_cafe_1',
      category: 'kiosk',
      title: 'Cafe Touch Kiosk: Dine-in vs Takeout',
      titleKo: '카페 키오스크: 매장 / 포장',
      context: 'You are ordering an iced latte at a self-service cafe kiosk in Seoul.',
      lines: [
        { ko: '드실 곳을 선택해 주세요.', en: 'Please select where you will have it.', w: '드실=to have (polite)=먹어요;곳을=place=곳;선택해=select=선택하다;주세요=please=주세요' },
        { ko: '매장 이용 시 일회용 컵 사용이 제한됩니다.', en: 'When using the store, disposable cup use is restricted.', w: '매장=store=매장;이용=use=이용;시=at time of=시;일회용=disposable=일회용;컵=cup=컵;사용이=usage=사용;제한됩니다=is restricted=제한되다' }
      ],
      task: {
        q: '매장 안에서 마시려면 어떤 버튼을 눌러야 해요?',
        en: 'Which option should you tap to drink inside the cafe?',
        choices: [
          ['매장 이용 버튼을 눌러요.', 'Tap the Dine-in (Store Use) button.'],
          ['포장 주문 버튼을 눌러요.', 'Tap the Takeout button.'],
          ['주문 취소 버튼을 눌러요.', 'Tap the Cancel Order button.']
        ],
        a: 0,
        why: '매장 이용 means dining inside the store (mug/reusable cup).'
      }
    },
    {
      id: 'kiosk_cafe_2',
      category: 'kiosk',
      title: 'Cafe Kiosk: Drink Options',
      titleKo: '카페 키오스크: 옵션 선택',
      context: 'Customizing ice level and sweetness on a kiosk screen.',
      lines: [
        { ko: '얼음 양과 당도를 선택하세요.', en: 'Select ice amount and sweetness level.', w: '얼음=ice=얼음;양과=amount and=양;당도를=sweetness=당도;선택하세요=please select=선택하다' },
        { ko: '얼음 적게, 덜 달게 옵션이 있습니다.', en: 'Options for less ice and less sweet are available.', w: '얼음=ice=얼음;적게=less=적다;덜=less=덜;달게=sweet=달다;옵션이=options=옵션;있습니다=exist=있다' }
      ],
      task: {
        q: '얼음을 조금만 넣고 싶으면 무엇을 골라요?',
        en: 'What do you choose if you want only a little ice?',
        choices: [
          ['얼음 적게 옵션을 골라요.', 'Choose the Less Ice option.'],
          ['얼음 많이 옵션을 골라요.', 'Choose the Extra Ice option.'],
          ['뜨겁게 옵션을 골라요.', 'Choose the Hot option.']
        ],
        a: 0,
        why: '적게 means "a small amount / less".'
      }
    },
    {
      id: 'kiosk_cafe_3',
      category: 'kiosk',
      title: 'Cafe Kiosk: Payment & Receipt',
      titleKo: '카페 키오스크: 결제 및 번호표',
      context: 'Completing payment at the kiosk.',
      lines: [
        { ko: '카드를 아래 투입구에 끝까지 넣어 주세요.', en: 'Please insert your card all the way into the slot below.', w: '카드를=card=카드;아래=below=아래;투입구에=into slot=투입구;끝까지=to the end=끝;넣어=insert=넣다;주세요=please=주세요' },
        { ko: '결제가 완료되면 대기 번호표를 받아 가세요.', en: 'When payment is complete, please take your waiting number slip.', w: '결제가=payment=결제;완료되면=when completed=완료되다;대기=waiting=대기;번호표를=number slip=번호표;받아=receive=받다;가세요=go=가요' }
      ],
      task: {
        q: '결제가 끝난 다음에 무엇을 챙겨야 해요?',
        en: 'What should you take after payment finishes?',
        choices: [
          ['대기 번호표를 받아 가야 해요.', 'You should take the waiting number slip.'],
          ['카운터에서 컵을 직접 씻어야 해요.', 'You should wash the cup yourself at the counter.'],
          ['기계 화면을 바로 꺼야 해요.', 'You should turn off the machine screen right away.']
        ],
        a: 0,
        why: '대기 번호표 is your order pickup number slip.'
      }
    },

    // 3 Restaurant Menus
    {
      id: 'menu_rest_1',
      category: 'menu',
      title: 'Korean BBQ Set Menu',
      titleKo: '고기집 세트 메뉴판',
      context: 'Reading a minimum-order note on a Korean restaurant menu.',
      lines: [
        { ko: '삼겹살은 이인분부터 주문 가능합니다.', en: 'Pork belly can be ordered starting from two servings.', w: '삼겹살은=pork belly=삼겹살;이인분부터=from two servings=인분;주문=order=주문;가능합니다=is possible=가능하다' },
        { ko: '공기밥과 된장찌개는 별도입니다.', en: 'Steamed rice and soybean paste stew are separate.', w: '공기밥과=steamed rice and=공기밥;된장찌개는=doenjang stew=된장찌개;별도입니다=is separate=별도' }
      ],
      task: {
        q: '이 메뉴판의 안내로 맞는 것은 무엇이에요?',
        en: 'Which statement matches this menu note?',
        choices: [
          ['삼겹살은 최소 이인분 이상 시켜야 해요.', 'You must order at least two servings of pork belly.'],
          ['공기밥과 된장찌개는 항상 무료예요.', 'Steamed rice and doenjang stew are always free.'],
          ['삼겹살은 일인분만 주문할 수 있어요.', 'You can order just one serving of pork belly.']
        ],
        a: 0,
        why: '이인분부터 주문 가능합니다 means minimum 2 servings, and 별도 means extra/separate.'
      }
    },
    {
      id: 'menu_rest_2',
      category: 'menu',
      title: 'Noodle Shop Spice Level',
      titleKo: '국수집 맵기 단계 안내',
      context: 'Choosing a spice level at a tteokbokki / noodle shop.',
      lines: [
        { ko: '순한맛, 보통맛, 매운맛 중에 고르세요.', en: 'Choose among mild, medium, or spicy.', w: '순한맛=mild flavor=순한맛;보통맛=medium flavor=보통맛;매운맛=spicy flavor=매운맛;중에=among=중;고르세요=please choose=고르다' },
        { ko: '매운 음식이 처음이면 순한맛을 추천합니다.', en: 'If spicy food is new to you, we recommend mild.', w: '매운=spicy=매워요;음식이=food=음식;처음이면=if first time=처음;순한맛을=mild flavor=순한맛;추천합니다=recommend=추천하다' }
      ],
      task: {
        q: '매운 음식을 잘 못 먹는 사람은 무엇을 시키면 좋아요?',
        en: 'What should someone who cannot eat spicy food order?',
        choices: [
          ['순한맛으로 주문하면 좋아요.', 'It is good to order the mild flavor.'],
          ['가장 매운맛으로 주문하면 좋아요.', 'It is good to order the spiciest flavor.'],
          ['소스 없이 면만 달라고 해요.', 'Ask for only noodles without any sauce.']
        ],
        a: 0,
        why: '순한맛 means mild / non-spicy flavor.'
      }
    },
    {
      id: 'menu_rest_3',
      category: 'menu',
      title: 'Lunch Special Hours',
      titleKo: '점심 특선 시간 안내',
      context: 'Checking weekday lunch special rules.',
      lines: [
        { ko: '평일 오전 열한 시부터 오후 두 시까지 할인됩니다.', en: 'Discount applies weekdays from 11 a.m. to 2 p.m.', w: '평일=weekday=평일;오전=a.m.=오전;열한=eleven=열하나;시부터=from o\'clock=시;오후=p.m.=오후;두=two=둘;시까지=until o\'clock=시;할인됩니다=is discounted=할인되다' },
        { ko: '주말과 공휴일은 제외됩니다.', en: 'Weekends and public holidays are excluded.', w: '주말과=weekends and=주말;공휴일은=public holidays=공휴일;제외됩니다=are excluded=제외되다' }
      ],
      task: {
        q: '언제 점심 특선 할인을 받을 수 있어요?',
        en: 'When can you receive the lunch special discount?',
        choices: [
          ['월요일 낮 열두 시 반에 받을 수 있어요.', 'You can receive it on Monday at 12:30 p.m.'],
          ['토요일 낮 열두 시 반에 받을 수 있어요.', 'You can receive it on Saturday at 12:30 p.m.'],
          ['수요일 저녁 일곱 시에 받을 수 있어요.', 'You can receive it on Wednesday at 7:00 p.m.']
        ],
        a: 0,
        why: '평일 (weekdays) 11:00-14:00 applies; weekends (토요일) and evenings are excluded.'
      }
    },

    // 3 Subway / Street Signs
    {
      id: 'sign_subway_1',
      category: 'sign',
      title: 'Subway Transfer Sign',
      titleKo: '지하철 환승 안내판',
      context: 'Reading a transfer sign inside a Seoul Metro station.',
      lines: [
        { ko: '이호선으로 갈아타실 분은 왼쪽 계단으로 내려가세요.', en: 'Those transferring to Line 2, please go down the left stairs.', w: '이호선으로=to Line 2=호선;갈아타실=to transfer=갈아타다;분은=person=분;왼쪽=left=왼쪽;계단으로=by stairs=계단;내려가세요=please go down=내려가다' },
        { ko: '출구는 앞쪽 에스컬레이터를 이용하세요.', en: 'For exits, please use the escalator ahead.', w: '출구는=exit=출구;앞쪽=front=앞쪽;에스컬레이터를=escalator=에스컬레이터;이용하세요=please use=이용하다' }
      ],
      task: {
        q: '이호선으로 갈아타려면 어디로 가야 해요?',
        en: 'Where should you go to transfer to Line 2?',
        choices: [
          ['왼쪽 계단으로 내려가야 해요.', 'You should go down the left stairs.'],
          ['앞쪽 에스컬레이터로 올라가야 해요.', 'You should go up the front escalator.'],
          ['오른쪽 개찰구 밖으로 나가야 해요.', 'You should go out the right ticket gate.']
        ],
        a: 0,
        why: '갈아타다 means "to transfer", and the sign points to 왼쪽 계단 (left stairs).'
      }
    },
    {
      id: 'sign_subway_2',
      category: 'sign',
      title: 'Priority Seating Notice',
      titleKo: '지하철 교통약자석 안내',
      context: 'Reading the priority seat sign on a subway car.',
      lines: [
        { ko: '이 자리는 노약자와 임산부를 위한 자리입니다.', en: 'This seat is for the elderly, disabled, and pregnant women.', w: '이=this=이;자리는=seat=자리;노약자와=elderly and=노약자;임산부를=pregnant women=임산부;위한=for=위하다;자리입니다=is seat=자리' },
        { ko: '필요한 분께 자리를 양보해 주세요.', en: 'Please yield the seat to those in need.', w: '필요한=in need=필요하다;분께=to person=분;자리를=seat=자리;양보해=yield=양보하다;주세요=please=주세요' }
      ],
      task: {
        q: '이 안내판의 뜻으로 알맞은 것은 무엇이에요?',
        en: 'What is the meaning of this sign?',
        choices: [
          ['도움이 필요한 분을 위해 비워 두거나 양보해요.', 'Keep it open or yield it for people who need it.'],
          ['짐을 올려놓기 위해 만든 자리예요.', 'It is a seat made for putting luggage on.'],
          ['요금을 더 내야 앉을 수 있는 자리예요.', 'It is a seat where you must pay extra to sit.']
        ],
        a: 0,
        why: '양보하다 means to yield/give up a seat politely.'
      }
    },
    {
      id: 'sign_street_3',
      category: 'sign',
      title: 'Museum Entry Sign',
      titleKo: '박물관 입장 안내 표지판',
      context: 'Reading rules at a Korean museum entrance.',
      lines: [
        { ko: '전시실 안에서는 음식물 반입이 금지됩니다.', en: 'Bringing food and drinks inside the exhibition hall is prohibited.', w: '전시실=exhibition hall=전시실;안에서는=inside=안;음식물=food items=음식물;반입이=bringing in=반입;금지됩니다=is prohibited=금지되다' },
        { ko: '플래시 없이 사진 촬영은 가능합니다.', en: 'Photography without flash is permitted.', w: '플래시=flash=플래시;없이=without=없다;사진=photo=사진;촬영은=filming, taking=촬영;가능합니다=is possible=가능하다' }
      ],
      task: {
        q: '전시실 안에서 할 수 있는 행동은 무엇이에요?',
        en: 'Which action is allowed inside the exhibition hall?',
        choices: [
          ['플래시를 끄고 조용히 사진을 찍어요.', 'Turn off the flash and quietly take photos.'],
          ['커피와 빵을 들고 구경해요.', 'Walk around holding coffee and bread.'],
          ['밝은 플래시를 켜고 사진을 찍어요.', 'Turn on a bright flash and take photos.']
        ],
        a: 0,
        why: '플래시 없이 (without flash) photography is allowed, while food is prohibited.'
      }
    },

    // 3 KakaoTalk-style Chat Messages
    {
      id: 'chat_kakao_1',
      category: 'chat',
      title: 'Friend Chat: Running Late',
      titleKo: '메신저 대화: 약속 시간 변경',
      context: 'Your friend Mina texts you on a messaging app before meeting at Hongdae.',
      lines: [
        { ko: '미안해! 버스가 막혀서 십 분쯤 늦을 것 같아.', en: 'Sorry! The bus is stuck in traffic, so I think I will be about 10 minutes late.', w: '미안해=sorry=미안해요;버스가=bus=버스;막혀서=because jammed=막히다;십=ten=십;분쯤=about minutes=분;늦을=late=늦다;것=thing=것;같아=seems=같다' },
        { ko: '먼저 서점 구경하고 있을래?', en: 'Do you want to browse the bookstore first?', w: '먼저=first=먼저;서점=bookstore=서점;구경하고=browse=구경하다;있을래=want to be=있어요' }
      ],
      task: {
        q: '미나에게 어떻게 답장하는 게 가장 자연스러워요?',
        en: 'Which reply to Mina is most natural?',
        choices: [
          ['괜찮아! 천천히 와, 난 서점에 있을게.', 'It is okay! Come calmly, I will be at the bookstore.'],
          ['그럼 난 지금 바로 집으로 돌아갈게.', 'Then I will go straight back home right now.'],
          ['어제 서점에 이미 다녀왔어야 했어.', 'You should have already gone to the bookstore yesterday.']
        ],
        a: 0,
        why: 'Polite-casual reassurance ("It is okay, take your time, I will wait at the bookstore") fits.'
      }
    },
    {
      id: 'chat_kakao_2',
      category: 'chat',
      title: 'Cafe Owner Chat: Lost Scarf',
      titleKo: '메신저 대화: 분실물 찾기',
      context: 'Messaging a cafe after leaving your scarf behind.',
      lines: [
        { ko: '안녕하세요! 어제 오후에 창가 자리에 파란 목도리를 두고 갔어요.', en: 'Hello! Yesterday afternoon I left a blue scarf at the window seat.', w: '안녕하세요=hello=안녕하세요;어제=yesterday=어제;오후에=in afternoon=오후;창가=window side=창가;자리에=at seat=자리;파란=blue=파랗다;목도리를=scarf=목도리;두고=left=두다;갔어요=went=가요' },
        { ko: '네, 카운터에서 잘 보관하고 있어요. 편하실 때 찾으러 오세요.', en: 'Yes, we are keeping it safely at the counter. Come pick it up when convenient.', w: '네=yes=네;카운터에서=at counter=카운터;잘=well=잘;보관하고=keeping=보관하다;있어요=are=있어요;편하실=convenient=편하다;때=when=때;찾으러=to pick up=찾다;오세요=please come=와요' }
      ],
      task: {
        q: '카페 사장님의 답장으로 알 수 있는 사실은 무엇이에요?',
        en: 'What do you learn from the cafe owner\'s reply?',
        choices: [
          ['파란 목도리를 카운터에 보관하고 있어요.', 'They are keeping the blue scarf at the counter.'],
          ['목도리를 찾지 못해서 경찰서에 갔어요.', 'They could not find the scarf so they went to the police.'],
          ['오늘은 카페 문을 닫아서 못 가요.', 'The cafe is closed today so you cannot go.']
        ],
        a: 0,
        why: '카운터에서 잘 보관하고 있어요 means it is safely kept at the counter.'
      }
    },
    {
      id: 'chat_kakao_3',
      category: 'chat',
      title: 'Group Chat: Weekend Hiking',
      titleKo: '메신저 대화: 주말 등산 약속',
      context: 'Checking the meeting spot and supplies in a group chat.',
      lines: [
        { ko: '토요일 아침 아홉 시에 이 번 출구 앞에서 만나요.', en: 'Let us meet in front of Exit 2 at 9 a.m. on Saturday.', w: '토요일=Saturday=토요일;아침=morning=아침;아홉=nine=아홉;시에=at o\'clock=시;이=two=이;번=number=번;출구=exit=출구;앞에서=in front=앞;만나요=meet=만나다' },
        { ko: '물하고 편한 운동화 꼭 챙겨 오세요!', en: 'Be sure to bring water and comfortable sneakers!', w: '물하고=water and=물;편한=comfortable=편해요;운동화=sneakers=운동화;꼭=surely=꼭;챙겨=pack=챙기다;오세요=please come=와요' }
      ],
      task: {
        q: '이 단톡방 메시지에서 준비해야 할 것은 무엇이에요?',
        en: 'What do you need to prepare according to this group chat?',
        choices: [
          ['마실 물과 편한 운동화를 챙겨 가야 해요.', 'You should pack drinking water and comfortable sneakers.'],
          ['두꺼운 정장과 구두를 신고 가야 해요.', 'You should wear a formal suit and dress shoes.'],
          ['일요일 저녁 아홉 시에 출구로 가야 해요.', 'You should go to the exit at 9 p.m. on Sunday.']
        ],
        a: 0,
        why: '물하고 편한 운동화 꼭 챙겨 오세요 means bring water and comfortable sneakers.'
      }
    }
  ];

  root.PATTERNS_A2B1 = PATTERNS_A2B1;
  root.REALWORLD_SIM_DATA = REALWORLD_SIM_DATA;
})(typeof window !== 'undefined' ? window : globalThis);
