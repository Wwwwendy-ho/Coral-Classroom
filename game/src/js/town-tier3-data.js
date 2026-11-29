/* ============================================================================
   town-tier3-data.js — M11 Visit 3 "Unexpected Twist" Problem-Solving Dialogues
   Exposes window.TOWN_TIER3 keyed by all 8 Harbor Town venue IDs
   ============================================================================ */
(function(root){
  'use strict';

  var TOWN_TIER3 = {
    cafe: {
      label: 'Unexpected twist',
      start: 'a',
      nodes: {
        a: {
          t: [
            '손님, 죄송한데 지금 얼음이 다 떨어졌어요.',
            'Customer, I am sorry, but we just ran out of ice.',
            '손님=customer=손님;죄송한데=I am sorry but=죄송합니다;지금=now=지금;얼음이=ice=얼음;다=all=다;떨어졌어요=ran out=떨어지다'
          ],
          c: [
            {
              ko: '괜찮아요. 그럼 따뜻한 라떼로 바꿀 수 있어요?',
              en: 'It is okay. Then can I switch to a hot latte?',
              w: '괜찮아요=it is okay=괜찮아요;그럼=then=그럼;따뜻한=warm=따뜻해요;라떼로=to a latte=라떼;바꿀=change=바꾸다;수=way=수;있어요=can=있어요',
              g: 'best',
              to: 'b',
              also: ['따뜻한 라떼로 주세요', '라떼로 바꿀게요']
            },
            {
              ko: '그럼 시원한 자몽 에이드는 돼요?',
              en: 'Then is a cool grapefruit ade available?',
              w: '그럼=then=그럼;시원한=cool=시원해요;자몽=grapefruit=자몽;에이드는=ade=에이드;돼요=is it okay=되다',
              g: 'ok',
              to: 'b',
              also: ['자몽 에이드 돼요?']
            },
            {
              ko: '괜찮아요. 그럼 따뜻한 라떼로 바꾸세요.',
              en: 'It is okay. Then please change to a hot latte.',
              w: '괜찮아요=it is okay=괜찮아요;그럼=then=그럼;따뜻한=warm=따뜻해요;라떼로=to a latte=라떼;바꾸세요=please change (for yourself)=바꾸다',
              g: 'oops',
              hint: 'To ask if you can switch your order, say 바꿀 수 있어요? (can I switch?) or 바꿔 주세요 (please switch it for me).'
            }
          ]
        },
        b: {
          t: [
            '네, 바로 해 드릴게요! 그런데 카드 단말기가 잠깐 멈췄어요.',
            'Yes, I will make it right away! However, the card terminal froze for a moment.',
            '네=yes=네;바로=right away=바로;해=make, do=하다;드릴게요=I will do for you=드리다;그런데=by the way, however=그런데;카드=card=카드;단말기가=terminal=단말기;잠깐=for a moment=잠깐;멈췄어요=stopped=멈추다'
          ],
          c: [
            {
              ko: '현금으로 계산해도 될까요?',
              en: 'May I pay with cash?',
              w: '현금으로=with cash=현금;계산해도=even if I pay=계산하다;될까요=is it okay=되다',
              g: 'best',
              to: 'c',
              also: ['현금 돼요?', '현금으로 할게요']
            },
            {
              ko: '계좌이체도 가능해요?',
              en: 'Is bank transfer possible too?',
              w: '계좌이체도=bank transfer too=계좌이체;가능해요=is it possible=가능하다',
              g: 'ok',
              to: 'c',
              also: ['이체 돼요?']
            },
            {
              ko: '현금으로 계산하세요.',
              en: 'Please pay with cash.',
              w: '현금으로=with cash=현금;계산하세요=please pay=계산하다',
              g: 'oops',
              hint: '계산하세요 tells the owner to pay! Ask politely for yourself: 현금으로 계산해도 될까요?'
            }
          ]
        },
        c: {
          t: [
            '네, 현금 정말 고마워요! 서비스로 쿠키도 하나 드릴게요.',
            'Yes, thank you so much for cash! I will give you a cookie on the house too.',
            '네=yes=네;현금=cash=현금;정말=really=정말;고마워요=thank you=고마워요;서비스로=as complimentary=서비스;쿠키도=cookie too=쿠키;하나=one=하나;드릴게요=I will give you=드리다'
          ],
          c: [
            {
              ko: '와, 정말 감사합니다. 잘 먹을게요!',
              en: 'Wow, thank you very much. I will enjoy it!',
              w: '와=wow=와;정말=really=정말;감사합니다=thank you=감사합니다;잘=well=잘;먹을게요=I will eat=먹어요',
              g: 'best',
              to: 'end',
              also: ['감사합니다', '잘 먹겠습니다']
            },
            {
              ko: '덕분에 기분이 좋아졌어요.',
              en: 'Thanks to you, I feel better.',
              w: '덕분에=thanks to you=덕분;기분이=mood=기분;좋아졌어요=became good=좋아지다',
              g: 'ok',
              to: 'end',
              also: ['고마워요']
            },
            {
              ko: '와, 정말 감사합니다. 잘 드세요!',
              en: 'Wow, thank you very much. Please eat well!',
              w: '와=wow=와;정말=really=정말;감사합니다=thank you=감사합니다;잘=well=잘;드세요=please eat=먹어요',
              g: 'oops',
              hint: 'You are the one eating the cookie! Say 잘 먹을게요 (I will enjoy it), not 잘 드세요.'
            }
          ]
        },
        end: {
          t: [
            '언제든 또 들러 주세요!',
            'Please drop by again anytime!',
            '언제든=anytime=언제든;또=again=또;들러=drop by=들르다;주세요=please=주세요'
          ],
          end: true
        }
      }
    },

    restaurant: {
      label: 'Unexpected twist',
      start: 'a',
      nodes: {
        a: {
          t: [
            '어머, 주문하신 찌개가 생각보다 많이 매울 수 있어요.',
            'Oh my, the stew you ordered might be much spicier than expected.',
            '어머=oh my=어머;주문하신=ordered (polite)=주문하다;찌개가=stew=찌개;생각보다=than expected=생각;많이=very, much=많이;매울=spicy=매워요;수=way=수;있어요=might=있어요'
          ],
          c: [
            {
              ko: '혹시 덜 맵게 해 주실 수 있어요?',
              en: 'By any chance, could you make it less spicy?',
              w: '혹시=by any chance=혹시;덜=less=덜;맵게=spicy=매워요;해=make=하다;주실=give (polite)=주다;수=way=수;있어요=can=있어요',
              g: 'best',
              to: 'b',
              also: ['덜 맵게 해 주세요', '안 맵게 돼요?']
            },
            {
              ko: '괜찮아요, 저는 매운 음식을 잘 먹어요.',
              en: 'It is okay, I eat spicy food well.',
              w: '괜찮아요=it is okay=괜찮아요;저는=I=저;매운=spicy=매워요;음식을=food=음식;잘=well=잘;먹어요=eat=먹어요',
              g: 'ok',
              to: 'b',
              also: ['매운 거 좋아해요']
            },
            {
              ko: '혹시 더 맵게 드실 수 있어요?',
              en: 'By any chance, can you eat it spicier?',
              w: '혹시=by any chance=혹시;더=more=더;맵게=spicy=매워요;드실=eat (polite)=먹어요;수=way=수;있어요=can=있어요',
              g: 'oops',
              hint: '더 means "more" and 드실 asks the server to eat! Say 덜 맵게 해 주실 수 있어요? (less spicy).'
            }
          ]
        },
        b: {
          t: [
            '네, 조절해 드릴게요. 그리고 땅콩 알레르기는 없으세요?',
            'Yes, I will adjust it for you. And do you have any peanut allergy?',
            '네=yes=네;조절해=adjust=조절하다;드릴게요=I will do for you=드리다;그리고=and=그리고;땅콩=peanut=땅콩;알레르기는=allergy=알레르기;없으세요=do you not have=없어요'
          ],
          c: [
            {
              ko: '땅콩은 괜찮은데 새우는 못 먹어요.',
              en: 'Peanuts are fine, but I cannot eat shrimp.',
              w: '땅콩은=peanuts=땅콩;괜찮은데=are fine but=괜찮아요;새우는=shrimp=새우;못=cannot=못;먹어요=eat=먹어요',
              g: 'best',
              to: 'c',
              also: ['새우 알레르기가 있어요', '새우 빼 주세요']
            },
            {
              ko: '아니요, 알레르기는 전혀 없어요.',
              en: 'No, I do not have any allergies at all.',
              w: '아니요=no=아니요;알레르기는=allergies=알레르기;전혀=at all=전혀;없어요=do not have=없어요',
              g: 'ok',
              to: 'c',
              also: ['없어요', '다 잘 먹어요']
            },
            {
              ko: '땅콩은 괜찮은데 새우는 안 드세요.',
              en: 'Peanuts are fine, but please do not eat shrimp.',
              w: '땅콩은=peanuts=땅콩;괜찮은데=are fine but=괜찮아요;새우는=shrimp=새우;안=not=안;드세요=please do not eat=먹어요',
              g: 'oops',
              hint: 'To say you cannot eat something, use 못 먹어요 (I cannot eat), not 드세요.'
            }
          ]
        },
        c: {
          t: [
            '미리 말씀해 주셔서 다행이에요! 새우는 빼고 끓일게요.',
            'I am glad you told me in advance! I will cook it without shrimp.',
            '미리=in advance=미리;말씀해=tell (polite)=말하다;주셔서=for doing=주다;다행이에요=is fortunate=다행이다;새우는=shrimp=새우;빼고=leave out and=빼다;끓일게요=I will boil=끓이다'
          ],
          c: [
            {
              ko: '신경 써 주셔서 정말 감사합니다.',
              en: 'Thank you so much for taking care of that.',
              w: '신경=care, attention=신경;써=use, pay=쓰다;주셔서=for doing=주다;정말=really=정말;감사합니다=thank you=감사합니다',
              g: 'best',
              to: 'end',
              also: ['감사합니다', '정말 친절하세요']
            },
            {
              ko: '네, 천천히 기다릴게요.',
              en: 'Yes, I will wait patiently.',
              w: '네=yes=네;천천히=slowly, calmly=천천히;기다릴게요=I will wait=기다리다',
              g: 'ok',
              to: 'end',
              also: ['기다릴게요']
            },
            {
              ko: '신경 써 주셔서 정말 미안합니다.',
              en: 'Thank you for caring, I am really sorry.',
              w: '신경=care=신경;써=pay=쓰다;주셔서=for doing=주다;정말=really=정말;미안합니다=I am sorry=미안합니다',
              g: 'oops',
              hint: 'Thank the server warmly with 감사합니다 (thank you) rather than apologizing.'
            }
          ]
        },
        end: {
          t: [
            '맛있게 드시고 필요하면 또 불러 주세요!',
            'Enjoy your meal and call me again if you need anything!',
            '맛있게=deliciously=맛있어요;드시고=eat and=먹어요;필요하면=if needed=필요하다;또=again=또;불러=call=부르다;주세요=please=주세요'
          ],
          end: true
        }
      }
    },

    shop: {
      label: 'Unexpected twist',
      start: 'a',
      nodes: {
        a: {
          t: [
            '손님, 아까 사신 셔츠에 작은 얼룩이 있는 것 같아요.',
            'Customer, it seems there is a small stain on the shirt you just bought.',
            '손님=customer=손님;아까=earlier=아까;사신=bought (polite)=사요;셔츠에=on the shirt=셔츠;작은=small=작아요;얼룩이=stain=얼룩;있는=existing=있다;것=thing=것;같아요=seems=같다'
          ],
          c: [
            {
              ko: '새것으로 교환할 수 있을까요?',
              en: 'Could I exchange it for a new one?',
              w: '새것으로=for a new one=새것;교환할=exchange=교환하다;수=way=수;있을까요=could I=있다',
              g: 'best',
              to: 'b',
              also: ['교환해 주세요', '새 걸로 바꿀 수 있어요?']
            },
            {
              ko: '환불도 가능한가요?',
              en: 'Is a refund possible too?',
              w: '환불도=refund too=환불;가능한가요=is it possible=가능하다',
              g: 'ok',
              to: 'b',
              also: ['환불해 주세요']
            },
            {
              ko: '새것으로 교환하세요.',
              en: 'Please exchange it for a new one.',
              w: '새것으로=for a new one=새것;교환하세요=please exchange=교환하다',
              g: 'oops',
              hint: 'Ask politely with 교환할 수 있을까요? (could I exchange it?) or 교환해 주세요 (please exchange it for me).'
            }
          ]
        },
        b: {
          t: [
            '물론이죠! 그런데 같은 색 미디엄 사이즈가 마지막 하나 남았어요.',
            'Of course! However, there is only one medium size left in the same color.',
            '물론이죠=of course=물론;그런데=however=그런데;같은=same=같다;색=color=색;미디엄=medium=미디엄;사이즈가=size=사이즈;마지막=last=마지막;하나=one=하나;남았어요=remained=남다'
          ],
          c: [
            {
              ko: '다행이네요! 얼룩이 없는지 먼저 봐도 돼요?',
              en: 'What a relief! May I check first if there is no stain?',
              w: '다행이네요=that is fortunate=다행이다;얼룩이=stain=얼룩;없는지=whether there is none=없다;먼저=first=먼저;봐도=even if I look=봐요;돼요=is it okay=되다',
              g: 'best',
              to: 'c',
              also: ['먼저 확인해도 돼요?', '상태를 봐도 될까요?']
            },
            {
              ko: '네, 그걸로 바로 바꿔 주세요.',
              en: 'Yes, please swap it for that one right away.',
              w: '네=yes=네;그걸로=for that one=그것;바로=right away=바로;바꿔=swap=바꾸다;주세요=please=주세요',
              g: 'ok',
              to: 'c',
              also: ['바꿔 주세요']
            },
            {
              ko: '다행이네요! 얼룩이 있는지 먼저 사도 돼요?',
              en: 'What a relief! May I buy it first to see if there is a stain?',
              w: '다행이네요=that is fortunate=다행이다;얼룩이=stain=얼룩;있는지=if there is=있다;먼저=first=먼저;사도=buy=사요;돼요=is okay=되다',
              g: 'oops',
              hint: 'To check/look at it first, use 봐도 돼요? (may I look?), not 사도 돼요? (may I buy?).'
            }
          ]
        },
        c: {
          t: [
            '네, 아주 깨끗해요. 영수증도 여기 다시 드릴게요.',
            'Yes, it is very clean. Here is your receipt back too.',
            '네=yes=네;아주=very=아주;깨끗해요=is clean=깨끗하다;영수증도=receipt too=영수증;여기=here=여기;다시=again=다시;드릴게요=I will give you=드리다'
          ],
          c: [
            {
              ko: '빠르게 처리해 주셔서 감사합니다.',
              en: 'Thank you for handling it quickly.',
              w: '빠르게=quickly=빠르다;처리해=process, handle=처리하다;주셔서=for doing=주다;감사합니다=thank you=감사합니다',
              g: 'best',
              to: 'end',
              also: ['감사합니다', '고맙습니다']
            },
            {
              ko: '덕분에 기분 좋게 쇼핑했어요.',
              en: 'Thanks to you, I had a pleasant shopping experience.',
              w: '덕분에=thanks to you=덕분;기분=mood=기분;좋게=good=좋아요;쇼핑했어요=shopped=쇼핑하다',
              g: 'ok',
              to: 'end',
              also: ['수고하세요']
            },
            {
              ko: '빠르게 처리해 주셔서 안녕히 계세요.',
              en: 'Thank you for handling it quickly, goodbye.',
              w: '빠르게=quickly=빠르다;처리해=handle=처리하다;주셔서=for doing=주다;안녕히=peacefully=안녕히;계세요=stay=계세요',
              g: 'oops',
              hint: 'After 주셔서 ("because you did X for me"), finish with 감사합니다 (thank you), not 안녕히 계세요.'
            }
          ]
        },
        end: {
          t: [
            '불편을 드려 죄송하고, 좋은 하루 보내세요!',
            'Sorry for the inconvenience, and have a nice day!',
            '불편을=inconvenience=불편;드려=give=드리다;죄송하고=sorry and=죄송하다;좋은=good=좋아요;하루=day=하루;보내세요=spend=보내다'
          ],
          end: true
        }
      }
    },

    taxi: {
      label: 'Unexpected twist',
      start: 'a',
      nodes: {
        a: {
          t: [
            '손님, 앞쪽 도로가 공사 중이라서 많이 막히네요.',
            'Passenger, the road ahead is under construction, so it is very congested.',
            '손님=passenger=손님;앞쪽=front side=앞쪽;도로가=road=도로;공사=construction=공사;중이라서=because in progress=중;많이=very=많이;막히네요=is jammed=막히다'
          ],
          c: [
            {
              ko: '다른 빠른 길로 돌아가도 될까요?',
              en: 'Could we detour through another faster road?',
              w: '다른=another=다른;빠른=fast=빠르다;길로=by road=길;돌아가도=even if we detour=돌아가다;될까요=is it okay=되다',
              g: 'best',
              to: 'b',
              also: ['돌아가 주세요', '빠른 길로 가 주세요']
            },
            {
              ko: '가까운 지하철역 앞에서 내려 주세요.',
              en: 'Please drop me off in front of a nearby subway station.',
              w: '가까운=nearby=가깝다;지하철역=subway station=지하철역;앞에서=in front of=앞;내려=drop off=내리다;주세요=please=주세요',
              g: 'ok',
              to: 'b',
              also: ['역 앞에서 내려 주세요']
            },
            {
              ko: '다른 빠른 길로 걸어가도 될까요?',
              en: 'Could we walk through another faster road?',
              w: '다른=another=다른;빠른=fast=빠르다;길로=by road=길;걸어가도=walk=걸어가다;될까요=is okay=되다',
              g: 'oops',
              hint: 'In a taxi, say 돌아가도 될까요? (detour/go around), not 걸어가도 될까요? (walk).'
            }
          ]
        },
        b: {
          t: [
            '네, 옆 골목으로 가면 십 분쯤 빨라요. 곧 도착할 거예요.',
            'Yes, if we go via the side street, it is about ten minutes faster. We will arrive soon.',
            '네=yes=네;옆=side=옆;골목으로=through alley=골목;가면=if we go=가요;십=ten=십;분쯤=about minutes=분;빨라요=is faster=빠르다;곧=soon=곧;도착할=arrive=도착하다;거예요=will=거예요'
          ],
          c: [
            {
              ko: '정말 다행이에요. 영수증도 한 장 주실 수 있어요?',
              en: 'What a relief. Could you give me a receipt too?',
              w: '정말=really=정말;다행이에요=is fortunate=다행이다;영수증도=receipt too=영수증;한=one=하나;장=sheet (counter)=장;주실=give (polite)=주다;수=way=수;있어요=can=있어요',
              g: 'best',
              to: 'c',
              also: ['영수증 주세요', '영수증 부탁드려요']
            },
            {
              ko: '네, 안전하게 천천히 가 주세요.',
              en: 'Yes, please drive safely and calmly.',
              w: '네=yes=네;안전하게=safely=안전하다;천천히=calmly=천천히;가=go=가요;주세요=please=주세요',
              g: 'ok',
              to: 'c',
              also: ['천천히 가 주세요']
            },
            {
              ko: '정말 다행이에요. 영수증도 한 개 드릴까요?',
              en: 'What a relief. Shall I give you one receipt too?',
              w: '정말=really=정말;다행이에요=is fortunate=다행이다;영수증도=receipt too=영수증;한=one=하나;개=item (counter)=개;드릴까요=shall I give you=드리다',
              g: 'oops',
              hint: 'The driver gives you the receipt (counted with 장): 영수증도 한 장 주실 수 있어요?'
            }
          ]
        },
        c: {
          t: [
            '여기 도착했습니다. 영수증 여기 있어요.',
            'We have arrived here. Here is your receipt.',
            '여기=here=여기;도착했습니다=arrived=도착하다;영수증=receipt=영수증;여기=here=여기;있어요=is=있어요'
          ],
          c: [
            {
              ko: '감사합니다. 안전 운전하세요!',
              en: 'Thank you. Drive safely!',
              w: '감사합니다=thank you=감사합니다;안전=safe=안전;운전하세요=please drive=운전하다',
              g: 'best',
              to: 'end',
              also: ['감사합니다', '수고하세요']
            },
            {
              ko: '고맙습니다. 좋은 하루 되세요.',
              en: 'Thank you. Have a nice day.',
              w: '고맙습니다=thank you=고맙습니다;좋은=good=좋아요;하루=day=하루;되세요=become, have=되다',
              g: 'ok',
              to: 'end',
              also: ['안녕히 계세요']
            },
            {
              ko: '감사합니다. 안전 운전할게요!',
              en: 'Thank you. I will drive safely!',
              w: '감사합니다=thank you=감사합니다;안전=safe=안전;운전할게요=I will drive=운전하다',
              g: 'oops',
              hint: 'The taxi driver is the one driving! Wish them well with 안전 운전하세요! (drive safely!).'
            }
          ]
        },
        end: {
          t: [
            '네, 안녕히 가세요!',
            'Yes, goodbye!',
            '네=yes=네;안녕히=peacefully=안녕히;가세요=go=가세요'
          ],
          end: true
        }
      }
    },

    subway: {
      label: 'Unexpected twist',
      start: 'a',
      nodes: {
        a: {
          t: [
            '어, 개찰구에서 교통카드가 안 찍히고 빨간 불이 들어왔어요.',
            'Oh, your transit card did not scan at the gate and a red light came on.',
            '어=oh=어;개찰구에서=at the ticket gate=개찰구;교통카드가=transit card=교통카드;안=not=안;찍히고=scan and=찍히다;빨간=red=빨갛다;불이=light=불;들어왔어요=came on=들어오다'
          ],
          c: [
            {
              ko: '잔액이 부족한가 봐요. 어디서 충전해요?',
              en: 'I guess the balance is low. Where do I recharge it?',
              w: '잔액이=balance=잔액;부족한가=insufficient=부족하다;봐요=seems=보다;어디서=where=어디;충전해요=recharge=충전하다',
              g: 'best',
              to: 'b',
              also: ['어디서 충전해요?', '잔액이 없나 봐요']
            },
            {
              ko: '역무원한테 도움을 요청할까요?',
              en: 'Shall we ask the station staff for help?',
              w: '역무원한테=to station staff=역무원;도움을=help=도움;요청할까요=shall we request=요청하다',
              g: 'ok',
              to: 'b',
              also: ['직원분께 물어볼까요?']
            },
            {
              ko: '잔액이 많은가 봐요. 어디서 충전하세요?',
              en: 'I guess the balance is high. Where do you recharge?',
              w: '잔액이=balance=잔액;많은가=a lot=많다;봐요=seems=보다;어디서=where=어디;충전하세요=do you recharge=충전하다',
              g: 'oops',
              hint: 'When a card fails, the balance is 부족한가 봐요 (low/insufficient), and ask 어디서 충전해요? (where do I recharge?).'
            }
          ]
        },
        b: {
          t: [
            '저기 파란색 충전 기계가 있어요. 현금으로 만 원 넣으시겠어요?',
            'There is a blue recharge machine over there. Would you like to put in ten thousand won in cash?',
            '저기=over there=저기;파란색=blue=파란색;충전=recharge=충전;기계가=machine=기계;있어요=there is=있어요;현금으로=with cash=현금;만=ten thousand=만;원=won=원;넣으시겠어요=would you like to put in=넣다'
          ],
          c: [
            {
              ko: '네, 먼저 카드를 기계 위에 올려놓을게요.',
              en: 'Yes, first I will place the card on top of the machine.',
              w: '네=yes=네;먼저=first=먼저;카드를=card=카드;기계=machine=기계;위에=on top=위;올려놓을게요=I will place=올려놓다',
              g: 'best',
              to: 'c',
              also: ['카드를 올려놓을게요', '네, 그렇게 할게요']
            },
            {
              ko: '고마워요, 이제 잔액이 충분한지 볼게요.',
              en: 'Thank you, now I will check if the balance is enough.',
              w: '고마워요=thank you=고마워요;이제=now=이제;잔액이=balance=잔액;충분한지=if enough=충분하다;볼게요=I will see=봐요',
              g: 'ok',
              to: 'c',
              also: ['확인해 볼게요']
            },
            {
              ko: '네, 먼저 카드를 기계 위에 올려놓으세요.',
              en: 'Yes, first please place the card on the machine.',
              w: '네=yes=네;먼저=first=먼저;카드를=card=카드;기계=machine=기계;위에=on top=위;올려놓으세요=please place=올려놓다',
              g: 'oops',
              hint: 'You are placing your own card, so say 올려놓을게요 (I will place it).'
            }
          ]
        },
        c: {
          t: [
            '충전이 완료됐어요! 이제 다시 개찰구를 통과해 보세요.',
            'Recharging is complete! Now try passing through the gate again.',
            '충전이=recharging=충전;완료됐어요=is complete=완료되다;이제=now=이제;다시=again=다시;개찰구를=gate=개찰구;통과해=pass through=통과하다;보세요=try=보다'
          ],
          c: [
            {
              ko: '초록 불이 켜졌어요! 도와주셔서 정말 고마워요.',
              en: 'The green light turned on! Thank you so much for helping.',
              w: '초록=green=초록;불이=light=불;켜졌어요=turned on=켜지다;도와주셔서=for helping=도와주다;정말=really=정말;고마워요=thank you=고마워요',
              g: 'best',
              to: 'end',
              also: ['잘 돼요! 고마워요', '정말 감사합니다']
            },
            {
              ko: '이제 환승도 문제없이 할 수 있어요.',
              en: 'Now I can transfer without any problem too.',
              w: '이제=now=이제;환승도=transfer too=환승;문제없이=without problem=문제;할=do=하다;수=way=수;있어요=can=있어요',
              g: 'ok',
              to: 'end',
              also: ['잘 지나갔어요']
            },
            {
              ko: '초록 불이 꺼졌어요! 도와주셔서 정말 고마워요.',
              en: 'The green light turned off! Thank you so much for helping.',
              w: '초록=green=초록;불이=light=불;꺼졌어요=turned off=꺼지다;도와주셔서=for helping=도와주다;정말=really=정말;고마워요=thank you=고마워요',
              g: 'oops',
              hint: '켜졌어요 means "turned on" (success!), whereas 꺼졌어요 means "turned off".'
            }
          ]
        },
        end: {
          t: [
            '별말씀을요! 조심히 잘 가세요.',
            'You are welcome! Travel safely.',
            '별말씀을요=not at all=별말씀;조심히=safely=조심하다;잘=well=잘;가세요=go=가세요'
          ],
          end: true
        }
      }
    },

    hotel: {
      label: 'Unexpected twist',
      start: 'a',
      nodes: {
        a: {
          t: [
            '네, 프런트입니다. 무슨 일이 있으신가요?',
            'Yes, this is the front desk. Is something the matter?',
            '네=yes=네;프런트입니다=this is front desk=프런트;무슨=what=무슨;일이=matter=일;있으신가요=is there=있다'
          ],
          c: [
            {
              ko: '방 열쇠 카드가 작동하지 않아서 문이 안 열려요.',
              en: 'The room keycard does not work, so the door will not open.',
              w: '방=room=방;열쇠=key=열쇠;카드가=card=카드;작동하지=work=작동하다;않아서=because not=않다;문이=door=문;안=not=안;열려요=opens=열리다',
              g: 'best',
              to: 'b',
              also: ['카드 키가 안 돼요', '문이 안 열려요']
            },
            {
              ko: '방 카드 키를 다시 설정해 주실 수 있어요?',
              en: 'Could you reset the room keycard for me?',
              w: '방=room=방;카드=card=카드;키를=key=키;다시=again=다시;설정해=set=설정하다;주실=give=주다;수=way=수;있어요=can=있어요',
              g: 'ok',
              to: 'b',
              also: ['키를 다시 해 주세요']
            },
            {
              ko: '방 열쇠 카드가 작동해서 문이 안 열려요.',
              en: 'Because the room keycard works, the door will not open.',
              w: '방=room=방;열쇠=key=열쇠;카드가=card=카드;작동해서=because it works=작동하다;문이=door=문;안=not=안;열려요=opens=열리다',
              g: 'oops',
              hint: 'Use 작동하지 않아서 (because it does NOT work) to explain why the door won\'t open.'
            }
          ]
        },
        b: {
          t: [
            '죄송합니다. 새 카드로 바로 발급해 드릴게요. 몇 호실이세요?',
            'I am sorry. I will issue a new card right away. What room number are you in?',
            '죄송합니다=I am sorry=죄송합니다;새=new=새;카드로=as card=카드;바로=right away=바로;발급해=issue=발급하다;드릴게요=I will do for you=드리다;몇=what=몇;호실이세요=room number=호실'
          ],
          c: [
            {
              ko: '칠백이호예요. 신분증 보여 드릴까요?',
              en: 'It is room 702. Shall I show you my ID?',
              w: '칠백이호예요=it is room 702=호;신분증=ID card=신분증;보여=show=보여 주다;드릴까요=shall I=드리다',
              g: 'best',
              to: 'c',
              also: ['칠백이호입니다', '여권 보여 드릴까요?']
            },
            {
              ko: '칠백이호에 묵고 있어요.',
              en: 'I am staying in room 702.',
              w: '칠백이호에=in room 702=호;묵고=staying=묵다;있어요=am=있어요',
              g: 'ok',
              to: 'c',
              also: ['칠백이호예요']
            },
            {
              ko: '칠백이호예요. 신분증 보여 주세요.',
              en: 'It is room 702. Please show me your ID.',
              w: '칠백이호예요=it is room 702=호;신분증=ID card=신분증;보여=show=보여 주다;주세요=please=주세요',
              g: 'oops',
              hint: 'Offer to show your own ID with 보여 드릴까요? (shall I show you?), not 보여 주세요.'
            }
          ]
        },
        c: {
          t: [
            '확인되었습니다. 새 카드 두 장 드릴게요.',
            'Confirmed. I will give you two new cards.',
            '확인되었습니다=confirmed=확인되다;새=new=새;카드=card=카드;두=two=둘;장=sheets (counter)=장;드릴게요=I will give you=드리다'
          ],
          c: [
            {
              ko: '감사합니다. 혹시 내일 체크아웃을 한 시간 늦출 수 있어요?',
              en: 'Thank you. By any chance, can I push back tomorrow\'s checkout by one hour?',
              w: '감사합니다=thank you=감사합니다;혹시=by any chance=혹시;내일=tomorrow=내일;체크아웃을=checkout=체크아웃;한=one=하나;시간=hour=시간;늦출=delay=늦추다;수=way=수;있어요=can=있어요',
              g: 'best',
              to: 'end',
              also: ['레이트 체크아웃 돼요?', '감사합니다']
            },
            {
              ko: '빠르게 도와주셔서 감사합니다.',
              en: 'Thank you for helping me quickly.',
              w: '빠르게=quickly=빠르다;도와주셔서=for helping=도와주다;감사합니다=thank you=감사합니다',
              g: 'ok',
              to: 'end',
              also: ['고맙습니다']
            },
            {
              ko: '감사합니다. 혹시 내일 체크아웃을 한 시 늦출 수 있어요?',
              en: 'Thank you. Can I delay tomorrow\'s checkout by one o\'clock?',
              w: '감사합니다=thank you=감사합니다;혹시=by any chance=혹시;내일=tomorrow=내일;체크아웃을=checkout=체크아웃;한=one=하나;시=o\'clock=시;늦출=delay=늦추다;수=way=수;있어요=can=있어요',
              g: 'oops',
              hint: 'For a duration ("one hour"), use 시간 (한 시간), whereas 시 means o\'clock.'
            }
          ]
        },
        end: {
          t: [
            '네, 열두 시까지 편하게 쉬세요!',
            'Yes, please rest comfortably until twelve o\'clock!',
            '네=yes=네;열두=twelve=열둘;시까지=until o\'clock=시;편하게=comfortably=편해요;쉬세요=please rest=쉬다'
          ],
          end: true
        }
      }
    },

    pharmacy: {
      label: 'Unexpected twist',
      start: 'a',
      nodes: {
        a: {
          t: [
            '죄송하지만 찾으시는 감기약이 방금 다 나갔어요.',
            'I am sorry, but the cold medicine you are looking for just sold out.',
            '죄송하지만=sorry but=죄송하다;찾으시는=looking for=찾다;감기약이=cold medicine=감기약;방금=just now=방금;다=all=다;나갔어요=went out (sold out)=나가다'
          ],
          c: [
            {
              ko: '그럼 성분이 비슷한 다른 약이 있어요?',
              en: 'Then is there another medicine with similar ingredients?',
              w: '그럼=then=그럼;성분이=ingredients=성분;비슷한=similar=비슷하다;다른=other=다른;약이=medicine=약;있어요=is there=있어요',
              g: 'best',
              to: 'b',
              also: ['비슷한 약 있어요?', '다른 약 추천해 주세요']
            },
            {
              ko: '목이 아픈데 좋은 약을 추천해 주세요.',
              en: 'My throat hurts, so please recommend a good medicine.',
              w: '목이=throat=목;아픈데=hurts so=아파요;좋은=good=좋아요;약을=medicine=약;추천해=recommend=추천하다;주세요=please=주세요',
              g: 'ok',
              to: 'b',
              also: ['목 아픈 약 주세요']
            },
            {
              ko: '그럼 성분이 비슷한 다른 약을 드세요.',
              en: 'Then please take another medicine with similar ingredients.',
              w: '그럼=then=그럼;성분이=ingredients=성분;비슷한=similar=비슷하다;다른=other=다른;약을=medicine=약;드세요=please take=먹어요',
              g: 'oops',
              hint: '드세요 tells the pharmacist to take it! Ask if they have an alternative: 비슷한 다른 약이 있어요?'
            }
          ]
        },
        b: {
          t: [
            '네, 이 약이 효과가 같아요. 식사 후에 드셔야 해요.',
            'Yes, this medicine has the same effect. You must take it after meals.',
            '네=yes=네;이=this=이;약이=medicine=약;효과가=effect=효과;같아요=is same=같다;식사=meal=식사;후에=after=후;드셔야=must take (polite)=먹어요;해요=do=해요'
          ],
          c: [
            {
              ko: '하루에 몇 번, 몇 알씩 먹어야 해요?',
              en: 'How many times a day, and how many pills each time should I take?',
              w: '하루에=per day=하루;몇=how many=몇;번=times=번;몇=how many=몇;알씩=pills each=알;먹어야=must take=먹어요;해요=do=해요',
              g: 'best',
              to: 'c',
              also: ['어떻게 먹어요?', '하루에 몇 번 먹어요?']
            },
            {
              ko: '혹시 먹으면 졸린 성분도 들어 있어요?',
              en: 'By any chance, does it contain an ingredient that makes you sleepy?',
              w: '혹시=by any chance=혹시;먹으면=if you take=먹어요;졸린=sleepy=졸리다;성분도=ingredient too=성분;들어=contained=들다;있어요=is=있어요',
              g: 'ok',
              to: 'c',
              also: ['졸려요?']
            },
            {
              ko: '하루에 몇 번, 몇 개씩 사야 해요?',
              en: 'How many times a day, how many items must I buy?',
              w: '하루에=per day=하루;몇=how many=몇;번=times=번;몇=how many=몇;개씩=items each=개;사야=must buy=사요;해요=do=해요',
              g: 'oops',
              hint: 'Pills are counted with 알 (몇 알씩) and taken with 먹어야 해요 (must take), not 사야 해요.'
            }
          ]
        },
        c: {
          t: [
            '하루 세 번, 한 알씩 드세요. 따뜻한 물도 많이 마시고요.',
            'Take one pill each, three times a day. And drink plenty of warm water too.',
            '하루=day=하루;세=three=셋;번=times=번;한=one=하나;알씩=pill each=알;드세요=please take=먹어요;따뜻한=warm=따뜻해요;물도=water too=물;많이=a lot=많이;마시고요=drink and=마셔요'
          ],
          c: [
            {
              ko: '자세히 설명해 주셔서 감사합니다. 빨리 나을게요.',
              en: 'Thank you for explaining in detail. I will get well soon.',
              w: '자세히=in detail=자세하다;설명해=explain=설명하다;주셔서=for doing=주다;감사합니다=thank you=감사합니다;빨리=quickly=빨리;나을게요=I will recover=낫다',
              g: 'best',
              to: 'end',
              also: ['감사합니다', '설명 고마워요']
            },
            {
              ko: '네, 알겠습니다. 푹 쉴게요.',
              en: 'Yes, understood. I will rest well.',
              w: '네=yes=네;알겠습니다=understood=알겠어요;푹=deeply=푹;쉴게요=I will rest=쉬다',
              g: 'ok',
              to: 'end',
              also: ['네, 감사합니다']
            },
            {
              ko: '자세히 설명해 주셔서 감사합니다. 빨리 나으세요.',
              en: 'Thank you for explaining in detail. Please get well soon.',
              w: '자세히=in detail=자세하다;설명해=explain=설명하다;주셔서=for doing=주다;감사합니다=thank you=감사합니다;빨리=quickly=빨리;나으세요=please get well=낫다',
              g: 'oops',
              hint: '나으세요 wishes someone else to recover! You are the one with the cold, so say 나을게요 (I will recover).'
            }
          ]
        },
        end: {
          t: [
            '건강 조심하시고 어서 쾌차하세요!',
            'Take care of your health and get well soon!',
            '건강=health=건강;조심하시고=take care and=조심하다;어서=quickly=어서;쾌차하세요=get well soon=쾌차하다'
          ],
          end: true
        }
      }
    },

    friend: {
      label: 'Unexpected twist',
      start: 'a',
      nodes: {
        a: {
          t: [
            '어떡하지? 갑자기 소나기가 내려서 공원 소풍을 못 갈 것 같아.',
            'What should we do? A sudden shower started, so I do not think we can go on the park picnic.',
            '어떡하지=what to do=어떡하다;갑자기=suddenly=갑자기;소나기가=rain shower=소나기;내려서=because falling=내리다;공원=park=공원;소풍을=picnic=소풍;못=cannot=못;갈=go=가요;것=thing=것;같아=seems=같다'
          ],
          c: [
            {
              ko: '괜찮아! 근처 아늑한 북카페로 갈까?',
              en: 'It is okay! Shall we go to a cozy book cafe nearby?',
              w: '괜찮아=it is okay=괜찮아요;근처=nearby=근처;아늑한=cozy=아늑하다;북카페로=to a book cafe=북카페;갈까=shall we go=가요',
              g: 'best',
              to: 'b',
              also: ['북카페 갈래?', '실내로 가자']
            },
            {
              ko: '그럼 우리 집에서 영화 보면서 쉴까?',
              en: 'Then shall we relax and watch a movie at my place?',
              w: '그럼=then=그럼;우리=our, my=우리;집에서=at home=집;영화=movie=영화;보면서=while watching=봐요;쉴까=shall we rest=쉬다',
              g: 'ok',
              to: 'b',
              also: ['집에서 영화 볼까?']
            },
            {
              ko: '괜찮아! 우산 없이 공원으로 뛰어가자.',
              en: 'It is okay! Let us run to the park without umbrellas.',
              w: '괜찮아=it is okay=괜찮아요;우산=umbrella=우산;없이=without=없다;공원으로=to the park=공원;뛰어가자=let us run=뛰어가다',
              g: 'oops',
              hint: 'In a heavy rain shower without umbrellas, suggest an indoor plan like a book cafe (북카페로 갈까?).'
            }
          ]
        },
        b: {
          t: [
            '좋은 생각이야! 그런데 나 지갑을 집에 두고 온 것 같아.',
            'Good idea! Wait, I think I left my wallet at home.',
            '좋은=good=좋아요;생각이야=is thought=생각;그런데=by the way=그런데;나=I=나;지갑을=wallet=지갑;집에=at home=집;두고=left=두다;온=came=와요;것=thing=것;같아=seems=같다'
          ],
          c: [
            {
              ko: '걱정 마, 오늘은 내가 살게. 다음에 네가 사 줘.',
              en: 'Do not worry, it is on me today. Buy me next time.',
              w: '걱정=worry=걱정;마=do not=말다;오늘은=today=오늘;내가=I=나;살게=I will buy=사요;다음에=next time=다음;네가=you=너;사=buy=사요;줘=give=주다',
              g: 'best',
              to: 'c',
              also: ['내가 낼게', '걱정하지 마']
            },
            {
              ko: '나도 현금은 없는데 카드가 있으니까 괜찮아.',
              en: 'I do not have cash either, but I have a card so it is fine.',
              w: '나도=I too=나;현금은=cash=현금;없는데=do not have but=없어요;카드가=card=카드;있으니까=since I have=있어요;괜찮아=it is fine=괜찮아요',
              g: 'ok',
              to: 'c',
              also: ['카드 있으니까 괜찮아']
            },
            {
              ko: '걱정 마, 오늘은 네가 다 내.',
              en: 'Do not worry, you pay for everything today.',
              w: '걱정=worry=걱정;마=do not=말다;오늘은=today=오늘;네가=you=너;다=all=다;내=pay=내다',
              g: 'oops',
              hint: 'Your friend forgot their wallet! Offer to treat them with 내가 살게 (I will buy / it is on me).'
            }
          ]
        },
        c: {
          t: [
            '고마워! 따뜻한 코코아 마시면서 수다 떨자.',
            'Thanks! Let us chat while drinking warm cocoa.',
            '고마워=thanks=고마워요;따뜻한=warm=따뜻해요;코코아=cocoa=코코아;마시면서=while drinking=마셔요;수다=chat=수다;떨자=let us chatter=떨다'
          ],
          c: [
            {
              ko: '응, 비 오는 날에는 실내 카페가 최고지!',
              en: 'Yeah, on a rainy day an indoor cafe is the best!',
              w: '응=yeah=응;비=rain=비;오는=coming=오다;날에는=on days=날;실내=indoor=실내;카페가=cafe=카페;최고지=is the best=최고',
              g: 'best',
              to: 'end',
              also: ['카페가 최고지', '얼른 들어가자']
            },
            {
              ko: '좋아, 창가 자리에 앉아서 빗소리 듣자.',
              en: 'Sounds good, let us sit by the window and listen to the rain.',
              w: '좋아=sounds good=좋아요;창가=window side=창가;자리에=at seat=자리;앉아서=sit and=앉아요;빗소리=rain sound=빗소리;듣자=let us listen=듣다',
              g: 'ok',
              to: 'end',
              also: ['창가에 앉자']
            },
            {
              ko: '응, 비 오는 날에는 공원 벤치가 최고지!',
              en: 'Yeah, on a rainy day a park bench is the best!',
              w: '응=yeah=응;비=rain=비;오는=coming=오다;날에는=on days=날;공원=park=공원;벤치가=bench=벤치;최고지=is the best=최고',
              g: 'oops',
              hint: 'We just moved indoors because of the rain—say 실내 카페가 최고지! (an indoor cafe is the best!).'
            }
          ]
        },
        end: {
          t: [
            '갑자기 계획이 바뀌어도 같이 있으니까 정말 즐겁다!',
            'Even when plans change suddenly, it is really fun because we are together!',
            '갑자기=suddenly=갑자기;계획이=plan=계획;바뀌어도=even if changes=바뀌다;같이=together=같이;있으니까=because we are=있어요;정말=really=정말;즐겁다=is fun=즐겁다'
          ],
          end: true
        }
      }
    }
  };

  root.TOWN_TIER3 = TOWN_TIER3;
})(typeof window !== 'undefined' ? window : globalThis);
