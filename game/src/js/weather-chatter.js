/* ============================================================================
   weather-chatter.js — M5 Weather & Tide Korean Chatter
   Exposes window.WeatherChatter = { WEATHERS, TIDES, CHATTER, getChatter }
   ============================================================================ */
(function(root){
  'use strict';

  var WEATHERS = {
    morning: {
      id: 'morning',
      ko: '상쾌한 아침',
      en: 'Fresh morning',
      w: '상쾌한=fresh, crisp=상쾌해요;아침=morning=아침'
    },
    sunset: {
      id: 'sunset',
      ko: '붉은 노을',
      en: 'Crimson sunset',
      w: '붉은=crimson, red=붉어요;노을=sunset glow=노을'
    },
    rain: {
      id: 'rain',
      ko: '촉촉한 비',
      en: 'Gentle rain',
      w: '촉촉한=moist, gentle=촉촉해요;비=rain=비'
    },
    starlight: {
      id: 'starlight',
      ko: '별빛 밤',
      en: 'Starlit night',
      w: '별빛=starlight=별빛;밤=night=밤'
    },
    aurora: {
      id: 'aurora',
      ko: '바다 오로라',
      en: 'Ocean aurora',
      w: '바다=sea, ocean=바다;오로라=aurora=오로라'
    }
  };

  var TIDES = {
    low: {
      id: 'low',
      ko: '썰물',
      en: 'Low tide',
      w: '썰물=low tide (ebb tide)=썰물'
    },
    mid: {
      id: 'mid',
      ko: '중간 물때',
      en: 'Mid tide',
      w: '중간=middle=중간;물때=tide time=물때'
    },
    high: {
      id: 'high',
      ko: '밀물',
      en: 'High tide',
      w: '밀물=high tide (rising tide)=밀물'
    }
  };

  var CHATTER = [
    // Morning
    {
      id: 'morn_1',
      weather: 'morning',
      tide: null,
      speaker: 'Shelly',
      ko: '아침 공기가 정말 상쾌해요.',
      en: 'The morning air is really fresh.',
      w: '아침=morning=아침;공기가=air=공기;정말=really=정말;상쾌해요=is refreshing=상쾌해요',
      special: '오늘의 첫 인사예요!'
    },
    {
      id: 'morn_2',
      weather: 'morning',
      tide: null,
      speaker: 'Lumi',
      ko: '해가 뜨니까 바다가 반짝여요.',
      en: 'Since the sun is rising, the sea is sparkling.',
      w: '해가=the sun=해;뜨니까=since it rises=뜨다;바다가=the sea=바다;반짝여요=sparkles=반짝여요',
      special: '아침 산책하기 좋은 시간이에요.'
    },
    {
      id: 'morn_3',
      weather: 'morning',
      tide: 'low',
      speaker: 'Harbor Baker',
      ko: '아침 썰물 때 조개가 잘 보여요.',
      en: 'At morning low tide, you can see shells clearly.',
      w: '아침=morning=아침;썰물=low tide=썰물;때=time=때;조개가=shells=조개;잘=well=잘;보여요=are visible=보여요',
      special: '모래사장을 천천히 걸어 보세요.'
    },

    // Sunset
    {
      id: 'sun_1',
      weather: 'sunset',
      tide: null,
      speaker: 'Shelly',
      ko: '하늘의 노을이 정말 예뻐요.',
      en: 'The sunset glow in the sky is really pretty.',
      w: '하늘의=of the sky=하늘;노을이=sunset glow=노을;정말=really=정말;예뻐요=is pretty=예뻐요',
      special: '사진을 한 장 찍어 볼까요?'
    },
    {
      id: 'sun_2',
      weather: 'sunset',
      tide: null,
      speaker: 'Cafe Owner',
      ko: '해 질 녘에 따뜻한 차가 최고예요.',
      en: 'Warm tea is the best at sunset.',
      w: '해=sun=해;질=setting=지다;녘에=around the time=녘;따뜻한=warm=따뜻해요;차가=tea=차;최고예요=is the best=최고',
      special: '유자차 한 잔 어때요?'
    },
    {
      id: 'sun_3',
      weather: 'sunset',
      tide: 'high',
      speaker: 'Lumi',
      ko: '밀물 위로 붉은 빛이 비쳐요.',
      en: 'Red light reflects over the high tide.',
      w: '밀물=high tide=밀물;위로=above, over=위;붉은=red=붉어요;빛이=light=빛;비쳐요=shines, reflects=비쳐요',
      special: '파도 소리가 아주 부드러워요.'
    },

    // Rain
    {
      id: 'rain_1',
      weather: 'rain',
      tide: null,
      speaker: 'Shelly',
      ko: '밖에 비가 와요. 우산 챙기세요.',
      en: 'It is raining outside. Please take an umbrella.',
      w: '밖에=outside=밖;비가=rain=비;와요=comes (falls)=와요;우산=umbrella=우산;챙기세요=please pack, take=챙기다',
      special: '빗소리를 들으면서 쉬어요.'
    },
    {
      id: 'rain_2',
      weather: 'rain',
      tide: null,
      speaker: 'Restaurant Server',
      ko: '비 오는 날에는 파전이 맛있어요.',
      en: 'On rainy days, savory pancakes are delicious.',
      w: '비=rain=비;오는=coming=오다;날에는=on days=날;파전이=scallion pancake=파전;맛있어요=is delicious=맛있어요',
      special: '따뜻한 국물 요리도 좋아요.'
    },
    {
      id: 'rain_3',
      weather: 'rain',
      tide: 'mid',
      speaker: 'Lumi',
      ko: '빗방울이 바다 위에 동그랗게 떨어져요.',
      en: 'Raindrops fall in circles onto the sea.',
      w: '빗방울이=raindrops=빗방울;바다=sea=바다;위에=on top of=위;동그랗게=roundly=동그랗다;떨어져요=fall=떨어져요',
      special: '촉촉한 바다 냄새가 나요.'
    },

    // Starlight
    {
      id: 'star_1',
      weather: 'starlight',
      tide: null,
      speaker: 'Lumi',
      ko: '밤하늘에 별이 정말 많아요.',
      en: 'There are really many stars in the night sky.',
      w: '밤하늘에=in the night sky=밤하늘;별이=stars=별;정말=really=정말;많아요=are many=많아요',
      special: '별자리를 같이 찾아봐요.'
    },
    {
      id: 'star_2',
      weather: 'starlight',
      tide: null,
      speaker: 'Shelly',
      ko: '조용한 밤바다가 마음을 편하게 해 줘요.',
      en: 'The quiet night sea puts my mind at ease.',
      w: '조용한=quiet=조용해요;밤바다가=night sea=밤바다;마음을=mind, heart=마음;편하게=comfortably=편해요;해=make, do=하다;줘요=gives (for me)=주다',
      special: '등불 축제 준비도 잘 되고 있어요.'
    },
    {
      id: 'star_3',
      weather: 'starlight',
      tide: 'low',
      speaker: 'Pier Guide',
      ko: '밤 썰물에는 모래길이 넓게 열려요.',
      en: 'At night low tide, the sand path opens wide.',
      w: '밤=night=밤;썰물에는=at low tide=썰물;모래길이=sand path=모래길;넓게=widely=넓어요;열려요=opens=열려요',
      special: '작은 등불을 들고 걸어요.'
    },

    // Aurora
    {
      id: 'aur_1',
      weather: 'aurora',
      tide: null,
      speaker: 'Lumi',
      ko: '하늘에서 초록빛 오로라가 춤춰요.',
      en: 'Green aurora light dances in the sky.',
      w: '하늘에서=in the sky=하늘;초록빛=green light=초록빛;오로라가=the aurora=오로라;춤춰요=dances=춤춰요',
      special: '아주 드문 행운의 밤이에요!'
    },
    {
      id: 'aur_2',
      weather: 'aurora',
      tide: null,
      speaker: 'Shelly',
      ko: '이런 밤은 평생 기억에 남을 거예요.',
      en: 'A night like this will stay in memory forever.',
      w: '이런=like this=이런;밤은=night=밤;평생=for a lifetime=평생;기억에=in memory=기억;남을=remain=남다;거예요=will=거예요',
      special: '소원을 하나 빌어 보세요.'
    },
    {
      id: 'aur_3',
      weather: 'aurora',
      tide: 'high',
      speaker: 'Subway Friend',
      ko: '밀물 거울에 오로라가 두 배로 보여요.',
      en: 'The aurora shows twice in the high-tide mirror.',
      w: '밀물=high tide=밀물;거울에=in the mirror=거울;오로라가=the aurora=오로라;두=two=둘;배로=times (fold)=배;보여요=is seen=보여요',
      special: '숨을 크게 들이마셔 보세요.'
    },

    // Tide-focused reactions (any weather)
    {
      id: 'tide_low_1',
      weather: null,
      tide: 'low',
      speaker: 'Shelly',
      ko: '지금은 썰물이에요. 갯벌이 넓어요.',
      en: 'It is low tide now. The mudflat is wide.',
      w: '지금은=now=지금;썰물이에요=it is low tide=썰물;갯벌이=mudflat=갯벌;넓어요=is wide=넓어요',
      special: '작은 게들이 인사하고 있어요.'
    },
    {
      id: 'tide_mid_1',
      weather: null,
      tide: 'mid',
      speaker: 'Lumi',
      ko: '지금은 물이 서서히 바뀌는 때예요.',
      en: 'Now is the time when the water slowly changes.',
      w: '지금은=now=지금;물이=the water=물;서서히=slowly=서서히;바뀌는=changing=바뀌다;때예요=is the time=때',
      special: '배를 타기 딱 좋은 물때예요.'
    },
    {
      id: 'tide_high_1',
      weather: null,
      tide: 'high',
      speaker: 'Shelly',
      ko: '지금은 밀물이에요. 파도가 가까이 와요.',
      en: 'It is high tide now. The waves come close.',
      w: '지금은=now=지금;밀물이에요=it is high tide=밀물;파도가=waves=파도;가까이=close, near=가까이;와요=come=와요',
      special: '부두 끝에서 시원한 바람이 불어요.'
    }
  ];

  function getChatter(weather, tide, options){
    var opts = options || {};
    var wKey = typeof weather === 'string' && WEATHERS[weather] ? weather : null;
    var tKey = typeof tide === 'string' && TIDES[tide] ? tide : null;

    var exact = [];
    var weatherOnly = [];
    var tideOnly = [];

    for(var i = 0; i < CHATTER.length; i++){
      var item = CHATTER[i];
      if(wKey && tKey && item.weather === wKey && item.tide === tKey){
        exact.push(item);
      } else if(wKey && item.weather === wKey && item.tide === null){
        weatherOnly.push(item);
      } else if(tKey && item.tide === tKey && item.weather === null){
        tideOnly.push(item);
      }
    }

    var pool = exact.concat(weatherOnly).concat(tideOnly);
    if(!pool.length) pool = CHATTER.slice();

    if(opts.all) return pool.slice();
    var idx = typeof opts.index === 'number' ? Math.abs(Math.floor(opts.index)) % pool.length : 0;
    return pool[idx];
  }

  root.WeatherChatter = {
    WEATHERS: WEATHERS,
    TIDES: TIDES,
    CHATTER: CHATTER,
    getChatter: getChatter
  };
})(typeof window !== 'undefined' ? window : globalThis);
