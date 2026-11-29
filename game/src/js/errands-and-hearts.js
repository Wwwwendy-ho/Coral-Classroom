/* ============================================================================
   errands-and-hearts.js — Cross-Island Korean Errands & Resident Heart Stories
   Exposes window.ReefFriends inside the app IIFE (and in Node).
   ============================================================================ */
(function(){
  'use strict';

  var root = typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this);

  var RESIDENTS = [
    {
      id: 'cafe-seahorse', name: 'Seahorse Barista', koName: '해마 바리스타',
      role: 'Harbor Café', island: 'town', islandName: 'Harbor Town', emoji: '🐎',
      greetingKo: '오늘도 따뜻한 커피 한 잔 어때요?',
      greetingGloss: '오늘도=today too=오늘;따뜻한=warm=따뜻하다;커피=coffee=커피;한=one=한;잔=cup=잔;어때요?=how about=어때요',
      keepsakeId: 'teacup_statue', keepsakeName: 'Café Teacup', keepsakeKo: '찻잔 조각상',
      hatRewardId: 'bistro_beret'
    },
    {
      id: 'restaurant-otter', name: 'Chef Otter', koName: '수달 요리사',
      role: 'Bistro Kitchen', island: 'town', islandName: 'Harbor Town', emoji: '🦦',
      greetingKo: '갓 만든 김밥이 정말 맛있어요!',
      greetingGloss: '갓=freshly=갓;만든=made=만들다;김밥이=gimbap=김밥;정말=really=정말;맛있어요!=is delicious=맛있다',
      keepsakeId: 'coral_lantern', keepsakeName: 'Reef Lantern', keepsakeKo: '산호 등불',
      hatRewardId: 'bistro_beret'
    },
    {
      id: 'shop-octopus', name: 'Octo Merchant', koName: '문어 사장님',
      role: 'Reef Market', island: 'town', islandName: 'Harbor Town', emoji: '🐙',
      greetingKo: '예쁜 조개 선물을 골라 보세요!',
      greetingGloss: '예쁜=pretty=예쁘다;조개=shell=조개;선물을=gift=선물;골라=choose=고르다;보세요!=try=보다',
      keepsakeId: 'origami_boat', keepsakeName: 'Paper Sailboat', keepsakeKo: '종이배',
      hatRewardId: 'pearl_crown'
    },
    {
      id: 'taxi-squid', name: 'Taxi Squid', koName: '택시 오징어',
      role: 'Harbor Taxi', island: 'town', islandName: 'Harbor Town', emoji: '🦑',
      greetingKo: '어디까지 가실지 말씀해 주세요!',
      greetingGloss: '어디까지=how far=어디;가실지=going=가다;말씀해=tell=말씀하다;주세요!=please=주다',
      keepsakeId: 'mini_lighthouse', keepsakeName: 'Mini Lighthouse', keepsakeKo: '미니 등대',
      hatRewardId: 'captain_cap'
    },
    {
      id: 'subway-ray', name: 'Conductor Ray', koName: '가오리 역장님',
      role: 'Subway Gate', island: 'town', islandName: 'Harbor Town', emoji: '🐡',
      greetingKo: '다음 열차가 곧 도착할 거예요.',
      greetingGloss: '다음=next=다음;열차가=train=열차;곧=soon=곧;도착할=arrive=도착하다;거예요.=will=것',
      keepsakeId: 'mini_lighthouse', keepsakeName: 'Mini Lighthouse', keepsakeKo: '미니 등대',
      hatRewardId: 'captain_cap'
    },
    {
      id: 'hotel-whale', name: 'Host Whale', koName: '고래 지배인',
      role: 'Coral Inn', island: 'town', islandName: 'Harbor Town', emoji: '🐳',
      greetingKo: '편안한 방을 준비해 드렸어요.',
      greetingGloss: '편안한=comfortable=편안하다;방을=room=방;준비해=prepared=준비하다;드렸어요.=for you=드리다',
      keepsakeId: 'pearl_fountain', keepsakeName: 'Pearl Fountain', keepsakeKo: '진주 분수',
      hatRewardId: 'pearl_crown'
    },
    {
      id: 'pharmacy-shrimp', name: 'Pharmacist Shrimp', koName: '새우 약사님',
      role: 'Herbal Shop', island: 'town', islandName: 'Harbor Town', emoji: '🦐',
      greetingKo: '감기에는 따뜻한 차가 최고예요.',
      greetingGloss: '감기에는=for a cold=감기;따뜻한=warm=따뜻하다;차가=tea=차;최고예요.=is best=최고',
      keepsakeId: 'teacup_statue', keepsakeName: 'Café Teacup', keepsakeKo: '찻잔 조각상',
      hatRewardId: 'flower_lei'
    },
    {
      id: 'friend-seal', name: 'Mina the Seal', koName: '물범 미나',
      role: 'Town Friend', island: 'town', islandName: 'Harbor Town', emoji: '🦭',
      greetingKo: '우리 같이 바닷가를 걸어 볼까요?',
      greetingGloss: '우리=we=우리;같이=together=같이;바닷가를=beach=바닷가;걸어=walk=걷다;볼까요?=shall we=보다',
      keepsakeId: 'flower_lei', keepsakeName: 'Flower Crown', keepsakeKo: '꽃 화관',
      hatRewardId: 'flower_lei'
    },
    {
      id: 'bok', name: 'Merchant Bok', koName: '상인 복',
      role: 'Coral Cove Shop', island: 'cove', islandName: 'Coral Cove', emoji: '🐡',
      greetingKo: '오늘 좋은 물건이 많이 들어왔어요!',
      greetingGloss: '오늘=today=오늘;좋은=good=좋다;물건이=goods=물건;많이=many=많이;들어왔어요!=arrived=들어오다',
      keepsakeId: 'coral_lantern', keepsakeName: 'Reef Lantern', keepsakeKo: '산호 등불',
      hatRewardId: 'star_beret'
    },
    {
      id: 'jisu', name: 'Jisu', koName: '지수',
      role: 'Bottle Beach', island: 'beach', islandName: 'Bottle Beach', emoji: '🐚',
      greetingKo: '파도가 새 편지를 데려왔어요!',
      greetingGloss: '파도가=wave=파도;새=new=새;편지를=letter=편지;데려왔어요!=brought=데려오다',
      keepsakeId: 'origami_boat', keepsakeName: 'Paper Sailboat', keepsakeKo: '종이배',
      hatRewardId: 'straw_hat'
    },
    {
      id: 'mira', name: 'Storyteller Mira', koName: '이야기꾼 미라',
      role: 'Story Lagoon', island: 'lagoon', islandName: 'Story Lagoon', emoji: '🧜‍♀️',
      greetingKo: '오늘은 어떤 이야기를 들려줄까요?',
      greetingGloss: '오늘은=today=오늘;어떤=what kind=어떤;이야기를=story=이야기;들려줄까요?=shall I tell=들려주다',
      keepsakeId: 'crystal_chime', keepsakeName: 'Crystal Chime', keepsakeKo: '수정 풍경',
      hatRewardId: 'pearl_crown'
    },
    {
      id: 'captain-bay', name: 'Captain Bay', koName: '선장 베이',
      role: 'Captain\'s Deck', island: 'captain', islandName: 'Captain\'s Deck', emoji: '🧭',
      greetingKo: '별을 보며 다음 항해를 준비해요!',
      greetingGloss: '별을=stars=별;보며=watching=보다;다음=next=다음;항해를=voyage=항해;준비해요!=prepare=준비하다',
      keepsakeId: 'mini_lighthouse', keepsakeName: 'Mini Lighthouse', keepsakeKo: '미니 등대',
      hatRewardId: 'captain_cap'
    }
  ];

  var ERRANDS = [
    {
      id: 'errand_cafe_latte',
      title: 'Iced Latte for Captain Bay',
      koTitle: '선장님께 아이스 라떼 전하기',
      parcelId: 'parcel_iced_latte',
      parcelKo: '아이스 라떼',
      emoji: '🧋',
      fromId: 'cafe-seahorse',
      toId: 'captain-bay',
      toIsland: 'captain',
      requestKo: '선장 베이께 이 아이스 라떼를 전해 주세요.',
      requestGloss: '선장=Captain=선장;베이께=to Bay=베이;이=this=이;아이스=iced=아이스;라떼를=latte=라떼;전해=deliver=전하다;주세요.=please=주다',
      deliveryPromptKo: '선장님, 카페에서 보내신 라떼를 가져왔어요!',
      deliveryPromptGloss: '선장님,=Captain=선장님;카페에서=from the cafe=카페;보내신=sent=보내다;라떼를=latte=라떼;가져왔어요!=brought=가져오다',
      choices: [
        { ko: '선장님, 아이스 라떼를 가져왔어요!', ok: true, gloss: '선장님,=Captain=선장님;아이스=iced=아이스;라떼를=latte=라떼;가져왔어요!=brought=가져오다' },
        { ko: '선장님, 아이스 라떼를 마셨어요!', oops: 'You brought it, not drank it (가져왔어요 vs 마셨어요).', gloss: '선장님,=Captain=선장님;아이스=iced=아이스;라떼를=latte=라떼;마셨어요!=drank=마시다' },
        { ko: '선장님, 아이스 라떼가 비싸요!', oops: 'You are delivering it, not talking about price (가져왔어요).', gloss: '선장님,=Captain=선장님;아이스=iced=아이스;라떼가=latte=라떼;비싸요!=is expensive=비싸다' }
      ],
      chunks: ['선장님,', '아이스', '라떼를', '가져왔어요!'],
      rewardShells: 12,
      rewardXP: 30
    },
    {
      id: 'errand_shop_shells',
      title: 'Shell Ribbon for Mira',
      koTitle: '미라에게 조개 리본 전하기',
      parcelId: 'parcel_shell_ribbon',
      parcelKo: '조개 리본',
      emoji: '🎀',
      fromId: 'shop-octopus',
      toId: 'mira',
      toIsland: 'lagoon',
      requestKo: '이야기꾼 미라에게 예쁜 조개 리본을 전해 주세요.',
      requestGloss: '이야기꾼=storyteller=이야기꾼;미라에게=to Mira=미라;예쁜=pretty=예쁘다;조개=shell=조개;리본을=ribbon=리본;전해=deliver=전하다;주세요.=please=주다',
      deliveryPromptKo: '미라 언니, 상점에서 보낸 선물이 도착했어요!',
      deliveryPromptGloss: '미라=Mira=미라;언니,=sister=언니;상점에서=from shop=상점;보낸=sent=보내다;선물이=gift=선물;도착했어요!=arrived=도착하다',
      choices: [
        { ko: '상점에서 예쁜 조개 리본을 보냈어요.', ok: true, gloss: '상점에서=from the shop=상점;예쁜=pretty=예쁘다;조개=shell=조개;리본을=ribbon=리본;보냈어요.=sent=보내다' },
        { ko: '상점에서 예쁜 조개 리본을 잃었어요.', oops: 'The shop sent it, not lost it (보냈어요 vs 잃었어요).', gloss: '상점에서=from the shop=상점;예쁜=pretty=예쁘다;조개=shell=조개;리본을=ribbon=리본;잃었어요.=lost=잃다' },
        { ko: '상점에게 예쁜 조개 리본이 있어요.', oops: 'Use 상점에서 (from the shop) and 보냈어요 (sent).', gloss: '상점에게=to the shop=상점;예쁜=pretty=예쁘다;조개=shell=조개;리본이=ribbon=리본;있어요.=has=있다' }
      ],
      chunks: ['상점에서', '예쁜', '조개 리본을', '보냈어요.'],
      rewardShells: 12,
      rewardXP: 30
    },
    {
      id: 'errand_otter_lunch',
      title: 'Kimchi Gimbap for Conductor Ray',
      koTitle: '역장님께 김치 김밥 전하기',
      parcelId: 'parcel_kimchi_gimbap',
      parcelKo: '김치 김밥',
      emoji: '🍙',
      fromId: 'restaurant-otter',
      toId: 'subway-ray',
      toIsland: 'town',
      requestKo: '역장님께 따뜻한 김치 김밥 한 줄을 드려요.',
      requestGloss: '역장님께=to conductor=역장님;따뜻한=warm=따뜻하다;김치=kimchi=김치;김밥=gimbap=김밥;한=one=한;줄을=roll=줄;드려요.=give=드리다',
      deliveryPromptKo: '역장님, 점심으로 김밥 한 줄 드세요!',
      deliveryPromptGloss: '역장님,=Conductor=역장님;점심으로=for lunch=점심;김밥=gimbap=김밥;한=one=한;줄=roll=줄;드세요!=please eat=드시다',
      choices: [
        { ko: '역장님, 김치 김밥 한 줄 가져왔어요.', ok: true, gloss: '역장님,=Conductor=역장님;김치=kimchi=김치;김밥=gimbap=김밥;한=one=한;줄=roll=줄;가져왔어요.=brought=가져오다' },
        { ko: '역장님, 김치 김밥 한 개 가져왔어요.', oops: 'Gimbap rolls use the counter 줄 (한 줄), not 개.', gloss: '역장님,=Conductor=역장님;김치=kimchi=김밥;김밥=gimbap=김밥;한=one=한;개=piece=개;가져왔어요.=brought=가져오다' },
        { ko: '역장님, 김치 김밥 한 병 가져왔어요.', oops: '병 is for bottles! Use 줄 for gimbap rolls (한 줄).', gloss: '역장님,=Conductor=역장님;김치=kimchi=김치;김밥=gimbap=김밥;한=one=한;병=bottle=병;가져왔어요.=brought=가져오다' }
      ],
      chunks: ['역장님,', '김치 김밥', '한 줄', '가져왔어요.'],
      rewardShells: 11,
      rewardXP: 25
    },
    {
      id: 'errand_jisu_letter',
      title: 'Seaside Postcard for Mina',
      koTitle: '미나에게 바다 엽서 전하기',
      parcelId: 'parcel_sea_postcard',
      parcelKo: '바다 엽서',
      emoji: '💌',
      fromId: 'jisu',
      toId: 'friend-seal',
      toIsland: 'town',
      requestKo: '물범 미나에게 이 바다 엽서를 꼭 전해 줘요.',
      requestGloss: '물범=seal=물범;미나에게=to Mina=미나;이=this=이;바다=sea=바다;엽서를=postcard=엽서;꼭=surely=꼭;전해=deliver=전하다;줘요.=please=주다',
      deliveryPromptKo: '미나야, 지수가 보낸 바다 엽서예요!',
      deliveryPromptGloss: '미나야,=Mina=미나;지수가=Jisu=지수;보낸=sent=보내다;바다=sea=바다;엽서예요!=is a postcard=엽서',
      choices: [
        { ko: '지수가 보낸 바다 엽서를 받아 주세요.', ok: true, gloss: '지수가=Jisu=지수;보낸=sent=보내다;바다=sea=바다;엽서를=postcard=엽서;받아=receive=받다;주세요.=please=주다' },
        { ko: '지수가 보낸 바다 엽서를 버려 주세요.', oops: '받아 주세요 means accept/receive; 버려 주세요 means throw away!', gloss: '지수가=Jisu=지수;보낸=sent=보내다;바다=sea=바다;엽서를=postcard=엽서;버려=throw away=버리다;주세요.=please=주다' },
        { ko: '지수에게 바다 엽서를 써 주세요.', oops: 'Jisu already sent it — ask Mina to receive it (받아 주세요).', gloss: '지수에게=to Jisu=지수;바다=sea=바다;엽서를=postcard=엽서;써=write=쓰다;주세요.=please=주다' }
      ],
      chunks: ['지수가 보낸', '바다 엽서를', '받아', '주세요.'],
      rewardShells: 12,
      rewardXP: 30
    },
    {
      id: 'errand_pharmacy_tea',
      title: 'Ginger Tea for Host Whale',
      koTitle: '고래 지배인께 생강차 전하기',
      parcelId: 'parcel_ginger_tea',
      parcelKo: '생강차',
      emoji: '🍵',
      fromId: 'pharmacy-shrimp',
      toId: 'hotel-whale',
      toIsland: 'town',
      requestKo: '호텔 지배인께 따뜻한 생강차 한 병을 전해 주세요.',
      requestGloss: '호텔=hotel=호텔;지배인께=to host=지배인;따뜻한=warm=따뜻하다;생강차=ginger tea=생강차;한=one=한;병을=bottle=병;전해=deliver=전하다;주세요.=please=주다',
      deliveryPromptKo: '지배인님, 약국에서 생강차를 보내셨어요!',
      deliveryPromptGloss: '지배인님,=Host=지배인님;약국에서=from pharmacy=약국;생강차를=ginger tea=생강차;보내셨어요!=sent=보내다',
      choices: [
        { ko: '약국에서 따뜻한 생강차를 보내셨어요.', ok: true, gloss: '약국에서=from pharmacy=약국;따뜻한=warm=따뜻하다;생강차를=ginger tea=생강차;보내셨어요.=sent=보내다' },
        { ko: '약국에서 차가운 생강차를 찾으셨어요.', oops: 'It is warm tea (따뜻한) and was sent (보내셨어요), not cold/found.', gloss: '약국에서=from pharmacy=약국;차가운=cold=차갑다;생강차를=ginger tea=생강차;찾으셨어요.=found=찾다' },
        { ko: '약국에서 따뜻한 생강차를 파셨어요.', oops: 'It is a gift delivery (보내셨어요), not sold (파셨어요).', gloss: '약국에서=from pharmacy=약국;따뜻한=warm=따뜻하다;생강차를=ginger tea=생강차;파셨어요.=sold=팔다' }
      ],
      chunks: ['약국에서', '따뜻한', '생강차를', '보내셨어요.'],
      rewardShells: 11,
      rewardXP: 25
    },
    {
      id: 'errand_bok_dice',
      title: 'Lucky Coral Die for Taxi Squid',
      koTitle: '택시 오징어께 주사위 전하기',
      parcelId: 'parcel_coral_die',
      parcelKo: '행운 주사위',
      emoji: '🎲',
      fromId: 'bok',
      toId: 'taxi-squid',
      toIsland: 'town',
      requestKo: '택시 오징어에게 행운의 산호 주사위를 전해 줘요.',
      requestGloss: '택시=taxi=택시;오징어에게=to Squid=오징어;행운의=lucky=행운;산호=coral=산호;주사위를=die=주사위;전해=deliver=전하다;줘요.=please=주다',
      deliveryPromptKo: '기사님, 복 아저씨가 행운 주사위를 보냈어요!',
      deliveryPromptGloss: '기사님,=Driver=기사님;복=Bok=복;아저씨가=uncle=아저씨;행운=lucky=행운;주사위를=die=주사위;보냈어요!=sent=보내다',
      choices: [
        { ko: '복 아저씨가 행운 주사위를 선물했어요.', ok: true, gloss: '복=Bok=복;아저씨가=uncle=아저씨;행운=lucky=행운;주사위를=die=주사위;선물했어요.=gifted=선물하다' },
        { ko: '복 아저씨가 행운 주사위를 숨겼어요.', oops: '선물했어요 means gifted; 숨겼어요 means hid!', gloss: '복=Bok=복;아저씨가=uncle=아저씨;행운=lucky=행운;주사위를=die=주사위;숨겼어요.=hid=숨기다' },
        { ko: '복 아저씨께 행운 주사위가 없어요.', oops: 'Bok sent the die as a gift (선물했어요).', gloss: '복=Bok=복;아저씨께=to Bok=아저씨;행운=lucky=행운;주사위가=die=주사위;없어요.=does not have=없다' }
      ],
      chunks: ['복 아저씨가', '행운', '주사위를', '선물했어요.'],
      rewardShells: 12,
      rewardXP: 25
    },
    {
      id: 'errand_mira_book',
      title: 'Folklore Book for Jisu',
      koTitle: '지수에게 동화책 전하기',
      parcelId: 'parcel_folklore_book',
      parcelKo: '전래 동화책',
      emoji: '📖',
      fromId: 'mira',
      toId: 'jisu',
      toIsland: 'beach',
      requestKo: '해변의 지수에게 새 동화책 한 권을 전해 주세요.',
      requestGloss: '해변의=beach=해변;지수에게=to Jisu=지수;새=new=새;동화책=storybook=동화책;한=one=한;권을=volume=권;전해=deliver=전하다;주세요.=please=주다',
      deliveryPromptKo: '지수야, 미라가 새 동화책 한 권을 보냈어!',
      deliveryPromptGloss: '지수야,=Jisu=지수;미라가=Mira=미라;새=new=새;동화책=storybook=동화책;한=one=한;권을=volume=권;보냈어!=sent=보내다',
      choices: [
        { ko: '미라가 보낸 동화책 한 권이에요.', ok: true, gloss: '미라가=Mira=미라;보낸=sent=보내다;동화책=storybook=동화책;한=one=한;권이에요.=volume is=권' },
        { ko: '미라가 보낸 동화책 한 잔이에요.', oops: 'Books use 권 (한 권), whereas 잔 is for cups!', gloss: '미라가=Mira=미라;보낸=sent=보내다;동화책=storybook=동화책;한=one=한;잔이에요.=cup is=잔' },
        { ko: '미라가 보낸 동화책 한 마리예요.', oops: '마리 is for animals! Use 권 for books (한 권).', gloss: '미라가=Mira=미라;보낸=sent=보내다;동화책=storybook=동화책;한=one=한;마리예요.=animal is=마리' }
      ],
      chunks: ['미라가 보낸', '동화책', '한', '권이에요.'],
      rewardShells: 13,
      rewardXP: 30
    },
    {
      id: 'errand_bay_compass',
      title: 'Sea Compass for Café Seahorse',
      koTitle: '카페 해마께 나침반 전하기',
      parcelId: 'parcel_sea_compass',
      parcelKo: '바다 나침반',
      emoji: '🧭',
      fromId: 'captain-bay',
      toId: 'cafe-seahorse',
      toIsland: 'town',
      requestKo: '해마 바리스타에게 이 바다 나침반을 돌려주세요.',
      requestGloss: '해마=Seahorse=해마;바리스타에게=to Barista=바리스타;이=this=이;바다=sea=바다;나침반을=compass=나침반;돌려주세요.=please return=돌려주다',
      deliveryPromptKo: '바리스타님, 선장님께 받은 나침반을 돌려드려요.',
      deliveryPromptGloss: '바리스타님,=Barista=바리스타;선장님께=from Captain=선장님;받은=received=받다;나침반을=compass=나침반;돌려드려요.=return=돌려드리다',
      choices: [
        { ko: '선장님이 나침반을 돌려드리라고 하셨어요.', ok: true, gloss: '선장님이=Captain=선장님;나침반을=compass=나침반;돌려드리라고=to return=돌려드리다;하셨어요.=said=하다' },
        { ko: '선장님이 나침반을 빌려달라고 하셨어요.', oops: 'You are returning it (돌려드리라고), not borrowing it (빌려달라고).', gloss: '선장님이=Captain=선장님;나침반을=compass=나침반;빌려달라고=to lend=빌려주다;하셨어요.=said=하다' },
        { ko: '선장님이 나침반을 고쳐달라고 하셨어요.', oops: '고쳐달라고 means fix it; 돌려드리라고 means return it.', gloss: '선장님이=Captain=선장님;나침반을=compass=나침반;고쳐달라고=to fix=고치다;하셨어요.=said=하다' }
      ],
      chunks: ['선장님이', '나침반을', '돌려드리라고', '하셨어요.'],
      rewardShells: 14,
      rewardXP: 35
    },
    {
      id: 'errand_whale_key',
      title: 'Guest Bell for Merchant Bok',
      koTitle: '복 아저씨께 안내 종 전하기',
      parcelId: 'parcel_guest_bell',
      parcelKo: '안내 종',
      emoji: '🔔',
      fromId: 'hotel-whale',
      toId: 'bok',
      toIsland: 'cove',
      requestKo: '산호 마을의 복에게 새 안내 종을 전해 주세요.',
      requestGloss: '산호=coral=산호;마을의=village=마을;복에게=to Bok=복;새=new=새;안내=desk=안내;종을=bell=종;전해=deliver=전하다;주세요.=please=주다',
      deliveryPromptKo: '복 아저씨, 호텔에서 새 종을 보내셨어요!',
      deliveryPromptGloss: '복=Bok=복;아저씨,=uncle=아저씨;호텔에서=from hotel=호텔;새=new=새;종을=bell=종;보내셨어요!=sent=보내다',
      choices: [
        { ko: '호텔에서 새 안내 종을 보내셨어요.', ok: true, gloss: '호텔에서=from hotel=호텔;새=new=새;안내=desk=안내;종을=bell=종;보내셨어요.=sent=보내다' },
        { ko: '호텔으로 새 안내 종을 보내셨어요.', oops: 'With consonants like 호텔, use 호텔에서 (from hotel), never 호텔으로.', gloss: '호텔으로=to hotel=호텔;새=new=새;안내=desk=안내;종을=bell=종;보내셨어요.=sent=보내다' },
        { ko: '호텔에서 새 안내 종을 닫으셨어요.', oops: 'You cannot close (닫으셨어요) a bell — 보내셨어요 means sent.', gloss: '호텔에서=from hotel=호텔;새=new=새;안내=desk=안내;종을=bell=종;닫으셨어요.=closed=닫다' }
      ],
      chunks: ['호텔에서', '새 안내 종을', '보내셨어요.'],
      rewardShells: 12,
      rewardXP: 25
    },
    {
      id: 'errand_seal_snack',
      title: 'Honey Rice Cake for Chef Otter',
      koTitle: '요리사님께 꿀떡 전하기',
      parcelId: 'parcel_honey_cake',
      parcelKo: '꿀떡',
      emoji: '🍡',
      fromId: 'friend-seal',
      toId: 'restaurant-otter',
      toIsland: 'town',
      requestKo: '수달 요리사님께 달콤한 꿀떡을 전해 주세요.',
      requestGloss: '수달=Otter=수달;요리사님께=to Chef=요리사님;달콤한=sweet=달콤하다;꿀떡을=honey rice cake=꿀떡;전해=deliver=전하다;주세요.=please=주다',
      deliveryPromptKo: '요리사님, 미나가 만든 꿀떡을 드셔 보세요!',
      deliveryPromptGloss: '요리사님,=Chef=요리사님;미나가=Mina=미나;만든=made=만들다;꿀떡을=honey cake=꿀떡;드셔=eat=드시다;보세요!=try=보다',
      choices: [
        { ko: '미나가 만든 꿀떡을 맛보세요!', ok: true, gloss: '미나가=Mina=미나;만든=made=만들다;꿀떡을=honey cake=꿀떡;맛보세요!=please taste=맛보다' },
        { ko: '미나가 만든 꿀떡을 입어 보세요!', oops: '입어 보세요 is for trying on clothes; 맛보세요 means taste it!', gloss: '미나가=Mina=미나;만든=made=만들다;꿀떡을=honey cake=꿀떡;입어=wear=입다;보세요!=try=보다' },
        { ko: '미나가 만든 꿀떡을 신어 보세요!', oops: '신어 보세요 is for shoes! Use 맛보세요 for food.', gloss: '미나가=Mina=미나;만든=made=만들다;꿀떡을=honey cake=꿀떡;신어=put on shoes=신다;보세요!=try=보다' }
      ],
      chunks: ['미나가 만든', '꿀떡을', '맛보세요!'],
      rewardShells: 12,
      rewardXP: 30
    }
  ];

  var HEART_STORIES = [
    {
      residentId: 'cafe-seahorse',
      title: 'Secret Sea-Salt Latte Recipe',
      koTitle: '바다 소금 라떼의 비밀',
      turns: [
        {
          speakerKo: '오늘은 특별한 바다 소금 라떼를 만들고 싶어요.',
          speakerGloss: '오늘은=today=오늘;특별한=special=특별하다;바다=sea=바다;소금=salt=소금;라떼를=latte=라떼;만들고=make=만들다;싶어요.=want=싶다',
          choices: [
            { ko: '저도 따뜻한 라떼를 좋아해요!', ok: true, gloss: '저도=I also=저;따뜻한=warm=따뜻하다;라떼를=latte=라떼;좋아해요!=like=좋아하다' },
            { ko: '저도 따뜻한 라떼를 싫어해요!', oops: 'Match the warm mood — 좋아해요 (like) vs 싫어해요 (dislike).', gloss: '저도=I also=저;따뜻한=warm=따뜻하다;라떼를=latte=라떼;싫어해요!=dislike=싫어하다' },
            { ko: '저도 따뜻한 라떼가 없어요!', oops: 'You are sharing a preference: 라떼를 좋아해요.', gloss: '저도=I also=저;따뜻한=warm=따뜻하다;라떼가=latte=라떼;없어요!=do not have=없다' }
          ],
          chunks: ['저도', '따뜻한', '라떼를', '좋아해요!']
        },
        {
          speakerKo: '우유에 바다 소금을 조금만 넣으면 더 고소해요.',
          speakerGloss: '우유에=in milk=우유;바다=sea=바다;소금을=salt=소금;조금만=just a little=조금;넣으면=if put=넣다;더=more=더;고소해요.=nutty/rich=고소하다',
          choices: [
            { ko: '와, 정말 좋은 생각이에요!', ok: true, gloss: '와,=wow=와;정말=really=정말;좋은=good=좋다;생각이에요!=is an idea=생각' },
            { ko: '와, 정말 작은 가방이에요!', oops: '생각이에요 means "is an idea", whereas 가방이에요 is "is a bag".', gloss: '와,=wow=와;정말=really=정말;작은=small=작다;가방이에요!=is a bag=가방' },
            { ko: '와, 정말 비싼 구두예요!', oops: 'Complement the recipe idea with 좋은 생각이에요!', gloss: '와,=wow=와;정말=really=정말;비싼=expensive=비싸다;구두예요!=is a shoe=구두' }
          ],
          chunks: ['와,', '정말', '좋은', '생각이에요!']
        },
        {
          speakerKo: '첫 잔은 친구에게 무료로 드릴게요!',
          speakerGloss: '첫=first=첫;잔은=cup=잔;친구에게=to friend=친구;무료로=for free=무료;드릴게요!=will give=드리다',
          choices: [
            { ko: '고마워요, 맛있게 마실게요!', ok: true, gloss: '고마워요,=thank you=고맙다;맛있게=deliciously=맛있다;마실게요!=will drink=마시다' },
            { ko: '고마워요, 맛있게 입을게요!', oops: 'You drink a latte (마실게요), not wear it (입을게요).', gloss: '고마워요,=thank you=고맙다;맛있게=deliciously=맛있다;입을게요!=will wear=입다' },
            { ko: '고마워요, 맛있게 읽을게요!', oops: '읽을게요 is for reading books! Use 마실게요 for drinks.', gloss: '고마워요,=thank you=고맙다;맛있게=deliciously=맛있다;읽을게요!=will read=읽다' }
          ],
          chunks: ['고마워요,', '맛있게', '마실게요!']
        }
      ]
    },
    {
      residentId: 'restaurant-otter',
      title: 'Grandma Otter\'s Soup Pot',
      koTitle: '할머니의 찌개 냄비',
      turns: [
        {
          speakerKo: '비가 오는 날에는 따뜻한 된장찌개가 생각나요.',
          speakerGloss: '비가=rain=비;오는=coming=오다;날에는=on days=날;따뜻한=warm=따뜻하다;된장찌개가=doenjang stew=된장찌개;생각나요.=comes to mind=생각나다',
          choices: [
            { ko: '맞아요, 비 오는 날에 최고예요.', ok: true, gloss: '맞아요,=that is right=맞다;비=rain=비;오는=coming=오다;날에=on day=날;최고예요.=is best=최고' },
            { ko: '맞아요, 비 오는 날에 추워요.', oops: 'Agree that soup is best on rainy days (최고예요).', gloss: '맞아요,=that is right=맞다;비=rain=비;오는=coming=오다;날에=on day=날;추워요.=is cold=춥다' },
            { ko: '맞아요, 비 오는 날에 자요.', oops: '최고예요 means "is the best"; 자요 means "sleep".', gloss: '맞아요,=that is right=맞다;비=rain=비;오는=coming=오다;날에=on day=날;자요.=sleep=자다' }
          ],
          chunks: ['맞아요,', '비 오는 날에', '최고예요.']
        },
        {
          speakerKo: '두부와 호박을 썰어서 같이 끓여 볼까요?',
          speakerGloss: '두부와=tofu and=두부;호박을=zucchini=호박;썰어서=slice and=썰다;같이=together=같이;끓여=boil=끓이다;볼까요?=shall we=보다',
          choices: [
            { ko: '네, 제가 두부를 가져올게요!', ok: true, gloss: '네,=yes=네;제가=I=저;두부를=tofu=두부;가져올게요!=will bring=가져오다' },
            { ko: '네, 제가 두부를 보낼게요!', oops: 'You are right in the kitchen: bring it (가져올게요), not mail it.', gloss: '네,=yes=네;제가=I=저;두부를=tofu=두부;보낼게요!=will send=보내다' },
            { ko: '네, 제가 두부를 빌릴게요!', oops: '빌릴게요 means borrow; 가져올게요 means bring!', gloss: '네,=yes=네;제가=I=저;두부를=tofu=두부;빌릴게요!=will borrow=빌리다' }
          ],
          chunks: ['네, 제가', '두부를', '가져올게요!']
        },
        {
          speakerKo: '같이 요리하니까 두 배로 맛있네요!',
          speakerGloss: '같이=together=같이;요리하니까=because we cook=요리하다;두=two=두;배로=times=배;맛있네요!=is tasty=맛있다',
          choices: [
            { ko: '다음에도 같이 요리해요!', ok: true, gloss: '다음에도=next time too=다음;같이=together=같이;요리해요!=let us cook=요리하다' },
            { ko: '다음에도 혼자 요리해요!', oops: '혼자 means alone; 같이 means together!', gloss: '다음에도=next time too=다음;혼자=alone=혼자;요리해요!=cook=요리하다' },
            { ko: '다음에도 같이 청소해요!', oops: '청소해요 is clean! 요리해요 means cook.', gloss: '다음에도=next time too=다음;같이=together=같이;청소해요!=clean=청소하다' }
          ],
          chunks: ['다음에도', '같이', '요리해요!']
        }
      ]
    },
    {
      residentId: 'shop-octopus',
      title: 'The Singing Conch Shell',
      koTitle: '노래하는 소라 껍데기',
      turns: [
        {
          speakerKo: '이 소라 껍데기에 귀를 대 보세요!',
          speakerGloss: '이=this=이;소라=conch=소라;껍데기에=shell to=껍데기;귀를=ear=귀;대=place=대다;보세요!=try=보다',
          choices: [
            { ko: '우와, 바다 소리가 들려요!', ok: true, gloss: '우와,=whoa=우와;바다=sea=바다;소리가=sound=소리;들려요!=is heard=들리다' },
            { ko: '우와, 바다 소리가 보여요!', oops: 'You hear sounds (들려요), not see them (보여요).', gloss: '우와,=whoa=우와;바다=sea=바다;소리가=sound=소리;보여요!=is seen=보이다' },
            { ko: '우와, 바다 소리가 잡혀요!', oops: '잡혀요 means is caught; 들려요 means can be heard!', gloss: '우와,=whoa=우와;바다=sea=바다;소리가=sound=소리;잡혀요!=is caught=잡히다' }
          ],
          chunks: ['우와,', '바다 소리가', '들려요!']
        },
        {
          speakerKo: '밤하늘 아래에서 들으면 더 아름다워요.',
          speakerGloss: '밤하늘=night sky=밤하늘;아래에서=under=아래;들으면=when listen=듣다;더=more=더;아름다워요.=is beautiful=아름답다',
          choices: [
            { ko: '정말 멋진 선물이 될 거예요.', ok: true, gloss: '정말=really=정말;멋진=wonderful=멋지다;선물이=gift=선물;될=become=되다;거예요.=will=것' },
            { ko: '정말 무서운 선물이 될 거예요.', oops: '무서운 means scary; 멋진 means wonderful!', gloss: '정말=really=정말;무서운=scary=무섭다;선물이=gift=선물;될=become=되다;거예요.=will=것' },
            { ko: '정말 시끄러운 선물이 될 거예요.', oops: '시끄러운 means noisy; use 멋진 (wonderful).', gloss: '정말=really=정말;시끄러운=noisy=시끄럽다;선물이=gift=선물;될=become=되다;거예요.=will=것' }
          ],
          chunks: ['정말 멋진', '선물이', '될 거예요.']
        },
        {
          speakerKo: '우리 단골 친구를 위해 아껴 두었어요.',
          speakerGloss: '우리=our=우리;단골=regular=단골;친구를=friend=친구;위해=for=위하다;아껴=saved=아끼다;두었어요.=kept=두다',
          choices: [
            { ko: '감사해요, 소중히 간직할게요!', ok: true, gloss: '감사해요,=thank you=감사하다;소중히=dearly=소중히;간직할게요!=will treasure=간직하다' },
            { ko: '감사해요, 소중히 잊어버릴게요!', oops: '잊어버릴게요 means forget! 간직할게요 means treasure it.', gloss: '감사해요,=thank you=감사하다;소중히=dearly=소중히;잊어버릴게요!=will forget=잊어버리다' },
            { ko: '감사해요, 소중히 팔아 볼게요!', oops: 'You do not sell a friend\'s gift — 간직할게요 means keep it safe.', gloss: '감사해요,=thank you=감사하다;소중히=dearly=소중히;팔아=sell=팔다;볼게요!=will try=보다' }
          ],
          chunks: ['감사해요,', '소중히', '간직할게요!']
        }
      ]
    },
    {
      residentId: 'jisu',
      title: 'Message from Jeju',
      koTitle: '제주에서 온 유리병 편지',
      turns: [
        {
          speakerKo: '오늘 모래사장에서 파란 유리병을 주웠어요.',
          speakerGloss: '오늘=today=오늘;모래사장에서=on the sand=모래사장;파란=blue=파랗다;유리병을=glass bottle=유리병;주웠어요.=picked up=줍다',
          choices: [
            { ko: '병 안에 편지가 들어 있어요?', ok: true, gloss: '병=bottle=병;안에=inside=안;편지가=letter=편지;들어=inside=들다;있어요?=is=있다' },
            { ko: '병 위에 모자가 들어 있어요?', oops: 'Ask if a letter is inside (병 안에 편지가).', gloss: '병=bottle=병;위에=on top=위;모자가=hat=모자;들어=inside=들다;있어요?=is=있다' },
            { ko: '병 밖에 편지가 나가 있어요?', oops: 'Inside a bottle is 병 안에, not 병 밖에.', gloss: '병=bottle=병;밖에=outside=밖;편지가=letter=편지;나가=out=나가다;있어요?=is=있다' }
          ],
          chunks: ['병 안에', '편지가', '들어 있어요?']
        },
        {
          speakerKo: '네! 제주 바다의 돌고래 친구가 보낸 인사예요.',
          speakerGloss: '네!=yes=네;제주=Jeju=제주;바다의=sea=바다;돌고래=dolphin=돌고래;친구가=friend=친구;보낸=sent=보내다;인사예요.=greeting is=인사',
          choices: [
            { ko: '우리도 답장을 써서 보내요!', ok: true, gloss: '우리도=we also=우리;답장을=reply=답장;써서=write and=쓰다;보내요!=let us send=보내다' },
            { ko: '우리도 답장을 지워서 보내요!', oops: '써서 means write; 지워서 means erase!', gloss: '우리도=we also=우리;답장을=reply=답장;지워서=erase and=지우다;보내요!=send=보내다' },
            { ko: '우리도 답장을 찢어서 보내요!', oops: '찢어서 means tear up! Use 써서 (write).', gloss: '우리도=we also=우리;답장을=reply=답장;찢어서=tear and=찢다;보내요!=send=보내다' }
          ],
          chunks: ['우리도', '답장을 써서', '보내요!']
        },
        {
          speakerKo: '파도를 타고 제주까지 잘 도착할 거예요.',
          speakerGloss: '파도를=waves=파도;타고=riding=타다;제주까지=to Jeju=제주;잘=well=잘;도착할=arrive=도착하다;거예요.=will=것',
          choices: [
            { ko: '안전하게 도착하길 바라요!', ok: true, gloss: '안전하게=safely=안전하다;도착하길=to arrive=도착하다;바라요!=hope=바라다' },
            { ko: '안전하게 사라지길 바라요!', oops: '사라지길 means disappear; 도착하길 means arrive!', gloss: '안전하게=safely=안전하다;사라지길=to disappear=사라지다;바라요!=hope=바라다' },
            { ko: '안전하게 떨어지길 바라요!', oops: '떨어지길 means fall/drop — use 도착하길 (arrive).', gloss: '안전하게=safely=안전하다;떨어지길=to fall=떨어지다;바라요!=hope=바라다' }
          ],
          chunks: ['안전하게', '도착하길', '바라요!']
        }
      ]
    },
    {
      residentId: 'mira',
      title: 'Moonlit Reef Folktale',
      koTitle: '달빛 산호 옛날이야기',
      turns: [
        {
          speakerKo: '옛날에 노래를 아주 잘하는 아기 거북이가 살았어요.',
          speakerGloss: '옛날에=long ago=옛날;노래를=songs=노래;아주=very=아주;잘하는=good at=잘하다;아기=baby=아기;거북이가=turtle=거북이;살았어요.=lived=살다',
          choices: [
            { ko: '그 거북이는 무슨 노래를 불렀어요?', ok: true, gloss: '그=that=그;거북이는=turtle=거북이;무슨=what=무슨;노래를=song=노래;불렀어요?=sang=부르다' },
            { ko: '그 거북이는 무슨 신발을 신었어요?', oops: 'She sang songs (무슨 노래를 불렀어요), not wore shoes.', gloss: '그=that=그;거북이는=turtle=거북이;무슨=what=무슨;신발을=shoes=신발;신었어요?=wore=신다' },
            { ko: '그 거북이는 무슨 버스를 탔어요?', oops: 'Ask about the song she sang: 무슨 노래를 불렀어요?', gloss: '그=that=그;거북이는=turtle=거북이;무슨=what=무슨;버스를=bus=버스;탔어요?=rode=타다' }
          ],
          chunks: ['그 거북이는', '무슨 노래를', '불렀어요?']
        },
        {
          speakerKo: '바닷속 친구들을 지켜 주는 자장가를 불렀어요.',
          speakerGloss: '바닷속=undersea=바닷속;친구들을=friends=친구;지켜=protect=지키다;주는=giving=주다;자장가를=lullaby=자장가;불렀어요.=sang=부르다',
          choices: [
            { ko: '참 따뜻한 이야기네요.', ok: true, gloss: '참=truly=참;따뜻한=warm=따뜻하다;이야기네요.=is a story=이야기' },
            { ko: '참 차가운 얼음이네요.', oops: '따뜻한 이야기네요 means "what a warm story".', gloss: '참=truly=참;차가운=cold=차갑다;얼음이네요.=is ice=얼음' },
            { ko: '참 매운 김치네요.', oops: 'Stay with the story: 따뜻한 이야기네요.', gloss: '참=truly=참;매운=spicy=맵다;김치네요.=is kimchi=김치' }
          ],
          chunks: ['참', '따뜻한', '이야기네요.']
        },
        {
          speakerKo: '이제 당신의 목소리로 다음 장을 읽어 볼까요?',
          speakerGloss: '이제=now=이제;당신의=your=당신;목소리로=voice with=목소리;다음=next=다음;장을=chapter=장;읽어=read=읽다;볼까요?=shall we=보다',
          choices: [
            { ko: '네, 천천히 읽어 볼게요!', ok: true, gloss: '네,=yes=네;천천히=slowly=천천히;읽어=read=읽다;볼게요!=will try=보다' },
            { ko: '네, 천천히 닫아 볼게요!', oops: 'You read a chapter (읽어 볼게요), not close it (닫아 볼게요).', gloss: '네,=yes=네;천천히=slowly=천천히;닫아=close=닫다;볼게요!=will try=보다' },
            { ko: '네, 천천히 던져 볼게요!', oops: '던져 볼게요 means throw! Use 읽어 볼게요.', gloss: '네,=yes=네;천천히=slowly=천천히;던져=throw=던지다;볼게요!=will try=보다' }
          ],
          chunks: ['네,', '천천히', '읽어 볼게요!']
        }
      ]
    },
    {
      residentId: 'captain-bay',
      title: 'Charting the Starlight Route',
      koTitle: '별빛 항로 지도 그리기',
      turns: [
        {
          speakerKo: '오늘 밤 북쪽 하늘에 별이 유난히 밝아요.',
          speakerGloss: '오늘=today=오늘;밤=night=밤;북쪽=north=북쪽;하늘에=sky in=하늘;별이=stars=별;유난히=especially=유난히;밝아요.=are bright=밝다',
          choices: [
            { ko: '저기 반짝이는 별이 길잡이 별인가요?', ok: true, gloss: '저기=over there=저기;반짝이는=twinkling=반짝이다;별이=star=별;길잡이=guiding=길잡이;별인가요?=is star=별' },
            { ko: '저기 반짝이는 물고기가 길잡이 물고기인가요?', oops: 'We are looking at the northern sky (별 = star).', gloss: '저기=over there=저기;반짝이는=twinkling=반짝이다;물고기가=fish=물고기;길잡이=guiding=길잡이;물고기인가요?=is fish=물고기' },
            { ko: '저기 반짝이는 우산이 길잡이 우산인가요?', oops: 'Look up at the star (별), not an umbrella (우산).', gloss: '저기=over there=저기;반짝이는=twinkling=반짝이다;우산이=umbrella=우산;길잡이=guiding=길잡이;우산인가요?=is umbrella=우산' }
          ],
          chunks: ['저기 반짝이는 별이', '길잡이', '별인가요?']
        },
        {
          speakerKo: '맞아요! 그 별을 따라가면 산호 등대가 나와요.',
          speakerGloss: '맞아요!=right=맞다;그=that=그;별을=star=별;따라가면=if follow=따라가다;산호=coral=산호;등대가=lighthouse=등대;나와요.=appears=나오다',
          choices: [
            { ko: '나침반으로 방향을 확인했어요.', ok: true, gloss: '나침반으로=with compass=나침반;방향을=direction=방향;확인했어요.=checked=확인하다' },
            { ko: '나침반으로 점심을 요리했어요.', oops: 'You check direction (방향을 확인했어요) with a compass!', gloss: '나침반으로=with compass=나침반;점심을=lunch=점심;요리했어요.=cooked=요리하다' },
            { ko: '나침반으로 노래를 녹음했어요.', oops: '녹음했어요 means recorded; 확인했어요 means checked.', gloss: '나침반으로=with compass=나침반;노래를=song=노래;녹음했어요.=recorded=녹음하다' }
          ],
          chunks: ['나침반으로', '방향을', '확인했어요.']
        },
        {
          speakerKo: '이제 당신도 훌륭한 산호 바다의 항해사예요!',
          speakerGloss: '이제=now=이제;당신도=you too=당신;훌륭한=wonderful=훌륭하다;산호=coral=산호;바다의=sea=바다;항해사예요!=navigator are=항해사',
          choices: [
            { ko: '앞으로도 멋진 항해를 함께해요!', ok: true, gloss: '앞으로도=from now on=앞으로;멋진=great=멋지다;항해를=voyage=항해;함께해요!=let us do together=함께하다' },
            { ko: '앞으로도 멋진 숙제를 포기해요!', oops: '포기해요 means give up! 함께해요 means do together.', gloss: '앞으로도=from now on=앞으로;멋진=great=멋지다;숙제를=homework=숙제;포기해요!=give up=포기하다' },
            { ko: '앞으로도 멋진 약속을 잊어요!', oops: '잊어요 means forget — celebrate sailing together (함께해요)!', gloss: '앞으로도=from now on=앞으로;멋진=great=멋지다;약속을=promise=약속;잊어요!=forget=잊다' }
          ],
          chunks: ['앞으로도', '멋진 항해를', '함께해요!']
        }
      ]
    }
  ];

  var BUDDIES = [
    { id: 'taxi-squid', name: 'Taxi Squid', koName: '택시 오징어', emoji: '🦑', perk: '+2 steps every roll' },
    { id: 'shop-octopus', name: 'Shop Octopus', koName: '상점 문어', emoji: '🐙', perk: 'Peeks ? blocks ahead' },
    { id: 'pharmacy-shrimp', name: 'Pharmacy Shrimp', koName: '약국 새우', emoji: '🦐', perk: 'Hint shield active' },
    { id: 'captain-bay', name: 'Captain Bay', koName: '선장 베이', emoji: '🧭', perk: '2x Shells earned' }
  ];

  var activeDrawer = null;

  function escHtml(s){
    return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function renderKo(ko, gloss){
    if(root.WorldWords && typeof root.WorldWords.render === 'function'){
      return root.WorldWords.render(ko, gloss || '');
    }
    return '<span>' + escHtml(ko) + '</span>';
  }

  function speakKo(ko, who){
    if(!ko) return;
    if(typeof S !== 'undefined' && S && S.muted) return;
    if(typeof reefSoundOn === 'function' && !reefSoundOn()) return;
    if(root.VoiceCast && typeof root.VoiceCast.speakAs === 'function'){
      try { root.VoiceCast.speakAs(who || 'mira', ko); return; } catch(e){}
    }
    if(typeof Speech !== 'undefined' && Speech && typeof Speech.speak === 'function'){
      try { Speech.speak(ko); } catch(e){}
    }
  }

  function recordFsrs(ko, ok, mode){
    if(!ko || !/[가-힣]/.test(ko)) return;
    if(typeof Learner !== 'undefined' && Learner && typeof Learner.record === 'function'){
      try { Learner.record(ko, 'read', ok ? 'good' : 'again', { mode: mode || 'errand' }); } catch(e){}
    }
  }

  function getResident(id){
    for(var i = 0; i < RESIDENTS.length; i++){
      if(RESIDENTS[i].id === id) return RESIDENTS[i];
    }
    return null;
  }

  function getErrand(id){
    for(var i = 0; i < ERRANDS.length; i++){
      if(ERRANDS[i].id === id) return ERRANDS[i];
    }
    return null;
  }

  function getHeartStory(residentId){
    for(var i = 0; i < HEART_STORIES.length; i++){
      if(HEART_STORIES[i].residentId === residentId) return HEART_STORIES[i];
    }
    return null;
  }

  function getActiveErrand(){
    if(!root.WorldState || typeof root.WorldState.get !== 'function') return null;
    var st = root.WorldState.get();
    var eid = st && st.errands && st.errands.activeId;
    return eid ? getErrand(eid) : null;
  }

  function startErrand(errandId, view){
    var er = getErrand(errandId);
    if(!er || !root.WorldState) return null;
    root.WorldState.startErrand(er.id, er.parcelId);
    if(view && root.JamboreePlay && typeof root.JamboreePlay.syncParcel === 'function'){
      try { root.JamboreePlay.syncParcel(view); } catch(e){}
    }
    if(view && root.JamboreePlay && typeof root.JamboreePlay.showBanner === 'function'){
      root.JamboreePlay.showBanner(view, '📦 ' + er.title, 2800, { ko: er.requestKo, gloss: er.requestGloss });
    }
    return er;
  }

  function checkFiveHeartUnlock(residentId){
    if(!root.WorldState) return null;
    var fr = root.WorldState.getFriendship(residentId);
    var res = getResident(residentId);
    if(!fr || !res || fr.hearts < 5) return null;
    var unlocked = [];
    if(res.hatRewardId && root.WorldState.unlockCosmetic(res.hatRewardId)) unlocked.push(res.hatRewardId);
    if(res.keepsakeId && root.WorldState.unlockTrophy(res.keepsakeId)) unlocked.push(res.keepsakeId);
    return unlocked.length ? unlocked : null;
  }

  function awardShells(view, amount, why){
    if(!(amount > 0)) return;
    if(typeof reef3dShells === 'function' && view && view.wrap){
      try { reef3dShells(view, amount, why || 'errand'); return; } catch(e){}
    }
    if(typeof reefBoard === 'function'){
      try {
        var b = reefBoard();
        b.shells = (b.shells || 0) + amount;
        if(typeof reefBoardSave === 'function') reefBoardSave();
      } catch(e){}
    }
  }

  function deliverErrand(errandId, choiceIdx, view){
    var er = getErrand(errandId);
    if(!er) return { ok: false, oops: 'Errand not found.' };
    var ch = er.choices[choiceIdx];
    if(!ch) return { ok: false, oops: 'Pick a Korean reply.' };
    if(!ch.ok){
      recordFsrs(ch.ko, false, 'errand-deliver');
      return { ok: false, oops: ch.oops || 'Look closely at the verb or counter!' };
    }
    recordFsrs(ch.ko, true, 'errand-deliver');
    var unlocked = [];
    if(root.WorldState){
      root.WorldState.completeErrand(er.id);
      var f1 = root.WorldState.addFriendshipXP(er.fromId, er.rewardXP);
      var f2 = root.WorldState.addFriendshipXP(er.toId, er.rewardXP);
      var u1 = checkFiveHeartUnlock(er.fromId);
      var u2 = checkFiveHeartUnlock(er.toId);
      if(u1) unlocked = unlocked.concat(u1);
      if(u2) unlocked = unlocked.concat(u2);
    }
    awardShells(view, er.rewardShells, 'errand-' + er.id);
    if(view && root.JamboreePlay){
      try { if(root.JamboreePlay.syncParcel) root.JamboreePlay.syncParcel(view); } catch(e){}
      try { if(root.JamboreePlay.heartBurst) root.JamboreePlay.heartBurst(view); } catch(e){}
      try { if(root.JamboreePlay.rollEffect) root.JamboreePlay.rollEffect(view, 12); } catch(e){}
    }
    return { ok: true, rewardShells: er.rewardShells, rewardXP: er.rewardXP, unlocked: unlocked, errand: er, f1: f1, f2: f2 };
  }

  function closeDrawer(){
    if(activeDrawer && activeDrawer.parentNode){
      activeDrawer.parentNode.removeChild(activeDrawer);
    }
    activeDrawer = null;
  }

  function openDrawer(view, initialTab){
    if(typeof document === 'undefined') return null;
    closeDrawer();
    document.querySelectorAll('.r3-menu.open').forEach(function(n){ n.remove(); });
    var mount = (view && view.wrap) ? view.wrap : document.body;
    if(!mount) return null;

    var tab = initialTab === 'friends' || initialTab === 'buddies' ? initialTab : 'errands';
    var errPage = 0;
    var friPage = 0;
    var deliveringId = null;
    var deliverFb = '';
    var storyState = null; // { story, turnIdx, fb }
    var greetBanner = '';

    var modal = document.createElement('div');
    modal.className = 'rf-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Friends and Errands');
    modal.innerHTML = '<div class="rf-card"></div>';
    modal.addEventListener('pointerdown', function(e){ e.stopPropagation(); });
    modal.addEventListener('click', function(e){
      e.stopPropagation();
      if(e.target === modal) closeDrawer();
    });
    modal.addEventListener('keydown', function(e){
      if(e.key === 'Escape'){ e.preventDefault(); closeDrawer(); }
    });
    mount.appendChild(modal);
    activeDrawer = modal;

    function isCompact(){
      return typeof innerWidth === 'number' && innerWidth < 640;
    }

    function render(){
      var card = modal.querySelector('.rf-card');
      if(!card) return;
      var ws = root.WorldState ? root.WorldState.get() : { errands: { completed: [] }, friendships: {}, buddy: null };
      var completed = (ws.errands && ws.errands.completed) || [];
      var activeEr = getActiveErrand();

      var head = '<div class="rf-head">' +
        '<div><h3>💌 Friends &amp; Errands</h3><small class="rf-sub">Tap any Korean word to save it</small></div>' +
        '<button type="button" class="rf-close" data-rf-close aria-label="Close">✕</button>' +
      '</div>';

      var tabs = '<div class="rf-tabs" role="tablist">' +
        '<button type="button" class="rf-tab' + (tab === 'errands' ? ' on' : '') + '" data-rf-tab="errands">📦 Errands (' + completed.length + '/' + ERRANDS.length + ')</button>' +
        '<button type="button" class="rf-tab' + (tab === 'friends' ? ' on' : '') + '" data-rf-tab="friends">♥ Friends</button>' +
        '<button type="button" class="rf-tab' + (tab === 'buddies' ? ' on' : '') + '" data-rf-tab="buddies">🐾 Buddies</button>' +
      '</div>';

      var body = '';

      if(storyState){
        var stObj = storyState.story;
        var turn = stObj.turns[storyState.turnIdx];
        var resMeta = getResident(stObj.residentId);
        body = '<div class="rf-quiz">' +
          '<div class="rf-quiz-head"><span>' + (resMeta ? resMeta.emoji + ' ' + escHtml(resMeta.name) : '') + ' · ' + escHtml(stObj.title) + '</span>' +
            '<span class="rf-pill">Turn ' + (storyState.turnIdx + 1) + '/' + stObj.turns.length + '</span></div>' +
          '<div class="rf-ko-box"><div class="rf-choice-ko">' + renderKo(turn.speakerKo, turn.speakerGloss) + '</div>' +
            '<button type="button" class="rf-say" data-rf-say="' + escHtml(turn.speakerKo) + '" aria-label="Listen">🔊</button>' +
          '</div>' +
          (storyState.fb ? '<div class="rf-fb">' + escHtml(storyState.fb) + '</div>' : '') +
          '<div class="rf-choices">' + turn.choices.map(function(c, idx){
            return '<div class="rf-choice">' +
              '<div class="rf-choice-ko">' + renderKo(c.ko, c.gloss) + '</div>' +
              '<button type="button" class="rf-btn main rf-choice-pick" data-rf-story-pick="' + idx + '">Choose</button>' +
            '</div>';
          }).join('') + '</div>' +
          '<div class="rf-foot"><button type="button" class="rf-btn" data-rf-story-back>Back</button></div>' +
        '</div>';
      } else if(deliveringId){
        var der = getErrand(deliveringId);
        var toRes = der && getResident(der.toId);
        body = '<div class="rf-quiz">' +
          '<div class="rf-quiz-head"><span>' + (der ? der.emoji + ' Deliver to ' + escHtml(toRes ? toRes.name : der.toId) : '') + '</span>' +
            '<span class="rf-pill">+' + (der ? der.rewardShells : 12) + ' 🐚</span></div>' +
          '<div class="rf-ko-box"><div class="rf-choice-ko">' + renderKo(der.deliveryPromptKo, der.deliveryPromptGloss) + '</div>' +
            '<button type="button" class="rf-say" data-rf-say="' + escHtml(der.deliveryPromptKo) + '" aria-label="Listen">🔊</button>' +
          '</div>' +
          (deliverFb ? '<div class="rf-fb">' + escHtml(deliverFb) + '</div>' : '') +
          '<div class="rf-choices">' + der.choices.map(function(c, idx){
            return '<div class="rf-choice">' +
              '<div class="rf-choice-ko">' + renderKo(c.ko, c.gloss) + '</div>' +
              '<button type="button" class="rf-btn main rf-choice-pick" data-rf-deliver-pick="' + idx + '">Choose</button>' +
            '</div>';
          }).join('') + '</div>' +
          '<div class="rf-foot"><button type="button" class="rf-btn" data-rf-deliver-back>Back</button></div>' +
        '</div>';
      } else if(tab === 'errands'){
        var perErr = isCompact() ? 4 : 6;
        var totalErrPages = Math.max(1, Math.ceil(ERRANDS.length / perErr));
        if(errPage >= totalErrPages) errPage = 0;
        var sliceErr = ERRANDS.slice(errPage * perErr, (errPage + 1) * perErr);

        var activeBanner = activeEr
          ? '<div class="rf-active">' +
              '<div class="rf-active-info"><b>' + activeEr.emoji + ' ' + escHtml(activeEr.title) + '</b>' +
              '<div class="rf-active-ko">' + renderKo(activeEr.requestKo, activeEr.requestGloss) + '</div></div>' +
              '<div class="rf-active-acts">' +
                '<button type="button" class="rf-btn main" data-rf-deliver="' + activeEr.id + '">Deliver</button>' +
              '</div>' +
            '</div>'
          : (greetBanner ? '<div class="rf-active"><b>' + escHtml(greetBanner) + '</b></div>' : '');

        body = activeBanner +
          '<div class="rf-grid">' + sliceErr.map(function(er){
            var isDone = completed.indexOf(er.id) >= 0;
            var isCur = activeEr && activeEr.id === er.id;
            var fromR = getResident(er.fromId);
            var toR = getResident(er.toId);
            return '<div class="rf-item' + (isCur ? ' active' : '') + (isDone ? ' done' : '') + '">' +
              '<div class="rf-item-top"><span>' + er.emoji + ' <b>' + escHtml(er.parcelKo) + '</b></span>' +
                '<span class="rf-badge">' + (isDone ? '✓ Done' : '+' + er.rewardShells + '🐚') + '</span></div>' +
              '<div class="rf-item-sub">' + escHtml((fromR ? fromR.name : er.fromId) + ' → ' + (toR ? toR.name : er.toId)) + '</div>' +
              '<button type="button" class="rf-btn' + (isCur ? ' good' : ' main') + '" data-rf-start="' + er.id + '">' +
                (isCur ? 'Deliver' : (isDone ? 'Replay' : 'Accept')) +
              '</button>' +
            '</div>';
          }).join('') + '</div>' +
          '<div class="rf-pager">' +
            '<button type="button" class="rf-btn" data-rf-err-page="-1"' + (errPage <= 0 ? ' disabled' : '') + '>‹ Prev</button>' +
            '<span>Page ' + (errPage + 1) + ' / ' + totalErrPages + '</span>' +
            '<button type="button" class="rf-btn" data-rf-err-page="1"' + (errPage >= totalErrPages - 1 ? ' disabled' : '') + '>Next ›</button>' +
          '</div>';
      } else if(tab === 'friends'){
        var perFri = isCompact() ? 4 : 6;
        var totalFriPages = Math.max(1, Math.ceil(RESIDENTS.length / perFri));
        if(friPage >= totalFriPages) friPage = 0;
        var sliceFri = RESIDENTS.slice(friPage * perFri, (friPage + 1) * perFri);

        body = (greetBanner ? '<div class="rf-active"><div class="rf-active-ko">' + greetBanner + '</div></div>' : '') +
          '<div class="rf-grid">' + sliceFri.map(function(r){
            var fr = root.WorldState ? root.WorldState.getFriendship(r.id) : { xp: 0, hearts: 0 };
            var hasStory = !!getHeartStory(r.id);
            var canStory = hasStory && fr.hearts >= 3;
            var stars = '';
            for(var s = 0; s < 5; s++) stars += (s < fr.hearts ? '♥' : '♡');
            return '<div class="rf-item">' +
              '<div class="rf-item-top"><span>' + r.emoji + ' <b>' + escHtml(r.name) + '</b></span><span class="rf-hearts">' + stars + '</span></div>' +
              '<div class="rf-item-sub">' + escHtml(r.koName + ' · ' + r.islandName) + '</div>' +
              '<div class="rf-item-acts">' +
                '<button type="button" class="rf-btn" data-rf-greet="' + r.id + '">Greet</button>' +
                (canStory ? '<button type="button" class="rf-btn main" data-rf-story="' + r.id + '">3♥ Story</button>' : '') +
              '</div>' +
            '</div>';
          }).join('') + '</div>' +
          '<div class="rf-pager">' +
            '<button type="button" class="rf-btn" data-rf-fri-page="-1"' + (friPage <= 0 ? ' disabled' : '') + '>‹ Prev</button>' +
            '<span>Page ' + (friPage + 1) + ' / ' + totalFriPages + '</span>' +
            '<button type="button" class="rf-btn" data-rf-fri-page="1"' + (friPage >= totalFriPages - 1 ? ' disabled' : '') + '>Next ›</button>' +
          '</div>';
      } else {
        var curBuddy = ws.buddy && ws.buddy.id;
        body = '<div class="rf-grid rf-grid-2">' + BUDDIES.map(function(b){
          var isCurB = curBuddy === b.id;
          return '<div class="rf-item' + (isCurB ? ' active' : '') + '">' +
            '<div class="rf-item-top"><span>' + b.emoji + ' <b>' + escHtml(b.name) + '</b></span><span class="rf-badge">' + escHtml(b.koName) + '</span></div>' +
            '<div class="rf-item-sub">' + escHtml(b.perk) + '</div>' +
            '<button type="button" class="rf-btn ' + (isCurB ? 'good' : 'main') + '" data-rf-buddy="' + b.id + '">' + (isCurB ? 'Active Buddy' : 'Invite') + '</button>' +
          '</div>';
        }).join('') + '</div>';
      }

      card.innerHTML = head + tabs + body;
    }

    modal.addEventListener('click', function(e){
      if(e.target.closest('[data-rf-close]')){ closeDrawer(); return; }
      var tabBtn = e.target.closest('[data-rf-tab]');
      if(tabBtn){
        tab = tabBtn.dataset.rfTab;
        deliveringId = null; storyState = null; deliverFb = ''; greetBanner = '';
        render(); return;
      }
      var sayBtn = e.target.closest('[data-rf-say]');
      if(sayBtn){ speakKo(sayBtn.dataset.rfSay); return; }

      var ep = e.target.closest('[data-rf-err-page]');
      if(ep){ errPage += parseInt(ep.dataset.rfErrPage, 10); render(); return; }

      var fp = e.target.closest('[data-rf-fri-page]');
      if(fp){ friPage += parseInt(fp.dataset.rfFriPage, 10); render(); return; }

      var startBtn = e.target.closest('[data-rf-start]');
      if(startBtn){
        var eid = startBtn.dataset.rfStart;
        var cur = getActiveErrand();
        if(cur && cur.id === eid){
          deliveringId = eid; deliverFb = ''; render(); return;
        }
        startErrand(eid, view);
        greetBanner = '';
        render(); return;
      }

      var delBtn = e.target.closest('[data-rf-deliver]');
      if(delBtn){ deliveringId = delBtn.dataset.rfDeliver; deliverFb = ''; render(); return; }

      if(e.target.closest('[data-rf-deliver-back]')){ deliveringId = null; deliverFb = ''; render(); return; }

      var dPick = e.target.closest('[data-rf-deliver-pick]');
      if(dPick && deliveringId){
        var res = deliverErrand(deliveringId, parseInt(dPick.dataset.rfDeliverPick, 10), view);
        if(!res.ok){ deliverFb = res.oops; render(); return; }
        deliveringId = null; deliverFb = '';
        greetBanner = '🎉 Delivered! +' + res.rewardShells + ' 🐚 & +' + res.rewardXP + ' ♥ XP!';
        render(); return;
      }

      var greetBtn = e.target.closest('[data-rf-greet]');
      if(greetBtn){
        var rObj = getResident(greetBtn.dataset.rfGreet);
        if(rObj){
          if(root.WorldState) root.WorldState.addFriendshipXP(rObj.id, 10);
          speakKo(rObj.greetingKo);
          greetBanner = rObj.emoji + ' ' + renderKo(rObj.greetingKo, rObj.greetingGloss);
          render();
        }
        return;
      }

      var stBtn = e.target.closest('[data-rf-story]');
      if(stBtn){
        var stObj = getHeartStory(stBtn.dataset.rfStory);
        if(stObj){ storyState = { story: stObj, turnIdx: 0, fb: '' }; render(); }
        return;
      }

      if(e.target.closest('[data-rf-story-back]')){ storyState = null; render(); return; }

      var sPick = e.target.closest('[data-rf-story-pick]');
      if(sPick && storyState){
        var t = storyState.story.turns[storyState.turnIdx];
        var ch = t.choices[parseInt(sPick.dataset.rfStoryPick, 10)];
        if(!ch) return;
        if(!ch.ok){
          recordFsrs(ch.ko, false, 'heart-story');
          storyState.fb = ch.oops || 'Try the matching Korean reply!';
          render(); return;
        }
        recordFsrs(ch.ko, true, 'heart-story');
        if(storyState.turnIdx + 1 < storyState.story.turns.length){
          storyState.turnIdx++; storyState.fb = ''; render(); return;
        }
        var rid = storyState.story.residentId;
        if(root.WorldState){
          root.WorldState.addFriendshipXP(rid, 30);
          checkFiveHeartUnlock(rid);
        }
        awardShells(view, 12, 'heart-story-' + rid);
        if(view && root.JamboreePlay && root.JamboreePlay.heartBurst) root.JamboreePlay.heartBurst(view);
        storyState = null;
        greetBanner = '♥ Story complete! +12 🐚 & +30 Friendship XP!';
        render(); return;
      }

      var bBtn = e.target.closest('[data-rf-buddy]');
      if(bBtn){
        var bid = bBtn.dataset.rfBuddy;
        if(root.WorldState) root.WorldState.setBuddy(bid, 5);
        if(view && root.JamboreePlay && root.JamboreePlay.inviteBuddy){
          try { root.JamboreePlay.inviteBuddy(view, bid); } catch(err){}
        }
        render(); return;
      }
    });

    render();
    return modal;
  }

  root.ReefFriends = {
    RESIDENTS: RESIDENTS,
    ERRANDS: ERRANDS,
    HEART_STORIES: HEART_STORIES,
    BUDDIES: BUDDIES,
    getResident: getResident,
    getErrand: getErrand,
    getHeartStory: getHeartStory,
    getActiveErrand: getActiveErrand,
    startErrand: startErrand,
    deliverErrand: deliverErrand,
    openDrawer: openDrawer,
    closeDrawer: closeDrawer
  };
})();
