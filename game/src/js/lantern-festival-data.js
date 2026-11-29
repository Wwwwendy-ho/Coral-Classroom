/* ============================================================================
   lantern-festival-data.js — M8 "The Coral Lantern Festival" (등불 축제)
   5-Chapter Storyline + M10 Jeju/Seoul Culture Immersion Packs
   Exposes window.LANTERN_FESTIVAL_CHAPTERS and window.CULTURE_IMMERSION_PACKS
   ============================================================================ */
(function(root){
  'use strict';

  var LANTERN_FESTIVAL_CHAPTERS = [
    {
      id: 'harbor_town',
      chapter: 1,
      region: 'Harbor Town',
      regionKo: '항구 마을',
      ko: '제1장: 종이와 대나무',
      en: 'Chapter 1: Paper and Bamboo',
      npc: { ko: '공방 주인', en: 'Craft Shop Owner' },
      start: 'a',
      nodes: {
        a: {
          t: [
            '등불 축제가 곧 시작돼요. 같이 등불을 만들까요?',
            'The lantern festival starts soon. Shall we make a lantern together?',
            '등불=lantern=등불;축제가=festival=축제;곧=soon=곧;시작돼요=starts=시작되다;같이=together=같이;등불을=lantern=등불;만들까요=shall we make=만들다'
          ],
          c: [
            {
              ko: '네, 한지랑 대나무 좀 주세요.',
              en: 'Yes, please give me some hanji paper and bamboo.',
              w: '네=yes=네;한지랑=hanji paper and=한지;대나무=bamboo=대나무;좀=please, some=좀;주세요=please give me=주세요',
              g: 'best',
              to: 'b',
              also: ['한지랑 대나무 주세요', '네, 같이 만들고 싶어요']
            },
            {
              ko: '네, 등불 만드는 법을 배우고 싶어요.',
              en: 'Yes, I want to learn how to make a lantern.',
              w: '네=yes=네;등불=lantern=등불;만드는=making=만들다;법을=way, method=법;배우고=learn=배우다;싶어요=want to=싶어요',
              g: 'ok',
              to: 'b',
              also: ['배우고 싶어요', '만드는 법 알려 주세요']
            },
            {
              ko: '네, 한지랑 대나무 좀 있어요.',
              en: 'Yes, there is some hanji paper and bamboo.',
              w: '네=yes=네;한지랑=hanji paper and=한지;대나무=bamboo=대나무;좀=some=좀;있어요=there is=있어요',
              g: 'oops',
              hint: '있어요 only says "there is". To ask for materials, use 주세요 (please give me): 네, 한지랑 대나무 좀 주세요.'
            }
          ]
        },
        b: {
          t: [
            '좋아요. 어떤 색 한지로 고르실래요?',
            'Great. Which color hanji paper would you like to choose?',
            '좋아요=great=좋아요;어떤=which=어떤;색=color=색;한지로=with hanji paper=한지;고르실래요=would you like to choose=고르다'
          ],
          c: [
            {
              ko: '따뜻한 주황색으로 고를게요.',
              en: 'I will choose warm orange.',
              w: '따뜻한=warm=따뜻해요;주황색으로=as orange=주황색;고를게요=I will choose=고르다',
              g: 'best',
              to: 'c',
              also: ['주황색으로 할게요', '주황색 한지 주세요']
            },
            {
              ko: '바다 같은 파란색으로 고를게요.',
              en: 'I will choose sea-like blue.',
              w: '바다=sea=바다;같은=like=같다;파란색으로=as blue=파란색;고를게요=I will choose=고르다',
              g: 'ok',
              to: 'c',
              also: ['파란색으로 할게요', '파란색 주세요']
            },
            {
              ko: '따뜻한 주황색으로 고르세요.',
              en: 'Please choose warm orange.',
              w: '따뜻한=warm=따뜻해요;주황색으로=as orange=주황색;고르세요=please choose=고르다',
              g: 'oops',
              hint: '고르세요 tells the owner to choose! To state your own choice, say 고를게요 (I will choose).'
            }
          ]
        },
        c: {
          t: [
            '뼈대가 튼튼해요. 이제 소원을 적을까요?',
            'The frame is sturdy. Shall we write a wish now?',
            '뼈대가=frame=뼈대;튼튼해요=is sturdy=튼튼하다;이제=now=이제;소원을=wish=소원;적을까요=shall we write=적다'
          ],
          c: [
            {
              ko: '네, 작은 붓으로 천천히 쓸게요.',
              en: 'Yes, I will write slowly with a small brush.',
              w: '네=yes=네;작은=small=작아요;붓으로=with a brush=붓;천천히=slowly=천천히;쓸게요=I will write=쓰다',
              g: 'best',
              to: 'end',
              also: ['붓으로 쓸게요', '천천히 적을게요']
            },
            {
              ko: '네, 가족의 건강을 빌고 싶어요.',
              en: 'Yes, I want to wish for my family\'s health.',
              w: '네=yes=네;가족의=of family=가족;건강을=health=건강;빌고=wish=빌다;싶어요=want to=싶어요',
              g: 'ok',
              to: 'end',
              also: ['건강을 빌고 싶어요']
            },
            {
              ko: '네, 작은 붓으로 천천히 쓰세요.',
              en: 'Yes, please write slowly with a small brush.',
              w: '네=yes=네;작은=small=작아요;붓으로=with a brush=붓;천천히=slowly=천천히;쓰세요=please write=쓰다',
              g: 'oops',
              hint: '쓰세요 asks someone else to write. Use 쓸게요 (I will write) for yourself: 네, 작은 붓으로 천천히 쓸게요.'
            }
          ]
        },
        end: {
          t: [
            '정말 멋진 산호 등불이 완성되었어요!',
            'A really wonderful coral lantern is complete!',
            '정말=really=정말;멋진=wonderful=멋지다;산호=coral=산호;등불이=lantern=등불;완성되었어요=was completed=완성되다'
          ],
          end: true
        }
      }
    },

    {
      id: 'story_lagoon',
      chapter: 2,
      region: 'Story Lagoon',
      regionKo: '이야기 석호',
      ko: '제2장: 물 위의 촛불',
      en: 'Chapter 2: Candlelight on the Water',
      npc: { ko: '석호 이야기꾼', en: 'Lagoon Storyteller' },
      start: 'a',
      nodes: {
        a: {
          t: [
            '옛날부터 이 석호에 등불을 띄웠어요. 이유를 알아요?',
            'Since long ago, people floated lanterns on this lagoon. Do you know why?',
            '옛날부터=since old times=옛날;이=this=이;석호에=on the lagoon=석호;등불을=lanterns=등불;띄웠어요=floated=띄우다;이유를=the reason=이유;알아요=do you know=알다'
          ],
          c: [
            {
              ko: '아니요, 옛날 이야기를 들려주세요.',
              en: 'No, please tell me the old story.',
              w: '아니요=no=아니요;옛날=old times=옛날;이야기를=story=이야기;들려주세요=please tell me=들려주다',
              g: 'best',
              to: 'b',
              also: ['이야기 들려주세요', '무슨 이유인지 궁금해요']
            },
            {
              ko: '배들의 안전을 비는 뜻이에요?',
              en: 'Does it mean praying for the safety of boats?',
              w: '배들의=of boats=배;안전을=safety=안전;비는=praying=빌다;뜻이에요=is the meaning=뜻',
              g: 'ok',
              to: 'b',
              also: ['안전을 비는 거예요?']
            },
            {
              ko: '아니요, 옛날 이야기를 들으세요.',
              en: 'No, please listen to the old story.',
              w: '아니요=no=아니요;옛날=old times=옛날;이야기를=story=이야기;들으세요=please listen=듣다',
              g: 'oops',
              hint: '들으세요 tells the storyteller to listen! Ask them to tell it with 들려주세요 (please tell me).'
            }
          ]
        },
        b: {
          t: [
            '맞아요. 밤바다의 배들이 길을 잃지 않게 비추는 거예요.',
            'Right. It shines so boats on the night sea do not lose their way.',
            '맞아요=that is right=맞아요;밤바다의=of the night sea=밤바다;배들이=boats=배;길을=way, path=길;잃지=lose=잃다;않게=so as not to=않다;비추는=shining=비추다;거예요=it is=거예요'
          ],
          c: [
            {
              ko: '정말 따뜻한 전통이네요. 어디서 띄워요?',
              en: 'That is a really warm tradition. Where do we float them?',
              w: '정말=really=정말;따뜻한=warm=따뜻해요;전통이네요=tradition indeed=전통;어디서=where=어디;띄워요=do we float=띄우다',
              g: 'best',
              to: 'c',
              also: ['어디서 띄워요?', '정말 멋진 전통이에요']
            },
            {
              ko: '저도 작은 등불을 하나 띄우고 싶어요.',
              en: 'I want to float one small lantern too.',
              w: '저도=I too=저;작은=small=작아요;등불을=lantern=등불;하나=one=하나;띄우고=float=띄우다;싶어요=want to=싶어요',
              g: 'ok',
              to: 'c',
              also: ['하나 띄우고 싶어요']
            },
            {
              ko: '정말 따뜻한 전통이네요. 어디서 띄우세요?',
              en: 'That is a really warm tradition. Where are you floating?',
              w: '정말=really=정말;따뜻한=warm=따뜻해요;전통이네요=tradition indeed=전통;어디서=where=어디;띄우세요=do you float (polite)=띄우다',
              g: 'oops',
              hint: 'When asking generally where people float lanterns, 띄워요 sounds much more natural here.'
            }
          ]
        },
        c: {
          t: [
            '조용한 부두 끝에서 조심스럽게 놓아 주세요.',
            'Please gently place it at the quiet end of the pier.',
            '조용한=quiet=조용해요;부두=pier=부두;끝에서=at the end=끝;조심스럽게=carefully=조심스럽다;놓아=place, put=놓다;주세요=please=주세요'
          ],
          c: [
            {
              ko: '알겠어요. 바람이 안 불 때 놓을게요.',
              en: 'Got it. I will place it when the wind is not blowing.',
              w: '알겠어요=got it=알겠어요;바람이=wind=바람;안=not=안;불=blow=불다;때=when=때;놓을게요=I will place=놓다',
              g: 'best',
              to: 'end',
              also: ['조심해서 놓을게요', '네, 알겠어요']
            },
            {
              ko: '네, 불이 꺼지지 않게 조심할게요.',
              en: 'Yes, I will be careful so the flame does not go out.',
              w: '네=yes=네;불이=flame, light=불;꺼지지=go out=꺼지다;않게=so not=않다;조심할게요=I will be careful=조심하다',
              g: 'ok',
              to: 'end',
              also: ['조심할게요']
            },
            {
              ko: '알겠어요. 바람이 안 불 때 놓으세요.',
              en: 'Got it. Please place it when the wind is not blowing.',
              w: '알겠어요=got it=알겠어요;바람이=wind=바람;안=not=안;불=blow=불다;때=when=때;놓으세요=please place=놓다',
              g: 'oops',
              hint: 'You are the one placing the lantern, so say 놓을게요 (I will place it), not 놓으세요.'
            }
          ]
        },
        end: {
          t: [
            '물결을 따라 등불이 예쁘게 흘러가요.',
            'The lantern drifts prettily along the ripples.',
            '물결을=ripples=물결;따라=along=따라;등불이=lantern=등불;예쁘게=prettily=예뻐요;흘러가요=drifts away=흘러가다'
          ],
          end: true
        }
      }
    },

    {
      id: 'echo_caves',
      chapter: 3,
      region: 'Echo Caves',
      regionKo: '메아리 동굴',
      ko: '제3장: 반짝이는 조개 울림',
      en: 'Chapter 3: Sparkling Shell Echoes',
      npc: { ko: '동굴 음악가', en: 'Cave Musician' },
      start: 'a',
      nodes: {
        a: {
          t: [
            '축제 음악에 맞출 조개 종소리가 필요해요.',
            'We need shell bell sounds to match the festival music.',
            '축제=festival=축제;음악에=to the music=음악;맞출=to match=맞추다;조개=shell=조개;종소리가=bell sound=종소리;필요해요=is needed=필요하다'
          ],
          c: [
            {
              ko: '어떤 리듬으로 연주하면 될까요?',
              en: 'What rhythm should I play it in?',
              w: '어떤=what kind of=어떤;리듬으로=with rhythm=리듬;연주하면=if I play=연주하다;될까요=will it do=되다',
              g: 'best',
              to: 'b',
              also: ['어떻게 연주해요?', '리듬을 알려 주세요']
            },
            {
              ko: '제가 작은 소라 껍데기를 두드릴게요.',
              en: 'I will tap the small conch shell.',
              w: '제가=I=저;작은=small=작아요;소라=conch=소라;껍데기를=shell=껍데기;두드릴게요=I will tap=두드리다',
              g: 'ok',
              to: 'b',
              also: ['제가 두드릴게요']
            },
            {
              ko: '어떤 리듬으로 연주하세요?',
              en: 'What rhythm do you play?',
              w: '어떤=what kind of=어떤;리듬으로=with rhythm=리듬;연주하세요=do you play (polite)=연주하다',
              g: 'oops',
              hint: 'To ask how you should play along, say 어떤 리듬으로 연주하면 될까요? (What rhythm should I play?).'
            }
          ]
        },
        b: {
          t: [
            '동굴 메아리가 크니까 천천히 세 번만 울려 보세요.',
            'Because the cave echo is loud, try ringing it slowly just three times.',
            '동굴=cave=동굴;메아리가=echo=메아리;크니까=since it is loud=크다;천천히=slowly=천천히;세=three=셋;번만=times only=번;울려=ring=울리다;보세요=try=보다'
          ],
          c: [
            {
              ko: '하나, 둘, 셋, 이렇게 천천히 칠게요.',
              en: 'One, two, three, I will strike it slowly like this.',
              w: '하나=one=하나;둘=two=둘;셋=three=셋;이렇게=like this=이렇게;천천히=slowly=천천히;칠게요=I will strike=치다',
              g: 'best',
              to: 'c',
              also: ['천천히 칠게요', '하나 둘 셋 해 볼게요']
            },
            {
              ko: '네, 소리가 겹치지 않게 기다릴게요.',
              en: 'Yes, I will wait so the sounds do not overlap.',
              w: '네=yes=네;소리가=sound=소리;겹치지=overlap=겹치다;않게=so not=않다;기다릴게요=I will wait=기다리다',
              g: 'ok',
              to: 'c',
              also: ['기다릴게요']
            },
            {
              ko: '삼 번만 빠르게 쳐 볼게요.',
              en: 'I will try striking it fast three times.',
              w: '삼=three (Sino)=삼;번만=times only=번;빠르게=fast=빠르다;쳐=strike=치다;볼게요=I will try=보다',
              g: 'oops',
              hint: 'Before the counter 번, use native Korean 세 (not 삼), and remember the musician asked for 천천히 (slowly)!'
            }
          ]
        },
        c: {
          t: [
            '와, 동굴 벽에 빛과 소리가 함께 퍼져요!',
            'Wow, light and sound spread together across the cave walls!',
            '와=wow=와;동굴=cave=동굴;벽에=on the wall=벽;빛과=light and=빛;소리가=sound=소리;함께=together=함께;퍼져요=spread=퍼지다'
          ],
          c: [
            {
              ko: '이제 광장으로 소리를 가져갈까요?',
              en: 'Shall we bring this sound to the plaza now?',
              w: '이제=now=이제;광장으로=to the plaza=광장;소리를=sound=소리;가져갈까요=shall we take=가져가다',
              g: 'best',
              to: 'end',
              also: ['광장으로 갈까요?', '축제가 기대돼요']
            },
            {
              ko: '메아리가 정말 맑고 아름다워요.',
              en: 'The echo is really clear and beautiful.',
              w: '메아리가=echo=메아리;정말=really=정말;맑고=clear and=맑다;아름다워요=is beautiful=아름답다',
              g: 'ok',
              to: 'end',
              also: ['정말 아름다워요']
            },
            {
              ko: '이제 광장으로 소리를 가세요.',
              en: 'Now please go the sound to the plaza.',
              w: '이제=now=이제;광장으로=to the plaza=광장;소리를=sound=소리;가세요=please go=가요',
              g: 'oops',
              hint: 'To suggest taking something together, use 가져갈까요? (shall we bring it?).'
            }
          ]
        },
        end: {
          t: [
            '완벽한 화음이에요! 다음은 패턴 부두예요.',
            'It is a perfect harmony! Next is Pattern Pier.',
            '완벽한=perfect=완벽하다;화음이에요=is harmony=화음;다음은=next=다음;패턴=pattern=패턴;부두예요=is the pier=부두'
          ],
          end: true
        }
      }
    },

    {
      id: 'pattern_pier',
      chapter: 4,
      region: 'Pattern Pier',
      regionKo: '패턴 부두',
      ko: '제4장: 바람을 읽는 깃발',
      en: 'Chapter 4: Flags That Read the Wind',
      npc: { ko: '부두 항해사', en: 'Pier Navigator' },
      start: 'a',
      nodes: {
        a: {
          t: [
            '큰 연등을 띄우기 전에 바람 방향을 확인해야 해요.',
            'Before floating the big sky lantern, we must check the wind direction.',
            '큰=big=커요;연등을=sky lantern=연등;띄우기=floating=띄우다;전에=before=전;바람=wind=바람;방향을=direction=방향;확인해야=must check=확인하다;해요=do=해요'
          ],
          c: [
            {
              ko: '깃발이 바다 쪽으로 흔들리고 있어요.',
              en: 'The flag is waving toward the sea.',
              w: '깃발이=the flag=깃발;바다=sea=바다;쪽으로=toward=쪽;흔들리고=waving=흔들리다;있어요=is=있어요',
              g: 'best',
              to: 'b',
              also: ['바다 쪽으로 불어요', '바람이 약해요']
            },
            {
              ko: '바람이 생각보다 잔잔해서 좋아요.',
              en: 'The wind is calmer than expected, which is good.',
              w: '바람이=wind=바람;생각보다=than thought=생각;잔잔해서=because it is calm=잔잔하다;좋아요=is good=좋아요',
              g: 'ok',
              to: 'b',
              also: ['바람이 잔잔해요']
            },
            {
              ko: '깃발을 바다 쪽으로 흔드세요.',
              en: 'Please wave the flag toward the sea.',
              w: '깃발을=the flag=깃발;바다=sea=바다;쪽으로=toward=쪽;흔드세요=please wave=흔들다',
              g: 'oops',
              hint: 'We want to describe what the flag is doing on its own: 깃발이 바다 쪽으로 흔들리고 있어요.'
            }
          ]
        },
        b: {
          t: [
            '안전줄도 단단히 묶어야 해요. 도와줄 수 있어요?',
            'We must tie the safety rope firmly too. Can you help?',
            '안전줄도=safety rope too=안전줄;단단히=firmly=단단하다;묶어야=must tie=묶다;해요=do=해요;도와줄=help=도와주다;수=way, ability=수;있어요=can=있어요'
          ],
          c: [
            {
              ko: '네, 제가 이쪽 매듭을 꼭 묶을게요.',
              en: 'Yes, I will tie this side\'s knot tightly.',
              w: '네=yes=네;제가=I=저;이쪽=this side=이쪽;매듭을=knot=매듭;꼭=tightly=꼭;묶을게요=I will tie=묶다',
              g: 'best',
              to: 'c',
              also: ['제가 묶을게요', '네, 도와드릴게요']
            },
            {
              ko: '물론이죠. 어느 줄을 잡으면 돼요?',
              en: 'Of course. Which rope should I hold?',
              w: '물론이죠=of course=물론;어느=which=어느;줄을=rope=줄;잡으면=if I hold=잡다;돼요=is okay=되다',
              g: 'ok',
              to: 'c',
              also: ['어느 줄을 잡아요?']
            },
            {
              ko: '네, 저가 이쪽 매듭을 꼭 묶을게요.',
              en: 'Yes, I will tie this side\'s knot tightly.',
              w: '네=yes=네;저가=I (incorrect)=저;이쪽=this side=이쪽;매듭을=knot=매듭;꼭=tightly=꼭;묶을게요=I will tie=묶다',
              g: 'oops',
              hint: '저 + 가 always combines into 제가, never 저가!'
            }
          ]
        },
        c: {
          t: [
            '준비 끝! 이제 산호만 광장으로 출발해요.',
            'All ready! Now let us head to Coral Cove Plaza.',
            '준비=preparation=준비;끝=end, done=끝;이제=now=이제;산호만=Coral Cove=산호만;광장으로=to the plaza=광장;출발해요=let us depart=출발하다'
          ],
          c: [
            {
              ko: '좋아요, 등불이 꺼지지 않게 들고 갈게요.',
              en: 'Sounds good, I will carry the lantern so it does not go out.',
              w: '좋아요=sounds good=좋아요;등불이=lantern=등불;꺼지지=go out=꺼지다;않게=so not=않다;들고=carrying=들다;갈게요=I will go=가요',
              g: 'best',
              to: 'end',
              also: ['등불 들고 갈게요', '네, 출발해요']
            },
            {
              ko: '드디어 축제의 밤이 시작되네요.',
              en: 'The festival night is finally beginning.',
              w: '드디어=finally=드디어;축제의=of festival=축제;밤이=night=밤;시작되네요=is beginning=시작되다',
              g: 'ok',
              to: 'end',
              also: ['기대가 돼요']
            },
            {
              ko: '좋아요, 등불을 꺼지게 들고 갈게요.',
              en: 'Sounds good, I will carry the lantern so it goes out.',
              w: '좋아요=sounds good=좋아요;등불을=lantern=등불;꺼지게=to go out=꺼지다;들고=carrying=들다;갈게요=I will go=가요',
              g: 'oops',
              hint: '꺼지게 means "so it goes out"! We want 꺼지지 않게 (so it does NOT go out).'
            }
          ]
        },
        end: {
          t: [
            '부두 너머로 광장의 불빛이 보이기 시작해요.',
            'Past the pier, the plaza lights are starting to appear.',
            '부두=pier=부두;너머로=beyond=너머;광장의=of plaza=광장;불빛이=lights=불빛;보이기=to be seen=보이다;시작해요=starts=시작하다'
          ],
          end: true
        }
      }
    },

    {
      id: 'coral_cove_finale',
      chapter: 5,
      region: 'Coral Cove',
      regionKo: '산호만',
      ko: '제5장: 밤하늘의 산호 빛',
      en: 'Chapter 5: Coral Lights in the Night Sky',
      npc: { ko: '셸리와 루미', en: 'Shelly and Lumi' },
      start: 'a',
      nodes: {
        a: {
          t: [
            '모두가 광장에 모였어요! 하늘을 올려다보세요.',
            'Everyone has gathered in the plaza! Look up at the sky.',
            '모두가=everyone=모두;광장에=at the plaza=광장;모였어요=gathered=모이다;하늘을=the sky=하늘;올려다보세요=please look up=올려다보다'
          ],
          c: [
            {
              ko: '수백 개의 등불이 별처럼 빛나요.',
              en: 'Hundreds of lanterns shine like stars.',
              w: '수백=hundreds=수백;개의=items (counter)=개;등불이=lanterns=등불;별처럼=like stars=별;빛나요=shine=빛나다',
              g: 'best',
              to: 'b',
              also: ['등불이 정말 예뻐요', '별처럼 빛나요']
            },
            {
              ko: '우리가 만든 등불도 저기 떠 있어요.',
              en: 'The lantern we made is floating over there too.',
              w: '우리가=we=우리;만든=made=만들다;등불도=lantern too=등불;저기=over there=저기;떠=floating=뜨다;있어요=is=있어요',
              g: 'ok',
              to: 'b',
              also: ['우리 등불이 보여요']
            },
            {
              ko: '수백 개의 등불이 별처럼 빛나세요.',
              en: 'Hundreds of lanterns please shine like stars.',
              w: '수백=hundreds=수백;개의=items (counter)=개;등불이=lanterns=등불;별처럼=like stars=별;빛나세요=please shine (honorific)=빛나다',
              g: 'oops',
              hint: 'Do not use -세요 for objects like lanterns. Use 빛나요 (they shine).'
            }
          ]
        },
        b: {
          t: [
            '함께 카운트다운하고 폭죽을 볼까요?',
            'Shall we count down together and watch the fireworks?',
            '함께=together=함께;카운트다운하고=count down and=카운트다운;폭죽을=fireworks=폭죽;볼까요=shall we watch=봐요'
          ],
          c: [
            {
              ko: '네, 셋, 둘, 하나! 축제 만세!',
              en: 'Yes, three, two, one! Hooray for the festival!',
              w: '네=yes=네;셋=three=셋;둘=two=둘;하나=one=하나;축제=festival=축제;만세=hooray=만세',
              g: 'best',
              to: 'c',
              also: ['셋 둘 하나', '같이 외쳐요']
            },
            {
              ko: '좋아요, 사진도 같이 찍어요.',
              en: 'Sounds good, let us take a photo together too.',
              w: '좋아요=sounds good=좋아요;사진도=photo too=사진;같이=together=같이;찍어요=let us take=찍다',
              g: 'ok',
              to: 'c',
              also: ['사진 찍어요']
            },
            {
              ko: '네, 삼, 이, 일! 축제 만세!',
              en: 'Yes, three, two, one! Hooray for the festival!',
              w: '네=yes=네;삼=three (Sino)=삼;이=two (Sino)=이;일=one (Sino)=일;축제=festival=축제;만세=hooray=만세',
              g: 'oops',
              hint: 'For a warm countdown or counting aloud in games, native Korean 셋, 둘, 하나! feels much more natural here.'
            }
          ]
        },
        c: {
          t: [
            '오늘 함께 축제를 준비해 줘서 고마워요.',
            'Thank you for helping prepare the festival together today.',
            '오늘=today=오늘;함께=together=함께;축제를=festival=축제;준비해=prepare=준비하다;줘서=for doing=주다;고마워요=thank you=고마워요'
          ],
          c: [
            {
              ko: '저도 정말 행복했어요. 내년에도 또 와요.',
              en: 'I was really happy too. Let us come again next year.',
              w: '저도=I too=저;정말=really=정말;행복했어요=was happy=행복하다;내년에도=next year too=내년;또=again=또;와요=let us come=와요',
              g: 'best',
              to: 'end',
              also: ['정말 즐거웠어요', '내년에도 함께해요']
            },
            {
              ko: '이 밤을 오래오래 기억할 거예요.',
              en: 'I will remember this night for a long, long time.',
              w: '이=this=이;밤을=night=밤;오래오래=for a long time=오래오래;기억할=remember=기억하다;거예요=will=거예요',
              g: 'ok',
              to: 'end',
              also: ['기억할 거예요']
            },
            {
              ko: '저도 정말 행복했어요. 내년에도 또 가세요.',
              en: 'I was really happy too. Please go again next year.',
              w: '저도=I too=저;정말=really=정말;행복했어요=was happy=행복하다;내년에도=next year too=내년;또=again=또;가세요=please go=가요',
              g: 'oops',
              hint: '가세요 sounds like you are telling them to leave! Say 내년에도 또 와요 (let us come again next year).'
            }
          ]
        },
        end: {
          t: [
            '산호만 등불 축제의 밤이 평화롭게 빛나요.',
            'The night of the Coral Cove Lantern Festival shines peacefully.',
            '산호만=Coral Cove=산호만;등불=lantern=등불;축제의=of festival=축제;밤이=night=밤;평화롭게=peacefully=평화롭다;빛나요=shines=빛나다'
          ],
          end: true
        }
      }
    }
  ];

  var CULTURE_IMMERSION_PACKS = {
    jeju: {
      id: 'jeju',
      ko: '제주도 문화 팩',
      en: 'Jeju Island Culture Pack',
      subtitle: 'Volcanic stone walls, haenyeo sea divers, and warm Jeju dialect',
      greetings: [
        {
          ko: '혼저 옵서예.',
          en: 'Welcome to Jeju! (Jeju dialect)',
          w: '혼저=quickly, warmly=혼저;옵서예=please come=오세요',
          context: 'Traditional Jeju welcome sign at markets and guesthouses.'
        },
        {
          ko: '반갑수다.',
          en: 'Nice to meet you. (Jeju dialect)',
          w: '반갑수다=nice to meet you=반갑습니다',
          context: 'Warm Jeju ending -수다 used with locals and elders.'
        }
      ],
      dialectNotes: [
        {
          ko: '감저 먹어 봤어요?',
          standardKo: '고구마 먹어 봤어요?',
          en: 'Have you tried sweet potato? (감저 in Jeju)',
          w: '감저=sweet potato (Jeju)=고구마;먹어=eat=먹어요;봤어요=have tried=보다',
          note: 'In Jeju dialect, 감저 means sweet potato (whereas 감자 means potato on the mainland).'
        },
        {
          ko: '하르방이 돌로 서 있어요.',
          standardKo: '할아버지가 돌로 서 있어요.',
          en: 'The stone grandfather stands carved from basalt.',
          w: '하르방이=grandfather (Jeju)=할아버지;돌로=of stone=돌;서=standing=서다;있어요=is=있어요',
          note: '돌하르방 (stone grandfathers) are carved from porous volcanic basalt to guard Jeju villages.'
        }
      ],
      vocabulary: [
        { ko: '해녀', en: 'Jeju female free-divers', w: '해녀=sea woman diver=해녀', category: 'heritage' },
        { ko: '한라봉', en: 'Hallabong citrus fruit', w: '한라봉=Jeju tangelo citrus=한라봉', category: 'food' },
        { ko: '올레길', en: 'Jeju coastal walking trails', w: '올레길=coastal alley trail=올레길', category: 'travel' },
        { ko: '돌담', en: 'Black basalt stone wall', w: '돌담=stone wall=돌담', category: 'nature' }
      ],
      festivalCustoms: [
        {
          id: 'jeju_fire',
          ko: '들불축제에서 소원을 빌어요.',
          en: 'People make wishes at the Jeju Fire Festival.',
          w: '들불축제에서=at the Fire Festival=들불축제;소원을=wishes=소원;빌어요=pray, wish=빌다',
          detail: 'Held in early spring on Saebyeol Oreum to welcome good health and harvest.'
        },
        {
          id: 'jeju_citrus',
          ko: '겨울에는 귤을 나눠 먹어요.',
          en: 'In winter, people share tangerines.',
          w: '겨울에는=in winter=겨울;귤을=tangerines=귤;나눠=share=나누다;먹어요=eat=먹어요',
          detail: 'Neighbors often gift boxes of sweet Jeju tangerines to friends and guests.'
        }
      ]
    },

    seoul: {
      id: 'seoul',
      ko: '서울 문화 팩',
      en: 'Seoul City Culture Pack',
      subtitle: 'Royal palaces, Han River nights, and modern cafe & subway etiquette',
      greetings: [
        {
          ko: '실례합니다, 잠시 지나갈게요.',
          en: 'Excuse me, I will just pass through.',
          w: '실례합니다=excuse me=실례합니다;잠시=for a moment=잠시;지나갈게요=I will pass by=지나가다',
          context: 'Polite phrase on busy Seoul subway platforms and escalators.'
        },
        {
          ko: '오늘 날씨 정말 좋네요.',
          en: 'The weather is really nice today.',
          w: '오늘=today=오늘;날씨=weather=날씨;정말=really=정말;좋네요=is nice indeed=좋아요',
          context: 'Friendly small talk at neighborhood cafes in Bukchon or Yeonnam-dong.'
        }
      ],
      dialectNotes: [
        {
          ko: '한강에서 치맥 먹을래요?',
          standardKo: '한강에서 치킨과 맥주 먹을래요?',
          en: 'Want to have chicken and beer by the Han River?',
          w: '한강에서=at the Han River=한강;치맥=chicken and beer=치맥;먹을래요=shall we eat=먹어요',
          note: '치맥 (치킨 + 맥주) is a beloved Seoul riverside picnic tradition.'
        },
        {
          ko: '이 카페 분위기 진짜 좋아요.',
          standardKo: '이 카페 분위기 정말 좋아요.',
          en: 'This cafe\'s vibe is really great.',
          w: '이=this=이;카페=cafe=카페;분위기=atmosphere, vibe=분위기;진짜=really (casual polite)=정말;좋아요=is good=좋아요',
          note: '진짜 is very common in everyday spoken Seoul Korean alongside 정말.'
        }
      ],
      vocabulary: [
        { ko: '한옥', en: 'Traditional Korean wooden house', w: '한옥=traditional Korean house=한옥', category: 'heritage' },
        { ko: '지하철', en: 'Seoul metro subway', w: '지하철=subway=지하철', category: 'travel' },
        { ko: '포장마차', en: 'Street food tent stall', w: '포장마차=street food stall=포장마차', category: 'food' },
        { ko: '남산타워', en: 'Namsan Seoul Tower', w: '남산타워=Namsan Tower=남산타워', category: 'landmark' }
      ],
      festivalCustoms: [
        {
          id: 'seoul_lantern',
          ko: '청계천에서 등불을 구경해요.',
          en: 'People admire lanterns along Cheonggyecheon Stream.',
          w: '청계천에서=at Cheonggyecheon=청계천;등불을=lanterns=등불;구경해요=sightsee, admire=구경하다',
          detail: 'Every autumn, illuminated paper sculptures line Cheonggyecheon Stream in central Seoul.'
        },
        {
          id: 'seoul_hanbok',
          ko: '고궁에 한복을 입고 가요.',
          en: 'People visit the royal palaces wearing hanbok.',
          w: '고궁에=to the royal palace=고궁;한복을=hanbok=한복;입고=wearing=입다;가요=go=가요',
          detail: 'Visitors wearing traditional hanbok receive free admission to Gyeongbokgung and Changdeokgung.'
        }
      ]
    }
  };

  root.LANTERN_FESTIVAL_CHAPTERS = LANTERN_FESTIVAL_CHAPTERS;
  root.CULTURE_IMMERSION_PACKS = CULTURE_IMMERSION_PACKS;
})(typeof window !== 'undefined' ? window : globalThis);
