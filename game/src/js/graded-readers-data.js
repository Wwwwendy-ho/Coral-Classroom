/* ============================================================================
   graded-readers-data.js — M12 Story Lagoon 16 Tiered Graded Readers
   Exposes window.GRADED_READERS (A1, A1+, A2)
   ============================================================================ */
(function(root){
  'use strict';

  var GRADED_READERS = [
    // 1. A1 - Island morning
    {
      id: 'island_morning',
      level: 'A1',
      en: 'Morning on the Island',
      ko: '섬의 아침',
      cast: [['Shelly', '셸리'], ['Mina', '미나']],
      lines: [
        [0, '좋은 아침이에요! 오늘 날씨가 정말 맑아요.', 'Good morning! The weather is really clear today.', '좋은=good=좋아요;아침이에요=it is morning=아침;오늘=today=오늘;날씨가=weather=날씨;정말=really=정말;맑아요=is clear=맑다'],
        [1, '네, 하늘이 파랗고 바람이 시원해요.', 'Yes, the sky is blue and the breeze is cool.', '네=yes=네;하늘이=sky=하늘;파랗고=blue and=파랗다;바람이=wind=바람;시원해요=is cool=시원해요'],
        [0, '지금 바닷가로 산책하러 갈래요?', 'Do you want to go for a walk to the beach now?', '지금=now=지금;바닷가로=to the beach=바닷가;산책하러=to walk=산책하다;갈래요=want to go=가요'],
        [1, '좋아요! 모자하고 물병을 가져갈게요.', 'Sounds good! I will bring a hat and a water bottle.', '좋아요=sounds good=좋아요;모자하고=hat and=모자;물병을=water bottle=물병;가져갈게요=I will bring=가져가다'],
        [0, '우리는 해변에서 예쁜 조개를 찾았어요.', 'We found pretty shells on the beach.', '우리는=we=우리;해변에서=at the beach=해변;예쁜=pretty=예뻐요;조개를=shells=조개;찾았어요=found=찾다'],
        [1, '작은 게도 모래 위를 빠르게 걸어요.', 'A small crab walks quickly on the sand too.', '작은=small=작아요;게도=crab too=게;모래=sand=모래;위를=on top=위;빠르게=quickly=빠르다;걸어요=walks=걷다']
      ],
      qs: [
        {
          q: '오늘 날씨는 어때요?',
          en: 'How is the weather today?',
          o: [
            ['하늘이 흐리고 비가 와요.', 'The sky is cloudy and it is raining.'],
            ['하늘이 파랗고 정말 맑아요.', 'The sky is blue and really clear.'],
            ['눈이 많이 오고 아주 추워요.', 'It is snowing a lot and very cold.']
          ],
          a: 1,
          at: [0, 1]
        },
        {
          q: '두 사람은 해변에서 무엇을 찾았어요?',
          en: 'What did the two find on the beach?',
          o: [
            ['예쁜 조개를 찾았어요.', 'They found pretty shells.'],
            ['큰 우산을 찾았어요.', 'They found a big umbrella.'],
            ['새 모자를 찾았어요.', 'They found a new hat.']
          ],
          a: 0,
          at: [4]
        }
      ]
    },

    // 2. A1 - Rainy cafe
    {
      id: 'rainy_cafe',
      level: 'A1',
      en: 'A Rainy Day Cafe',
      ko: '비 오는 날의 카페',
      cast: [['Barista', '바리스타'], ['Jisoo', '지수']],
      lines: [
        [1, '밖에 비가 많이 와요. 잠시 쉬고 싶어요.', 'It is raining a lot outside. I want to rest for a moment.', '밖에=outside=밖;비가=rain=비;많이=a lot=많이;와요=comes=와요;잠시=for a while=잠시;쉬고=rest=쉬다;싶어요=want to=싶어요'],
        [0, '어서 오세요. 따뜻한 차가 준비되어 있어요.', 'Welcome. Warm tea is ready.', '어서=welcome=어서 오세요;오세요=come in=어서 오세요;따뜻한=warm=따뜻해요;차가=tea=차;준비되어=prepared=준비되다;있어요=is=있어요'],
        [1, '달콤한 유자차 한 잔 주세요.', 'Please give me one cup of sweet citron tea.', '달콤한=sweet=달콤하다;유자차=citron tea=유자차;한=one=하나;잔=cup=잔;주세요=please give=주세요'],
        [0, '네, 창가 자리에 앉으시면 빗소리가 잘 들려요.', 'Yes, if you sit by the window, you can hear the rain well.', '네=yes=네;창가=window side=창가;자리에=at seat=자리;앉으시면=if you sit=앉아요;빗소리가=rain sound=빗소리;잘=well=잘;들려요=is heard=들리다'],
        [1, '여기 음악도 조용해서 책을 읽기 좋아요.', 'The music here is quiet too, so it is good for reading a book.', '여기=here=여기;음악도=music too=음악;조용해서=because quiet=조용해요;책을=book=책;읽기=reading=읽어요;좋아요=is good=좋아요'],
        [0, '여유로운 시간 보내세요.', 'Have a relaxing time.', '여유로운=relaxing=여유롭다;시간=time=시간;보내세요=spend=보내다']
      ],
      qs: [
        {
          q: '지수는 무엇을 주문했어요?',
          en: 'What did Jisoo order?',
          o: [
            ['차가운 커피 한 잔을 주문했어요.', 'She ordered one cup of cold coffee.'],
            ['따뜻한 유자차 한 잔을 주문했어요.', 'She ordered one cup of warm citron tea.'],
            ['달콤한 초콜릿 케이크를 주문했어요.', 'She ordered a sweet chocolate cake.']
          ],
          a: 1,
          at: [2]
        },
        {
          q: '지수는 카페에서 무엇을 하기 좋다고 했어요?',
          en: 'What did Jisoo say the cafe is good for?',
          o: [
            ['책을 읽기 좋다고 했어요.', 'She said it is good for reading a book.'],
            ['춤을 추기 좋다고 했어요.', 'She said it is good for dancing.'],
            ['요리를 하기 좋다고 했어요.', 'She said it is good for cooking.']
          ],
          a: 0,
          at: [4]
        }
      ]
    },

    // 3. A1 - Traditional market
    {
      id: 'traditional_market',
      level: 'A1',
      en: 'At the Traditional Market',
      ko: '전통 시장 나들이',
      cast: [['Vendor', '상인'], ['Minho', '민호']],
      lines: [
        [1, '시장에 맛있는 냄새가 가득해요!', 'The market is full of delicious smells!', '시장에=at the market=시장;맛있는=delicious=맛있어요;냄새가=smell=냄새;가득해요=is full=가득하다'],
        [0, '신선한 사과하고 달콤한 귤이 있어요.', 'We have fresh apples and sweet tangerines.', '신선한=fresh=신선하다;사과하고=apples and=사과;달콤한=sweet=달콤하다;귤이=tangerines=귤;있어요=have=있어요'],
        [1, '이 귤은 한 봉지에 얼마예요?', 'How much is one bag of these tangerines?', '이=these=이;귤은=tangerines=귤;한=one=하나;봉지에=per bag=봉지;얼마예요=how much is it=얼마'],
        [0, '한 봉지에 오천 원이에요. 아주 달아요.', 'It is five thousand won per bag. They are very sweet.', '한=one=하나;봉지에=per bag=봉지;오천=five thousand=오천;원이에요=is won=원;아주=very=아주;달아요=are sweet=달다'],
        [1, '그럼 두 봉지 주세요. 떡볶이도 먹고 싶어요.', 'Then please give me two bags. I want to eat tteokbokki too.', '그럼=then=그럼;두=two=둘;봉지=bags=봉지;주세요=please give=주세요;떡볶이도=tteokbokki too=떡볶이;먹고=eat=먹어요;싶어요=want to=싶어요'],
        [0, '옆 가게 떡볶이가 정말 맛있어요.', 'The tteokbokki at the shop next door is really delicious.', '옆=next=옆;가게=shop=가게;떡볶이가=tteokbokki=떡볶이;정말=really=정말;맛있어요=is delicious=맛있어요']
      ],
      qs: [
        {
          q: '귤 한 봉지는 얼마예요?',
          en: 'How much is one bag of tangerines?',
          o: [
            ['한 봉지에 삼천 원이에요.', 'It is three thousand won per bag.'],
            ['한 봉지에 오천 원이에요.', 'It is five thousand won per bag.'],
            ['한 봉지에 만 원이에요.', 'It is ten thousand won per bag.']
          ],
          a: 1,
          at: [3]
        },
        {
          q: '민호는 귤을 몇 봉지 샀어요?',
          en: 'How many bags of tangerines did Minho buy?',
          o: [
            ['귤을 한 봉지 샀어요.', 'He bought one bag of tangerines.'],
            ['귤을 두 봉지 샀어요.', 'He bought two bags of tangerines.'],
            ['귤을 세 봉지 샀어요.', 'He bought three bags of tangerines.']
          ],
          a: 1,
          at: [4]
        }
      ]
    },

    // 4. A1 - Winter hotteok
    {
      id: 'winter_hotteok',
      level: 'A1',
      en: 'Warm Hotteok in Winter',
      ko: '겨울의 따뜻한 호떡',
      cast: [['Narrator', '해설'], ['Sujin', '수진']],
      lines: [
        [0, '겨울 저녁에는 바람이 차갑게 불어요.', 'On winter evenings, the wind blows coldly.', '겨울=winter=겨울;저녁에는=in the evening=저녁;바람이=wind=바람;차갑게=coldly=차갑다;불어요=blows=불다'],
        [1, '손이 시려서 따뜻한 간식이 생각나요.', 'My hands are cold, so I think of a warm snack.', '손이=hands=손;시려서=because cold=시리다;따뜻한=warm=따뜻해요;간식이=snack=간식;생각나요=comes to mind=생각나다'],
        [0, '길 모퉁이에서 고소한 호떡을 팔고 있어요.', 'They are selling savory-sweet hotteok at the street corner.', '길=street=길;모퉁이에서=at the corner=모퉁이;고소한=savory=고소하다;호떡을=hotteok=호떡;팔고=selling=팔다;있어요=are=있어요'],
        [1, '꿀 호떡 하나하고 씨앗 호떡 하나 주세요.', 'One honey hotteok and one seed hotteok, please.', '꿀=honey=꿀;호떡=hotteok=호떡;하나하고=one and=하나;씨앗=seed=씨앗;호떡=hotteok=호떡;하나=one=하나;주세요=please give=주세요'],
        [0, '종이컵에 담긴 호떡이 아주 뜨거워요.', 'The hotteok held in a paper cup is very hot.', '종이컵에=in paper cup=종이컵;담긴=held=담기다;호떡이=hotteok=호떡;아주=very=아주;뜨거워요=is hot=뜨겁다'],
        [1, '한 입 먹으니까 몸이 금방 따뜻해져요.', 'Taking one bite, my body warms up right away.', '한=one=하나;입=bite, mouth=입;먹으니까=because I eat=먹어요;몸이=body=몸;금방=quickly=금방;따뜻해져요=becomes warm=따뜻해지다']
      ],
      qs: [
        {
          q: '수진이는 왜 따뜻한 간식이 생각났어요?',
          en: 'Why did Sujin think of a warm snack?',
          o: [
            ['날씨가 덥고 목이 말라서요.', 'Because the weather was hot and she was thirsty.'],
            ['겨울이라서 손이 시렸기 때문이에요.', 'Because it was winter and her hands were cold.'],
            ['아침을 너무 많이 먹었기 때문이에요.', 'Because she ate too much breakfast.']
          ],
          a: 1,
          at: [0, 1]
        },
        {
          q: '수진이는 호떡을 모두 몇 개 샀어요?',
          en: 'How many hotteok did Sujin buy in total?',
          o: [
            ['모두 한 개를 샀어요.', 'She bought one in total.'],
            ['모두 두 개를 샀어요.', 'She bought two in total.'],
            ['모두 네 개를 샀어요.', 'She bought four in total.']
          ],
          a: 1,
          at: [3]
        }
      ]
    },

    // 5. A1 - Bookstore afternoon
    {
      id: 'bookstore_visit',
      level: 'A1',
      en: 'Neighborhood Bookstore',
      ko: '동네 작은 서점',
      cast: [['Clerk', '서점 직원'], ['Doyun', '도윤']],
      lines: [
        [1, '안녕하세요. 한국 동화책 코너는 어디에 있어요?', 'Hello. Where is the Korean fairy tale book section?', '안녕하세요=hello=안녕하세요;한국=Korea=한국;동화책=fairy tale book=동화책;코너는=section=코너;어디에=where=어디;있어요=is=있어요'],
        [0, '안쪽 나무 책장 옆에 있어요.', 'It is next to the wooden bookshelf inside.', '안쪽=inside=안쪽;나무=wood=나무;책장=bookshelf=책장;옆에=next to=옆;있어요=is=있어요'],
        [1, '그림이 예쁜 책이 정말 많네요.', 'There are really many books with pretty illustrations.', '그림이=illustrations=그림;예쁜=pretty=예뻐요;책이=books=책;정말=really=정말;많네요=are many indeed=많아요'],
        [0, '이 책은 쉬운 단어로 쓰여서 인기가 많아요.', 'This book is popular because it is written in easy words.', '이=this=이;책은=book=책;쉬운=easy=쉽다;단어로=with words=단어;쓰여서=because written=쓰다;인기가=popularity=인기;많아요=is high=많아요'],
        [1, '좋아요, 이 책하고 예쁜 책갈피 하나 살게요.', 'Great, I will buy this book and one pretty bookmark.', '좋아요=great=좋아요;이=this=이;책하고=book and=책;예쁜=pretty=예뻐요;책갈피=bookmark=책갈피;하나=one=하나;살게요=I will buy=사요'],
        [0, '예쁜 종이 봉투에 담아 드릴게요.', 'I will put them in a pretty paper bag for you.', '예쁜=pretty=예뻐요;종이=paper=종이;봉투에=in bag=봉투;담아=pack=담다;드릴게요=I will do for you=드리다']
      ],
      qs: [
        {
          q: '동화책 코너는 어디에 있어요?',
          en: 'Where is the fairy tale section?',
          o: [
            ['창문 앞 의자 아래에 있어요.', 'It is under the chair by the window.'],
            ['안쪽 나무 책장 옆에 있어요.', 'It is next to the wooden bookshelf inside.'],
            ['서점 밖 계단 위에 있어요.', 'It is on the stairs outside the bookstore.']
          ],
          a: 1,
          at: [1]
        },
        {
          q: '도윤이는 무엇을 샀어요?',
          en: 'What did Doyun buy?',
          o: [
            ['동화책과 책갈피를 샀어요.', 'He bought a fairy tale book and a bookmark.'],
            ['한국어 사전과 공책을 샀어요.', 'He bought a Korean dictionary and a notebook.'],
            ['지도와 연필을 샀어요.', 'He bought a map and a pencil.']
          ],
          a: 0,
          at: [4]
        }
      ]
    },

    // 6. A1+ - Train trip to Busan
    {
      id: 'train_trip',
      level: 'A1+',
      en: 'Train Trip to the Coast',
      ko: '바다로 가는 기차 여행',
      cast: [['Narrator', '해설'], ['Hana', '하나']],
      lines: [
        [0, '토요일 아침에 하나는 고속 열차를 탔어요.', 'On Saturday morning, Hana boarded a high-speed train.', '토요일=Saturday=토요일;아침에=in the morning=아침;하나는=Hana=하나;고속=high-speed=고속;열차를=train=열차;탔어요=boarded=타다'],
        [1, '기차 안에서 삶은 달걀과 식혜를 먹는 게 즐거워요.', 'Eating boiled eggs and sweet rice punch on the train is fun.', '기차=train=기차;안에서=inside=안;삶은=boiled=삶다;달걀과=eggs and=달걀;식혜를=rice punch=식혜;먹는=eating=먹어요;게=thing=것;즐거워요=is enjoyable=즐겁다'],
        [0, '창밖으로 푸른 산과 넓은 들판이 지나가요.', 'Outside the window, green mountains and wide fields pass by.', '창밖으로=out the window=창밖;푸른=green, blue=푸르다;산과=mountains and=산;넓은=wide=넓어요;들판이=fields=들판;지나가요=pass by=지나가다'],
        [1, '두 시간쯤 지나니까 바다 냄새가 나는 것 같아요.', 'After about two hours, it feels like I can smell the sea.', '두=two=둘;시간쯤=about hours=시간;지나니까=since passing=지나다;바다=sea=바다;냄새가=smell=냄새;나는=coming out=나다;것=thing=것;같아요=seems=같다'],
        [0, '드디어 역에 도착해서 해운대 쪽으로 걸어갔어요.', 'Finally arriving at the station, she walked toward Haeundae.', '드디어=finally=드디어;역에=at station=역;도착해서=arrive and=도착하다;해운대=Haeundae=해운대;쪽으로=toward=쪽;걸어갔어요=walked=걸어가다'],
        [1, '시원한 파도 소리를 들으니까 여행 온 기분이 나요.', 'Hearing the cool sound of waves makes it feel like a trip.', '시원한=cool=시원해요;파도=wave=파도;소리를=sound=소리;들으니까=since hearing=듣다;여행=trip=여행;온=came=와요;기분이=feeling=기분;나요=arises=나다']
      ],
      qs: [
        {
          q: '하나는 기차 안에서 무엇을 먹었어요?',
          en: 'What did Hana eat on the train?',
          o: [
            ['김밥과 따뜻한 국수를 먹었어요.', 'She ate gimbap and warm noodles.'],
            ['삶은 달걀과 식혜를 먹었어요.', 'She ate boiled eggs and sikhye.'],
            ['사과와 치즈 샌드위치를 먹었어요.', 'She ate an apple and a cheese sandwich.']
          ],
          a: 1,
          at: [1]
        },
        {
          q: '기차는 바다까지 얼마나 걸렸어요?',
          en: 'How long did the train take to reach the sea?',
          o: [
            ['약 삼십 분쯤 걸렸어요.', 'It took about thirty minutes.'],
            ['약 두 시간쯤 걸렸어요.', 'It took about two hours.'],
            ['약 다섯 시간쯤 걸렸어요.', 'It took about five hours.']
          ],
          a: 1,
          at: [3]
        }
      ]
    },

    // 7. A1+ - Autumn leaves
    {
      id: 'autumn_leaves',
      level: 'A1+',
      en: 'Autumn Maple Walk',
      ko: '가을 단풍 산책',
      cast: [['Jun', '준'], ['Yuna', '유나']],
      lines: [
        [0, '산책로 양쪽에 빨간 단풍잎이 가득 떨어져 있어요.', 'Red maple leaves have fallen all along both sides of the trail.', '산책로=walking trail=산책로;양쪽에=on both sides=양쪽;빨간=red=빨갛다;단풍잎이=maple leaves=단풍잎;가득=full=가득;떨어져=fallen=떨어지다;있어요=are=있어요'],
        [1, '노란 은행나무도 햇빛을 받아서 황금색으로 빛나요.', 'The yellow ginkgo trees also shine golden in the sunlight.', '노란=yellow=노랗다;은행나무도=ginkgo trees too=은행나무;햇빛을=sunlight=햇빛;받아서=receive and=받다;황금색으로=in gold=황금색;빛나요=shine=빛나다'],
        [0, '바람이 불 때마다 나뭇잎이 춤추듯 내려와요.', 'Every time the wind blows, leaves float down as if dancing.', '바람이=wind=바람;불=blow=불다;때마다=every time=때마다;나뭇잎이=tree leaves=나뭇잎;춤추듯=like dancing=춤추다;내려와요=come down=내려오다'],
        [1, '예쁜 단풍잎을 몇 장 주워서 책 사이에 끼울래요.', 'I want to pick up a few pretty maple leaves and press them in a book.', '예쁜=pretty=예뻐요;단풍잎을=maple leaves=단풍잎;몇=a few=몇;장=sheets=장;주워서=pick up and=줍다;책=book=책;사이에=between=사이;끼울래요=want to insert=끼우다'],
        [0, '내년에 책을 펼치면 오늘 생각이 날 거예요.', 'When you open the book next year, you will remember today.', '내년에=next year=내년;책을=book=책;펼치면=if you open=펼치다;오늘=today=오늘;생각이=thought=생각;날=come up=나다;거예요=will=거예요'],
        [1, '내려가는 길에 따뜻한 군밤도 같이 사 먹어요.', 'On the way down, let us buy and eat warm roasted chestnuts too.', '내려가는=going down=내려가다;길에=on the way=길;따뜻한=warm=따뜻해요;군밤도=roasted chestnuts too=군밤;같이=together=같이;사=buy=사요;먹어요=eat=먹어요']
      ],
      qs: [
        {
          q: '유나는 주운 단풍잎을 어디에 끼우려고 해요?',
          en: 'Where does Yuna plan to put the maple leaves she picked up?',
          o: [
            ['지갑 안쪽에 넣으려고 해요.', 'She plans to put them inside her wallet.'],
            ['책 사이에 끼우려고 해요.', 'She plans to press them between book pages.'],
            ['모자 위에 붙이려고 해요.', 'She plans to stick them on her hat.']
          ],
          a: 1,
          at: [3]
        },
        {
          q: '두 사람은 내려가는 길에 무엇을 사 먹기로 했어요?',
          en: 'What did the two decide to buy and eat on the way down?',
          o: [
            ['시원한 아이스크림을 사 먹기로 했어요.', 'They decided to buy and eat cool ice cream.'],
            ['따뜻한 군밤을 사 먹기로 했어요.', 'They decided to buy and eat warm roasted chestnuts.'],
            ['매운 김밥을 사 먹기로 했어요.', 'They decided to buy and eat spicy gimbap.']
          ],
          a: 1,
          at: [5]
        }
      ]
    },

    // 8. A1+ - Cherry blossom picnic
    {
      id: 'cherry_blossom',
      level: 'A1+',
      en: 'Cherry Blossom Picnic',
      ko: '봄날의 벚꽃 소풍',
      cast: [['Narrator', '해설'], ['Sora', '소라']],
      lines: [
        [0, '사월이 되자 강변을 따라 연분홍 벚꽃이 활짝 피었어요.', 'When April arrived, pale pink cherry blossoms bloomed wide along the river.', '사월이=April=사월;되자=as soon as it became=되다;강변을=riverside=강변;따라=along=따라;연분홍=pale pink=연분홍;벚꽃이=cherry blossoms=벚꽃;활짝=wide open=활짝;피었어요=bloomed=피다'],
        [1, '우리는 큰 돗자리를 펴고 나무 아래에 앉았어요.', 'We spread out a big picnic mat and sat under a tree.', '우리는=we=우리;큰=big=커요;돗자리를=picnic mat=돗자리;펴고=spread and=펴다;나무=tree=나무;아래에=under=아래;앉았어요=sat=앉아요'],
        [0, '도시락에는 김밥과 딸기가 가지런히 담겨 있었어요.', 'In the lunchbox, gimbap and strawberries were neatly packed.', '도시락에는=in the lunchbox=도시락;김밥과=gimbap and=김밥;딸기가=strawberries=딸기;가지런히=neatly=가지런하다;담겨=packed=담기다;있었어요=were=있었어요'],
        [1, '꽃잎이 도시락 위로 살포시 떨어지니까 그림 같아요.', 'Because petals fall softly onto the lunchbox, it looks like a painting.', '꽃잎이=flower petals=꽃잎;도시락=lunchbox=도시락;위로=onto=위;살포시=softly=살포시;떨어지니까=because falling=떨어지다;그림=painting=그림;같아요=is like=같다'],
        [0, '주변 가족들도 웃으면서 봄을 즐기고 있어요.', 'Nearby families are also smiling and enjoying spring.', '주변=nearby=주변;가족들도=families too=가족;웃으면서=while smiling=웃다;봄을=spring=봄;즐기고=enjoying=즐기다;있어요=are=있어요'],
        [1, '해가 지기 전에 단체 사진도 한 장 남기자요.', 'Before the sun sets, let us take a group photo too.', '해가=sun=해;지기=setting=지다;전에=before=전;단체=group=단체;사진도=photo too=사진;한=one=하나;장=sheet=장;남기자요=let us leave=남기다']
      ],
      qs: [
        {
          q: '벚꽃은 언제 강변에 피었어요?',
          en: 'When did the cherry blossoms bloom along the river?',
          o: [
            ['시월에 벚꽃이 피었어요.', 'They bloomed in October.'],
            ['사월에 벚꽃이 피었어요.', 'They bloomed in April.'],
            ['일월에 벚꽃이 피었어요.', 'They bloomed in January.']
          ],
          a: 1,
          at: [0]
        },
        {
          q: '도시락 안에는 무엇이 들어 있었어요?',
          en: 'What was inside the lunchbox?',
          o: [
            ['김밥과 딸기가 들어 있었어요.', 'Gimbap and strawberries were inside.'],
            ['라면과 만두가 들어 있었어요.', 'Ramyeon and dumplings were inside.'],
            ['불고기와 수박이 들어 있었어요.', 'Bulgogi and watermelon were inside.']
          ],
          a: 0,
          at: [2]
        }
      ]
    },

    // 9. A1+ - Cooking kimchi pancake
    {
      id: 'making_kimchijeon',
      level: 'A1+',
      en: 'Making Kimchi Pancake',
      ko: '김치전 부치기',
      cast: [['Grandma', '할머니'], ['Leo', '레오']],
      lines: [
        [0, '오늘은 잘 익은 김치로 바삭한 김치전을 만들 거예요.', 'Today we will make crispy kimchi pancakes with well-fermented kimchi.', '오늘은=today=오늘;잘=well=잘;익은=ripened=익다;김치로=with kimchi=김치;바삭한=crispy=바삭하다;김치전을=kimchi pancake=김치전;만들=make=만들다;거예요=will=거예요'],
        [1, '밀가루 반죽에 김치 국물을 조금 넣어야 색이 예쁘죠?', 'We should put a little kimchi juice in the flour batter so the color is pretty, right?', '밀가루=flour=밀가루;반죽에=in batter=반죽;김치=kimchi=김치;국물을=broth, juice=국물;조금=a little=조금;넣어야=must put=넣다;색이=color=색;예쁘죠=is pretty right=예뻐요'],
        [0, '맞아요. 프라이팬에 기름을 넉넉히 두르고 구워 보세요.', 'Right. Coat the frying pan generously with oil and try frying it.', '맞아요=right=맞아요;프라이팬에=in frying pan=프라이팬;기름을=oil=기름;넉넉히=generously=넉넉하다;두르고=coat and=두르다;구워=fry=굽다;보세요=try=보다'],
        [1, '치익 하는 소리가 나면서 고소한 냄새가 퍼져요!', 'With a sizzling sound, a savory smell spreads!', '치익=sizzle=치익;하는=making=하다;소리가=sound=소리;나면서=while coming=나다;고소한=savory=고소하다;냄새가=smell=냄새;퍼져요=spreads=퍼지다'],
        [0, '가장자리가 노릇노릇해지면 뒤집을 시간이에요.', 'When the edges turn golden brown, it is time to flip it.', '가장자리가=edges=가장자리;노릇노릇해지면=when golden brown=노릇노릇하다;뒤집을=to flip=뒤집다;시간이에요=is time=시간'],
        [1, '하나, 둘, 셋! 와, 찢어지지 않고 예쁘게 뒤집혔어요.', 'One, two, three! Wow, it flipped prettily without tearing.', '하나=one=하나;둘=two=둘;셋=three=셋;와=wow=와;찢어지지=tear=찢어지다;않고=not and=않다;예쁘게=prettily=예뻐요;뒤집혔어요=got flipped=뒤집히다']
      ],
      qs: [
        {
          q: '왜 반죽에 김치 국물을 조금 넣어요?',
          en: 'Why do they add a little kimchi juice to the batter?',
          o: [
            ['색이 예쁘게 나오기 때문이에요.', 'Because the color comes out pretty.'],
            ['반죽이 차갑게 식기 때문이에요.', 'Because the batter cools down cold.'],
            ['프라이팬을 씻기 쉽기 때문이에요.', 'Because it makes the pan easy to wash.']
          ],
          a: 0,
          at: [1]
        },
        {
          q: '언제 김치전을 뒤집어야 해요?',
          en: 'When should you flip the kimchi pancake?',
          o: [
            ['반죽을 붓자마자 바로 뒤집어요.', 'Flip it right as soon as you pour the batter.'],
            ['가장자리가 노릇노릇해지면 뒤집어요.', 'Flip it when the edges turn golden brown.'],
            ['다 식은 다음에 천천히 뒤집어요.', 'Flip it slowly after it completely cools.']
          ],
          a: 1,
          at: [4]
        }
      ]
    },

    // 10. A1+ - Festival prep
    {
      id: 'festival_prep',
      level: 'A1+',
      en: 'Preparing the Village Festival',
      ko: '마을 축제 준비',
      cast: [['Mayor', '이장님'], ['Shelly', '셸리']],
      lines: [
        [0, '이번 주 토요일 저녁에 마을 광장에서 작은 축제가 열려요.', 'This Saturday evening, a small festival will be held at the village plaza.', '이번=this=이번;주=week=주;토요일=Saturday=토요일;저녁에=in the evening=저녁;마을=village=마을;광장에서=at the plaza=광장;작은=small=작아요;축제가=festival=축제;열려요=opens=열리다'],
        [1, '제가 도울 수 있는 일이 있으면 꼭 말씀해 주세요.', 'If there is anything I can help with, please be sure to tell me.', '제가=I=저;도울=help=돕다;수=way=수;있는=existing=있다;일이=work=일;있으면=if there is=있어요;꼭=surely=꼭;말씀해=tell=말하다;주세요=please=주세요'],
        [0, '고마워요. 안내 표지판에 한국어와 영어를 같이 적어 줄래요?', 'Thank you. Would you write both Korean and English on the guide signs?', '고마워요=thank you=고마워요;안내=guide=안내;표지판에=on signposts=표지판;한국어와=Korean and=한국어;영어를=English=영어;같이=together=같이;적어=write=적다;줄래요=would you=주다'],
        [1, '네, 먹거리 부스하고 무대 위치도 크게 표시할게요.', 'Yes, I will mark the food booths and stage location clearly too.', '네=yes=네;먹거리=food=먹거리;부스하고=booths and=부스;무대=stage=무대;위치도=location too=위치;크게=largely=크다;표시할게요=I will mark=표시하다'],
        [0, '아이들이 길을 잃지 않게 굵은 글씨로 쓰면 좋겠어요.', 'It would be good to write in bold letters so children do not get lost.', '아이들이=children=아이;길을=way=길;잃지=lose=잃다;않게=so not=않다;굵은=thick, bold=굵다;글씨로=with letters=글씨;쓰면=if write=쓰다;좋겠어요=would be good=좋아요'],
        [1, '알겠어요. 다 마친 뒤에 등불 줄도 같이 달아요.', 'Got it. After finishing, let us hang the lantern strings together too.', '알겠어요=got it=알겠어요;다=all=다;마친=finished=마치다;뒤에=after=뒤;등불=lantern=등불;줄도=strings too=줄;같이=together=같이;달아요=hang=달다']
      ],
      qs: [
        {
          q: '마을 축제는 언제 어디에서 열려요?',
          en: 'When and where is the village festival held?',
          o: [
            ['이번 주 토요일 저녁에 마을 광장에서 열려요.', 'It is held this Saturday evening at the village plaza.'],
            ['다음 주 일요일 아침에 학교 운동장에서 열려요.', 'It is held next Sunday morning at the school field.'],
            ['이번 주 금요일 낮에 기차역 앞에서 열려요.', 'It is held this Friday noon in front of the train station.']
          ],
          a: 0,
          at: [0]
        },
        {
          q: '셸리는 안내 표지판을 어떻게 쓰기로 했어요?',
          en: 'How did Shelly agree to write the guide signs?',
          o: [
            ['한국어만 작게 쓰기로 했어요.', 'She decided to write only Korean in small letters.'],
            ['한국어와 영어를 굵은 글씨로 같이 쓰기로 했어요.', 'She decided to write both Korean and English in bold letters.'],
            ['그림만 그리고 글씨는 안 쓰기로 했어요.', 'She decided to draw only pictures and write no words.']
          ],
          a: 1,
          at: [2, 3, 4]
        }
      ]
    },

    // 11. A1+ - Night market
    {
      id: 'night_market',
      level: 'A1+',
      en: 'Buzzing Night Market',
      ko: '불빛 가득한 야시장',
      cast: [['Narrator', '해설'], ['Mina', '미나']],
      lines: [
        [0, '해가 지자 항구 옆 야시장에 노란 전구가 하나둘 켜졌어요.', 'As the sun set, yellow bulbs turned on one by one at the night market by the harbor.', '해가=sun=해;지자=as it set=지다;항구=harbor=항구;옆=next to=옆;야시장에=at night market=야시장;노란=yellow=노랗다;전구가=bulbs=전구;하나둘=one by one=하나둘;켜졌어요=turned on=켜지다'],
        [1, '여기저기서 맛있는 냄새가 나서 배가 고파져요.', 'Delicious smells come from everywhere, making me hungry.', '여기저기서=from here and there=여기저기;맛있는=delicious=맛있어요;냄새가=smell=냄새;나서=because coming=나다;배가=stomach=배;고파져요=gets hungry=고프다'],
        [0, '첫 번째 트럭에서는 바삭한 새우튀김을 팔고 있어요.', 'The first truck is selling crispy fried shrimp.', '첫=first=첫;번째=order=번째;트럭에서는=at the truck=트럭;바삭한=crispy=바삭하다;새우튀김을=fried shrimp=새우튀김;팔고=selling=팔다;있어요=is=있어요'],
        [1, '음료도 필요하니까 시원한 망고 주스도 하나 살래요.', 'I need a drink too, so I want to buy one cool mango juice as well.', '음료도=drink too=음료;필요하니까=since needed=필요하다;시원한=cool=시원해요;망고=mango=망고;주스도=juice too=주스;하나=one=하나;살래요=want to buy=사요'],
        [0, '광장 한쪽에서는 젊은 가수가 기타를 치며 노래를 불렀어요.', 'On one side of the plaza, a young singer played guitar and sang.', '광장=plaza=광장;한쪽에서는=on one side=한쪽;젊은=young=젊다;가수가=singer=가수;기타를=guitar=기타;치며=while playing=치다;노래를=song=노래;불렀어요=sang=부르다'],
        [1, '밤바다 바람을 맞으면서 음악을 들으니까 정말 행복해요.', 'Listening to music while feeling the night sea breeze makes me really happy.', '밤바다=night sea=밤바다;바람을=wind=바람;맞으면서=while meeting=맞다;음악을=music=음악;들으니까=since listening=듣다;정말=really=정말;행복해요=is happy=행복하다']
      ],
      qs: [
        {
          q: '첫 번째 트럭에서는 무엇을 팔고 있어요?',
          en: 'What is the first truck selling?',
          o: [
            ['뜨거운 어묵탕을 팔고 있어요.', 'It is selling hot fish cake soup.'],
            ['바삭한 새우튀김을 팔고 있어요.', 'It is selling crispy fried shrimp.'],
            ['달콤한 와플을 팔고 있어요.', 'It is selling sweet waffles.']
          ],
          a: 1,
          at: [2]
        },
        {
          q: '광장 한쪽에서는 무슨 일이 일어나고 있어요?',
          en: 'What is happening on one side of the plaza?',
          o: [
            ['젊은 가수가 기타를 치며 노래하고 있어요.', 'A young singer is playing guitar and singing.'],
            ['아이들이 줄넘기를 하며 놀고 있어요.', 'Children are playing jump rope.'],
            ['상인들이 가게 문을 닫고 있어요.', 'Merchants are closing their shops.']
          ],
          a: 0,
          at: [4]
        }
      ]
    },

    // 12. A2 - Korean folklore: The Rabbit and the Turtle
    {
      id: 'folklore_turtle',
      level: 'A2',
      en: 'Folklore: The Wise Rabbit',
      ko: '전래 동화: 토끼와 자라',
      cast: [['Narrator', '해설'], ['Rabbit', '토끼']],
      lines: [
        [0, '옛날 깊은 바닷속 용궁의 용왕님이 병이 나고 말았어요.', 'Long ago, the Dragon King of the deep-sea Dragon Palace fell ill.', '옛날=old days=옛날;깊은=deep=깊다;바닷속=inside the sea=바닷속;용궁의=of Dragon Palace=용궁;용왕님이=Dragon King=용왕;병이=illness=병;나고=arose=나다;말았어요=ended up=말다'],
        [0, '의사는 토끼의 간을 먹어야 나을 수 있다고 말했어요.', 'The doctor said he could only recover by eating a rabbit\'s liver.', '의사는=doctor=의사;토끼의=of rabbit=토끼;간을=liver=간;먹어야=must eat=먹어요;나을=recover=낫다;수=way=수;있다고=that can=있다;말했어요=said=말하다'],
        [0, '그래서 충성스러운 자라가 육지로 올라와 토끼를 데려갔어요.', 'So a loyal soft-shell turtle went up to land and brought the rabbit.', '그래서=so=그래서;충성스러운=loyal=충성스럽다;자라가=turtle=자라;육지로=to land=육지;올라와=came up=올라오다;토끼를=rabbit=토끼;데려갔어요=took=데려가다'],
        [1, '용궁에 도착해 보니 분위기가 심상치 않아서 토끼가 꾀를 냈어요.', 'Arriving at the Dragon Palace, the mood felt unusual, so the rabbit came up with a clever trick.', '용궁에=at Dragon Palace=용궁;도착해=arrive=도착하다;보니=saw=보다;분위기가=atmosphere=분위기;심상치=ordinary=심상하다;않아서=because not=않다;토끼가=rabbit=토끼;꾀를=trick, wit=꾀;냈어요=made=내다'],
        [1, '제 간은 너무 소중해서 평소에는 바위 밑에 숨겨 두고 다녀요.', 'My liver is so precious that I usually keep it hidden under a rock when I go around.', '제=my=저;간은=liver=간;너무=too, so=너무;소중해서=because precious=소중하다;평소에는=usually=평소;바위=rock=바위;밑에=under=밑;숨겨=hide=숨기다;두고=leave=두다;다녀요=go around=다니다'],
        [0, '그 말을 믿은 용왕님은 토끼를 다시 육지로 돌려보냈어요.', 'Believing those words, the Dragon King sent the rabbit back to land.', '그=those=그;말을=words=말;믿은=believed=믿다;용왕님은=Dragon King=용왕;토끼를=rabbit=토끼;다시=again=다시;육지로=to land=육지;돌려보냈어요=sent back=돌려보내다'],
        [1, '지혜 덕분에 위기를 넘긴 토끼는 숲속으로 무사히 돌아갔어요.', 'Thanks to its wisdom, the rabbit escaped danger and returned safely to the forest.', '지혜=wisdom=지혜;덕분에=thanks to=덕분;위기를=crisis=위기;넘긴=overcame=넘기다;토끼는=rabbit=토끼;숲속으로=into forest=숲속;무사히=safely=무사하다;돌아갔어요=returned=돌아가다']
      ],
      qs: [
        {
          q: '자라는 왜 토끼를 용궁으로 데려갔어요?',
          en: 'Why did the turtle bring the rabbit to the Dragon Palace?',
          o: [
            ['용왕님의 생일 잔치에 초대하려고 데려갔어요.', 'He brought him to invite him to the Dragon King\'s birthday party.'],
            ['아픈 용왕님을 낫게 할 토끼의 간이 필요해서 데려갔어요.', 'He brought him because they needed the rabbit\'s liver to heal the sick Dragon King.'],
            ['바닷속 구경을 시켜 주려고 데려갔어요.', 'He brought him to show him around under the sea.']
          ],
          a: 1,
          at: [0, 1, 2]
        },
        {
          q: '토끼는 어떻게 위기를 벗어났어요?',
          en: 'How did the rabbit escape the crisis?',
          o: [
            ['간을 육지 바위 밑에 두고 왔다고 꾀를 냈어요.', 'He tricked them by saying he left his liver under a rock on land.'],
            ['자라보다 훨씬 빠르게 헤엄쳐서 도망갔어요.', 'He swam much faster than the turtle and ran away.'],
            ['용왕님에게 약초를 선물하고 용서를 빌었어요.', 'He gifted medicinal herbs to the Dragon King and begged forgiveness.']
          ],
          a: 0,
          at: [3, 4, 5]
        }
      ]
    },

    // 13. A2 - Hanok stay
    {
      id: 'hanok_stay',
      level: 'A2',
      en: 'A Night in a Hanok',
      ko: '전주 한옥에서의 하룻밤',
      cast: [['Host', '주인'], ['Anna', '안나']],
      lines: [
        [0, '한옥 마당에 들어서는 순간 은은한 소나무 향기가 반겨 줘요.', 'The moment you step into the hanok courtyard, a subtle pine scent welcomes you.', '한옥=hanok=한옥;마당에=courtyard=마당;들어서는=stepping in=들어서다;순간=moment=순간;은은한=subtle=은은하다;소나무=pine tree=소나무;향기가=scent=향기;반겨=welcome=반갑다;줘요=gives=주다'],
        [1, '처마 끝이 하늘을 향해 부드럽게 올라간 모습이 인상적이에요.', 'The way the eaves curve gently upward toward the sky is impressive.', '처마=eaves=처마;끝이=ends=끝;하늘을=sky=하늘;향해=toward=향하다;부드럽게=gently=부드럽다;올라간=curved up=올라가다;모습이=appearance=모습;인상적이에요=is impressive=인상적이다'],
        [0, '온돌방은 바닥에서 따뜻한 열기가 올라와서 겨울에도 포근해요.', 'In an ondol room, warmth rises from the floor, so it is cozy even in winter.', '온돌방은=ondol room=온돌방;바닥에서=from floor=바닥;따뜻한=warm=따뜻해요;열기가=heat=열기;올라와서=rises up and=올라오다;겨울에도=in winter too=겨울;포근해요=is cozy=포근하다'],
        [1, '밤이 되니까 한지 창문으로 달빛이 은은하게 스며들어요.', 'As night falls, moonlight seeps softly through the hanji paper windows.', '밤이=night=밤;되니까=since becoming=되다;한지=hanji paper=한지;창문으로=through window=창문;달빛이=moonlight=달빛;은은하게=softly=은은하다;스며들어요=seeps in=스며들다'],
        [0, '아침에는 대청마루에 앉아 따뜻한 차 한 잔 드세요.', 'In the morning, sit on the wooden hall and have a cup of warm tea.', '아침에는=in the morning=아침;대청마루에=on wooden hall=대청마루;앉아=sit=앉아요;따뜻한=warm=따뜻해요;차=tea=차;한=one=하나;잔=cup=잔;드세요=please drink=먹어요'],
        [1, '도시의 바쁜 소음을 잊고 온전히 쉴 수 있었던 밤이었어요.', 'It was a night where I could forget the city\'s busy noise and rest completely.', '도시의=of city=도시;바쁜=busy=바쁘다;소음을=noise=소음;잊고=forget and=잊다;온전히=completely=온전하다;쉴=rest=쉬다;수=way=수;있었던=could=있다;밤이었어요=was night=밤']
      ],
      qs: [
        {
          q: '온돌방이 겨울에도 포근한 이유는 무엇이에요?',
          en: 'Why is an ondol room cozy even in winter?',
          o: [
            ['창문이 아주 작아서 바람이 안 들어오기 때문이에요.', 'Because the windows are very small so no wind enters.'],
            ['바닥에서 따뜻한 열기가 올라오기 때문이에요.', 'Because warm heat rises up from the floor.'],
            ['천장에 두꺼운 이불이 걸려 있기 때문이에요.', 'Because thick blankets are hung on the ceiling.']
          ],
          a: 1,
          at: [2]
        },
        {
          q: '안나는 밤에 한지 창문으로 무엇을 보았어요?',
          en: 'What did Anna see through the hanji window at night?',
          o: [
            ['은은하게 스며드는 달빛을 보았어요.', 'She saw moonlight seeping softly in.'],
            ['화려한 자동차 불빛을 보았어요.', 'She saw bright car headlights.'],
            ['세차게 내리는 빗줄기를 보았어요.', 'She saw heavy falling rain.']
          ],
          a: 0,
          at: [3]
        }
      ]
    },

    // 14. A2 - Temple bell at dawn
    {
      id: 'temple_bell',
      level: 'A2',
      en: 'Dawn at the Mountain Temple',
      ko: '산사의 새벽 종소리',
      cast: [['Narrator', '해설'], ['Monk', '스님']],
      lines: [
        [0, '안개가 자욱하게 낀 새벽 다섯 시, 산사 마당이 조용히 깨어나요.', 'At five a.m. in thick mist, the mountain temple courtyard quietly wakes up.', '안개가=mist, fog=안개;자욱하게=thickly=자욱하다;낀=settled=끼다;새벽=dawn=새벽;다섯=five=다섯;시=o\'clock=시;산사=mountain temple=산사;마당이=courtyard=마당;조용히=quietly=조용하다;깨어나요=wakes up=깨어나다'],
        [0, '커다란 범종이 울리자 묵직한 소리가 산 전체로 퍼져 나가요.', 'As the great temple bell rings, a deep resonant sound spreads across the whole mountain.', '커다란=huge=커다랗다;범종이=temple bell=범종;울리자=as it rings=울리다;묵직한=heavy, deep=묵직하다;소리가=sound=소리;산=mountain=산;전체로=to whole=전체;퍼져=spread=퍼지다;나가요=goes out=나가다'],
        [1, '마음을 비우고 호흡에 집중하면 복잡한 생각이 가라앉아요.', 'If you empty your mind and focus on breathing, tangled thoughts settle down.', '마음을=mind=마음;비우고=empty and=비우다;호흡에=on breathing=호흡;집중하면=if focus=집중하다;복잡한=complicated=복잡하다;생각이=thoughts=생각;가라앉아요=sink, settle=가라앉다'],
        [0, '돌계단을 따라 걷다 보니 맑은 약수터가 나타났어요.', 'Walking along the stone stairs, a clear mineral spring appeared.', '돌계단을=stone stairs=돌계단;따라=along=따라;걷다=walk=걷다;보니=saw=보다;맑은=clear=맑다;약수터가=mineral spring=약수터;나타났어요=appeared=나타나다'],
        [0, '차가운 약수를 한 모금 마시니 정신이 번쩍 들었어요.', 'Drinking a sip of cold spring water, my mind felt wide awake.', '차가운=cold=차갑다;약수를=spring water=약수;한=one=하나;모금=sip=모금;마시니=as I drank=마셔요;정신이=mind, spirit=정신;번쩍=brightly=번쩍;들었어요=rose=들다'],
        [1, '잠시 멈춰 서는 시간도 우리 삶에 꼭 필요한 쉼표예요.', 'A moment to pause is also a comma our life truly needs.', '잠시=briefly=잠시;멈춰=stop=멈추다;서는=standing=서다;시간도=time too=시간;우리=our=우리;삶에=in life=삶;꼭=surely=꼭;필요한=needed=필요하다;쉼표예요=is comma=쉼표']
      ],
      qs: [
        {
          q: '산사의 범종은 언제 울렸어요?',
          en: 'When did the temple bell ring?',
          o: [
            ['해가 중천에 뜬 낮 열두 시에 울렸어요.', 'It rang at twelve noon when the sun was high.'],
            ['안개가 낀 새벽 다섯 시에 울렸어요.', 'It rang at five a.m. in the mist.'],
            ['별이 가득한 밤 열한 시에 울렸어요.', 'It rang at eleven p.m. under the stars.']
          ],
          a: 1,
          at: [0, 1]
        },
        {
          q: '스님은 무엇을 우리 삶에 필요한 쉼표라고 했어요?',
          en: 'What did the monk call a necessary comma in our lives?',
          o: [
            ['잠시 멈춰 서서 쉬는 시간이에요.', 'The time to pause and rest briefly.'],
            ['매일 빠르게 달리는 연습이에요.', 'Practice running fast every day.'],
            ['새벽마다 등산을 하는 습관이에요.', 'The habit of hiking every dawn.']
          ],
          a: 0,
          at: [5]
        }
      ]
    },

    // 15. A2 - Island divers (Haenyeo)
    {
      id: 'island_haenyeo',
      level: 'A2',
      en: 'Songs of the Sea Divers',
      ko: '바다를 지키는 해녀 이야기',
      cast: [['Narrator', '해설'], ['Haenyeo', '해녀']],
      lines: [
        [0, '이른 아침부터 검은 잠수복을 입은 해녀들이 바다로 들어가요.', 'From early morning, haenyeo wearing black wetsuits enter the sea.', '이른=early=이르다;아침부터=from morning=아침;검은=black=검다;잠수복을=wetsuit=잠수복;입은=wearing=입다;해녀들이=haenyeo=해녀;바다로=into sea=바다;들어가요=enter=들어가다'],
        [0, '기계 장치 없이 오직 자신의 숨만으로 깊은 물속을 헤엄쳐요.', 'Without mechanical gear, they swim underwater using only their own breath.', '기계=machine=기계;장치=gear=장치;없이=without=없다;오직=only=오직;자신의=own=자신;숨만으로=with breath only=숨;깊은=deep=깊다;물속을=underwater=물속;헤엄쳐요=swim=헤엄치다'],
        [1, '물 위로 올라올 때 내쉬는 숨비소리는 바다와 나누는 인사예요.', 'The sumbisori whistle breathed out when surfacing is a greeting shared with the sea.', '물=water=물;위로=up=위;올라올=come up=올라오다;때=when=때;내쉬는=exhaling=내쉬다;숨비소리는=sumbisori whistle=숨비소리;바다와=with sea=바다;나누는=sharing=나누다;인사예요=is greeting=인사'],
        [1, '우리는 욕심부리지 않고 큰 전복이나 소라만 조심스럽게 채취해요.', 'Without being greedy, we carefully harvest only large abalone or conch.', '우리는=we=우리;욕심부리지=be greedy=욕심부리다;않고=not and=않다;큰=big=커요;전복이나=abalone or=전복;소라만=conch only=소라;조심스럽게=carefully=조심스럽다;채취해요=harvest=채취하다'],
        [0, '작은 바다 생물은 다시 자랄 수 있도록 그대로 남겨 두어요.', 'Small sea creatures are left behind so they can grow again.', '작은=small=작아요;바다=sea=바다;생물은=creatures=생물;다시=again=다시;자랄=grow=자라다;수=way=수;있도록=so that=있도록;그대로=as is=그대로;남겨=leave=남기다;두어요=keep=두다'],
        [1, '바다가 건강해야 우리 마을도 오래도록 함께 웃을 수 있어요.', 'Only when the sea is healthy can our village keep smiling together for long.', '바다가=sea=바다;건강해야=must be healthy=건강하다;우리=our=우리;마을도=village too=마을;오래도록=for long=오래도록;함께=together=함께;웃을=smile=웃다;수=way=수;있어요=can=있어요']
      ],
      qs: [
        {
          q: '해녀들은 물속에 들어갈 때 무엇을 사용해요?',
          en: 'What do haenyeo use when going underwater?',
          o: [
            ['산소통과 큰 모터를 사용해요.', 'They use oxygen tanks and large motors.'],
            ['기계 장치 없이 자신의 숨만 사용해요.', 'They use only their own breath without mechanical gear.'],
            ['긴 줄에 매달린 작은 배를 사용해요.', 'They use a small boat tied to a long rope.']
          ],
          a: 1,
          at: [1]
        },
        {
          q: '해녀들이 작은 바다 생물을 남겨 두는 이유는 무엇이에요?',
          en: 'Why do haenyeo leave small sea creatures behind?',
          o: [
            ['다시 자랄 수 있도록 보호하기 위해서예요.', 'To protect them so they can grow again.'],
            ['바구니가 너무 무거워지기 때문이에요.', 'Because their baskets get too heavy.'],
            ['요리할 때 맛이 없기 때문이에요.', 'Because they do not taste good when cooked.']
          ],
          a: 0,
          at: [4, 5]
        }
      ]
    },

    // 16. A2 - Sunrise hike
    {
      id: 'sunrise_hike',
      level: 'A2',
      en: 'Sunrise on Seongsan Peak',
      ko: '성산 일출봉의 해돋이',
      cast: [['Narrator', '해설'], ['Lumi', '루미']],
      lines: [
        [0, '새벽 공기를 가르며 돌길을 따라 정상까지 천천히 올라갔어요.', 'Cutting through the dawn air, we climbed slowly along the stone path to the summit.', '새벽=dawn=새벽;공기를=air=공기;가르며=cutting through=가르다;돌길을=stone path=돌길;따라=along=따라;정상까지=to summit=정상;천천히=slowly=천천히;올라갔어요=climbed up=올라가다'],
        [1, '아직은 어둡지만 동쪽 수평선이 조금씩 붉게 물들고 있어요.', 'It is still dark, yet the eastern horizon is gradually turning red.', '아직은=still=아직;어둡지만=dark but=어둡다;동쪽=east=동쪽;수평선이=horizon=수평선;조금씩=little by little=조금씩;붉게=red=붉어요;물들고=being dyed=물들다;있어요=is=있어요'],
        [0, '전망대에 모인 사람들은 모두 숨을 죽이고 해를 기다렸어요.', 'Everyone gathered at the observatory held their breath and waited for the sun.', '전망대에=at observatory=전망대;모인=gathered=모이다;사람들은=people=사람;모두=all=모두;숨을=breath=숨;죽이고=holding=죽이다;해를=sun=해;기다렸어요=waited=기다리다'],
        [1, '드디어 둥근 해가 바다 위로 떠오르자 여기저기서 감탄사가 터졌어요.', 'Finally, as the round sun rose above the sea, cheers burst out everywhere.', '드디어=finally=드디어;둥근=round=둥글다;해가=sun=해;바다=sea=바다;위로=above=위;떠오르자=as it rose=떠오르다;여기저기서=here and there=여기저기;감탄사가=exclamations=감탄사;터졌어요=burst out=터지다'],
        [0, '황금빛 물결이 바다 전체를 비추면서 새로운 하루가 시작되었어요.', 'As golden waves lit up the entire sea, a brand-new day began.', '황금빛=golden light=황금빛;물결이=waves=물결;바다=sea=바다;전체를=entire=전체;비추면서=shining on=비추다;새로운=new=새롭다;하루가=day=하루;시작되었어요=began=시작되다'],
        [1, '힘들게 올라온 보람이 느껴지는 정말 멋진 아침이에요.', 'It is a truly wonderful morning that makes the tough climb worthwhile.', '힘들게=with effort=힘들다;올라온=climbed up=올라오다;보람이=worth, reward=보람;느껴지는=felt=느껴지다;정말=really=정말;멋진=wonderful=멋지다;아침이에요=is morning=아침']
      ],
      qs: [
        {
          q: '해가 뜨기 직전에 동쪽 수평선은 어떤 색으로 변했어요?',
          en: 'What color did the eastern horizon turn right before sunrise?',
          o: [
            ['조금씩 붉게 물들었어요.', 'It gradually turned red.'],
            ['갑자기 까맣게 변했어요.', 'It suddenly turned pitch black.'],
            ['하얀 눈처럼 변했어요.', 'It turned like white snow.']
          ],
          a: 0,
          at: [1]
        },
        {
          q: '루미는 정상에서 해돋이를 보고 어떤 기분이 들었어요?',
          en: 'How did Lumi feel after watching the sunrise from the summit?',
          o: [
            ['너무 추워서 빨리 내려가고 싶었어요.', 'She felt too cold and wanted to go down quickly.'],
            ['힘들게 올라온 보람이 느껴졌어요.', 'She felt the tough climb was worthwhile.'],
            ['구름이 많아서 아무것도 못 보았어요.', 'She could not see anything because of the clouds.']
          ],
          a: 1,
          at: [5]
        }
      ]
    }
  ];

  root.GRADED_READERS = GRADED_READERS;
})(typeof window !== 'undefined' ? window : globalThis);
