'use strict';

// 1. データ定義：食材名は重複させず、献立は登録済み食材のみを使う。
const ingredients = [
  { name: '豚肉', quantity: 200, unit: 'g' },
  { name: 'キャベツ', quantity: 0.5, unit: '玉' },
  { name: '卵', quantity: 6, unit: '個' },
  { name: '玉ねぎ', quantity: 2, unit: '個' },
  { name: 'もやし', quantity: 1, unit: '袋' }
];

// cookpadId は照合用。料理名は検索しやすい一般名に統一。
// kcalPerServing は調味料を含む1人分。推定値には estimatedCalories を付ける。
// minutes は調理時間の目安。amounts は主な食材の1人分 [数量, 単位]、null は適量。
// 人数が曖昧な場合は概算（例：大人2人＋幼児1人は大人2.5人分）。
const recipes = [
  {
    name: '豚肉とキャベツ炒め',
    cookpadId: '27005912',
    kcalPerServing: 390,
    estimatedCalories: true,
    minutes: 15,
    amounts: {
      '豚肉': [100, 'g'],
      'キャベツ': [125, 'g']
    }
  },
  {
    name: '豚肉とキャベツの蒸し物',
    cookpadId: '26844869',
    kcalPerServing: 250,
    estimatedCalories: true,
    minutes: 15,
    amounts: {
      '豚肉': [100, 'g'],
      'キャベツ': [100, 'g']
    }
  },
  {
    name: '卵焼き',
    cookpadId: '27016312',
    kcalPerServing: 125,
    estimatedCalories: true,
    minutes: 10,
    amounts: {
      '卵': [1.5, '個']
    }
  },
  {
    name: '豚肉ともやし炒め',
    cookpadId: '27020864',
    kcalPerServing: 295,
    estimatedCalories: true,
    minutes: 10,
    amounts: {
      '豚肉': [100, 'g'],
      'もやし': [100, 'g']
    }
  },
  {
    name: '玉ねぎの卵炒め',
    cookpadId: '26829055',
    kcalPerServing: 235,
    estimatedCalories: true,
    minutes: 10,
    amounts: {
      '玉ねぎ': [210, 'g'],
      '卵': [1, '個']
    }
  },
  {
    name: '小松菜とえのきの中華サラダ',
    cookpadId: '17320108',
    kcalPerServing: 33,
    minutes: 10,
    amounts: {
      '小松菜': [70, 'g'],
      'えのき': [15, 'g'],
      'ミニトマト': [2, '個']
    }
  },
  {
    name: '蒸し鶏とキャベツのポン酢がけ',
    cookpadId: '19545006',
    kcalPerServing: 281,
    minutes: 25,
    amounts: {
      '鶏むね肉': [0.5, '枚'],
      'ねぎ': null,
      'キャベツ': null
    }
  },
  {
    name: 'ミックス野菜のオムレツ',
    cookpadId: '19624094',
    kcalPerServing: 405,
    minutes: 10,
    amounts: {
      'ミックスベジタブル': null,
      '卵': [1.5, '個']
    }
  },
  {
    name: '豆腐パンケーキ',
    cookpadId: '19695277',
    kcalPerServing: 375,
    minutes: 20,
    amounts: {
      '豆腐': [75, 'g'],
      'ホットケーキミックス': [75, 'g'],
      '牛乳': [25, 'ml'],
      '卵': [0.5, '個']
    }
  },
  {
    name: 'なすと豚ひき肉のスタミナ丼',
    cookpadId: '19815934',
    kcalPerServing: 1261,
    minutes: 20,
    amounts: {
      'ご飯': [300, 'g'],
      'なす': [1, '本'],
      '豚ひき肉': [200, 'g'],
      '卵': [1, '個'],
      'ねぎ': null
    }
  },
  {
    name: '揚げなすと薬味のそうめん',
    cookpadId: '19827006',
    kcalPerServing: 249,
    minutes: 20,
    amounts: {
      'そうめん': [1, '束'],
      'なす': [0.5, '本'],
      'オクラ': [1, '本'],
      'みょうが': [1, '個'],
      '大葉': [2, '枚'],
      'ミニトマト': [2, '個']
    }
  },
  {
    name: '豚の角煮丼',
    cookpadId: '19916246',
    kcalPerServing: 469,
    minutes: 15,
    amounts: {
      '豚の角煮': [0.5, '袋'],
      'チンゲン菜': [1, '束'],
      '卵': [1, '個'],
      'ご飯': null
    }
  },
  {
    name: '豚ニラチヂミ',
    cookpadId: '19995067',
    kcalPerServing: 591,
    minutes: 20,
    amounts: {
      '豚ひき肉': [50, 'g'],
      '豚肉': [40, 'g'],
      'ニラ': [0.25, '束'],
      'キムチ': [25, 'g'],
      '小麦粉': [50, 'g'],
      '片栗粉': [25, 'g'],
      '卵': [0.5, '個']
    }
  },
  {
    name: 'さんまの香味焼き',
    cookpadId: '20117681',
    kcalPerServing: 317,
    minutes: 20,
    amounts: {
      'さんま': [1, '尾'],
      '大葉': [1.5, '枚'],
      '大根': [2.5, '大さじ'],
      '米粉': null
    }
  },
  {
    name: '小松菜のポタージュ',
    cookpadId: '20168831',
    kcalPerServing: 121,
    minutes: 25,
    amounts: {
      '小松菜': [0.25, '束'],
      '玉ねぎ': [0.125, '個'],
      'じゃがいも': [0.25, '個'],
      '牛乳': [75, 'ml']
    }
  },
  {
    name: 'カニカマと夏野菜のジュレ',
    cookpadId: '20182306',
    kcalPerServing: 29,
    minutes: 60,
    amounts: {
      'なす': [0.25, '本'],
      'ミニトマト': [2, '個'],
      'オクラ': [1, '本'],
      'コーン': [7.5, 'g'],
      'カニカマ': [1, '本'],
      '粉寒天': [0.75, 'g']
    }
  },
  {
    name: 'きのこのペペロンチーノ風',
    cookpadId: '20182399',
    kcalPerServing: 43,
    minutes: 10,
    amounts: {
      'しめじ': [25, 'g'],
      'エリンギ': [25, 'g'],
      'しいたけ': [15, 'g'],
      'にんにく': [0.25, '片']
    }
  },
  {
    name: '中華春雨サラダ',
    cookpadId: '20209879',
    kcalPerServing: 114,
    minutes: 15,
    amounts: {
      '春雨': [10, 'g'],
      'きゅうり': [0.25, '本'],
      'ハム': [0.5, '枚'],
      '卵': [0.25, '個']
    }
  },
  {
    name: 'ゴーヤのおひたし',
    cookpadId: '20216671',
    kcalPerServing: 18,
    minutes: 10,
    amounts: {
      'ゴーヤ': [40, 'g']
    }
  },
  {
    name: '枝豆とささみのおろし和え',
    cookpadId: '20252142',
    kcalPerServing: 85,
    minutes: 15,
    amounts: {
      '枝豆': [20, 'g'],
      '鶏ささみ': [1, '本'],
      '大根': null
    }
  },
  {
    name: 'ひじきと黒豆の炊き込みご飯',
    cookpadId: '20548959',
    kcalPerServing: 632,
    minutes: 60,
    amounts: {
      'ひじき': [30, 'g'],
      '黒豆': [50, 'g'],
      '油揚げ': [20, 'g'],
      'にんじん': [40, 'g'],
      '米': [1, '合']
    }
  },
  {
    name: 'サンラータン',
    cookpadId: '20604735',
    kcalPerServing: 103,
    minutes: 15,
    amounts: {
      'チンゲン菜': [0.25, '株'],
      'にんじん': [0.125, '本'],
      '豆腐': [0.25, '丁'],
      'ねぎ': [0.25, '本'],
      'しいたけ': [0.75, '個'],
      '卵': [0.25, '個']
    }
  },
  {
    name: 'ピーマンとちくわの煮物',
    cookpadId: '20642956',
    kcalPerServing: 101,
    minutes: 15,
    amounts: {
      'ピーマン': [3, '個'],
      'にんじん': [0.25, '本'],
      'ちくわ': [1, '本']
    }
  },
  {
    name: '鶏ひき肉のピーマン詰め',
    cookpadId: '20643220',
    kcalPerServing: 220,
    minutes: 25,
    amounts: {
      'ピーマン': [2, '個'],
      '玉ねぎ': [15, 'g'],
      'ねぎ': [15, 'g'],
      '鶏ひき肉': [60, 'g'],
      '卵': [15, 'g']
    }
  },
  {
    name: '牛肉とごぼうの卵とじ丼',
    cookpadId: '20731615',
    kcalPerServing: 676,
    minutes: 20,
    amounts: {
      'ごぼう': [15, 'g'],
      '牛肉': [100, 'g'],
      '卵': [1, '個'],
      'ご飯': [1, '杯'],
      '三つ葉': null
    }
  },
  {
    name: 'ミニトマトの冷製パスタ',
    cookpadId: '20732282',
    kcalPerServing: 507,
    minutes: 20,
    amounts: {
      'パスタ': [100, 'g'],
      'ミニトマト': [6, '個'],
      'クレソン': [3, '本']
    }
  },
  {
    name: '糸こんにゃくのチャプチェ風',
    cookpadId: '20755769',
    kcalPerServing: 223,
    minutes: 20,
    amounts: {
      '糸こんにゃく': [100, 'g'],
      '豚肉': [50, 'g'],
      'キムチ': [40, 'g'],
      'にんじん': [30, 'g'],
      'もやし': [25, 'g'],
      'ピーマン': [0.5, '個'],
      'キャベツ': [25, 'g'],
      'たけのこ': [15, 'g']
    }
  },
  {
    name: '玉ねぎのステーキ',
    cookpadId: '20759363',
    kcalPerServing: 365,
    minutes: 15,
    amounts: {
      '玉ねぎ': [1, '個'],
      'ベーコン': [30, 'g'],
      'にんにく': [1, '片'],
      'アスパラガス': [2, '本'],
      'ミニトマト': [3, '個']
    }
  },
  {
    name: 'じゃがいものチーズガレット',
    cookpadId: '20895671',
    kcalPerServing: 816,
    minutes: 20,
    amounts: {
      'じゃがいも': [3, '個'],
      'ハム': [4, '枚'],
      'ウインナー': [3, '本'],
      'チーズ': [70, 'g']
    }
  },
  {
    name: '夏野菜のラタトゥイユ',
    cookpadId: '20930081',
    kcalPerServing: 141,
    minutes: 30,
    amounts: {
      'なす': [0.5, '本'],
      'ズッキーニ': [0.25, '本'],
      'ピーマン': [1, '個'],
      'きゅうり': [0.5, '本'],
      '玉ねぎ': [0.25, '個'],
      'トマト': [0.5, '個'],
      'にんにく': [0.5, '片']
    }
  },
  {
    name: '釜玉うどん',
    cookpadId: '21019383',
    kcalPerServing: 366,
    minutes: 5,
    amounts: {
      'うどん': [1, '玉'],
      '卵': [1, '個'],
      '韓国のり': null,
      'ねぎ': null
    }
  },
  {
    name: '油揚げのピザ風',
    cookpadId: '21084465',
    kcalPerServing: 241,
    minutes: 15,
    amounts: {
      '油揚げ': [1, '枚'],
      'チーズ': [20, 'g'],
      'ミニトマト': [2, '個'],
      'ベーコン': [7.5, 'g'],
      'なす': [0.125, '個']
    }
  },
  {
    name: 'イカとトマトの大葉炒め',
    cookpadId: '21212497',
    kcalPerServing: 75,
    minutes: 15,
    amounts: {
      'イカ': [0.25, '杯'],
      'トマト': [0.5, '個'],
      '大葉': [5, '枚']
    }
  },
  {
    name: 'ホタテとほうれん草の炒め物',
    cookpadId: '21386821',
    kcalPerServing: 155,
    minutes: 15,
    amounts: {
      'ホタテ': [62.5, 'g'],
      'ほうれん草': [50, 'g'],
      'えのき': [25, 'g'],
      'ねぎ': [2.5, 'g']
    }
  },
  {
    name: 'かぼちゃとオクラのホイル焼き',
    cookpadId: '21450738',
    kcalPerServing: 105,
    minutes: 25,
    amounts: {
      'かぼちゃ': [27.5, 'g'],
      'オクラ': [7.5, 'g'],
      '玉ねぎ': [20, 'g'],
      'トマト': [20, 'g'],
      'ベーコン': [3.75, 'g']
    }
  },
  {
    name: '白菜と厚揚げの煮物',
    cookpadId: '21452015',
    kcalPerServing: 298,
    minutes: 20,
    amounts: {
      '白菜': [200, 'g'],
      '厚揚げ': [80, 'g'],
      '糸こんにゃく': [80, 'g']
    }
  },
  {
    name: '大豆とじゃがいもの青のり和え',
    cookpadId: '21508218',
    kcalPerServing: 151,
    minutes: 20,
    amounts: {
      'じゃがいも': [0.5, '個'],
      '大豆': [35, 'g'],
      '小麦粉': [0.5, '大さじ'],
      '青のり': null
    }
  },
  {
    name: '甘酒フレンチトースト',
    cookpadId: '21540713',
    kcalPerServing: 465,
    minutes: 20,
    amounts: {
      '食パン': [1, '枚'],
      '卵': [1, '個'],
      '甘酒': [80, 'ml']
    }
  },
  {
    name: 'さば缶パスタ',
    cookpadId: '21562234',
    kcalPerServing: 664,
    minutes: 15,
    amounts: {
      'パスタ': [100, 'g'],
      'さば味噌煮缶': [0.5, '缶'],
      'にんにく': [0.5, '片'],
      'ねぎ': [1, '本'],
      '大葉': [5, '枚']
    }
  },
  {
    name: '豚肉ともやしのキムチ風和え',
    cookpadId: '21581465',
    kcalPerServing: 199,
    minutes: 15,
    amounts: {
      '豚肉': [100, 'g'],
      'もやし': [100, 'g'],
      'ニラ': [0.5, '束']
    }
  },
  {
    name: '鶏もも肉のもやし添え',
    cookpadId: '21583069',
    kcalPerServing: 341,
    minutes: 25,
    amounts: {
      '鶏もも肉': [125, 'g'],
      'もやし': [100, 'g'],
      '水菜': [0.5, '株'],
      'きゅうり': [0.5, '本'],
      'トマト': [0.5, '個']
    }
  },
  {
    name: 'ツナと玉ねぎの巾着',
    cookpadId: '21618793',
    kcalPerServing: 245,
    minutes: 15,
    amounts: {
      '玉ねぎ': [0.25, '個'],
      'ツナ': [25, 'g'],
      '油揚げ': [1.5, '枚']
    }
  },
  {
    name: 'さつまいもの春巻き',
    cookpadId: '21639284',
    kcalPerServing: 337,
    minutes: 25,
    amounts: {
      'さつまいも': [75, 'g'],
      '牛乳': [15, 'ml'],
      '春巻きの皮': [1, '枚']
    }
  },
  {
    name: '白菜と豆腐のとろとろ煮',
    cookpadId: '21650952',
    kcalPerServing: 95,
    minutes: 15,
    amounts: {
      '白菜': [75, 'g'],
      '豆腐': [0.25, '丁'],
      'カニカマ': [1, '本']
    }
  },
  {
    name: '切り干し大根のナポリタン',
    cookpadId: '21671531',
    kcalPerServing: 156,
    minutes: 25,
    amounts: {
      '切り干し大根': [15, 'g'],
      '玉ねぎ': [50, 'g'],
      'ピーマン': [25, 'g'],
      'ベーコン': [20, 'g'],
      'チーズ': [0.5, '大さじ']
    }
  },
  {
    name: '切り干し大根のツナサラダ',
    cookpadId: '21671669',
    kcalPerServing: 199,
    minutes: 20,
    amounts: {
      '切り干し大根': [12, 'g'],
      'にんじん': [3, 'g'],
      'ツナ': [35, 'g'],
      '枝豆': [15, 'g']
    }
  },
  {
    name: 'えびとブロッコリーのオイスター煮',
    cookpadId: '21692164',
    kcalPerServing: 75,
    minutes: 10,
    amounts: {
      'えび': [50, 'g'],
      'ブロッコリー': [0.25, '房']
    }
  },
  {
    name: 'オイルサーディンとブロッコリーのパスタ',
    cookpadId: '21694344',
    kcalPerServing: 503,
    minutes: 20,
    amounts: {
      'パスタ': [100, 'g'],
      'ブロッコリー': [100, 'g'],
      'パプリカ': [0.25, '個'],
      'オイルサーディン': [0.25, '缶'],
      'にんにく': [0.5, '片']
    }
  },
  {
    name: 'ツナの冷や汁風',
    cookpadId: '21694472',
    kcalPerServing: 146,
    minutes: 10,
    amounts: {
      'ツナ': [35, 'g'],
      'きゅうり': [0.5, '本'],
      '豆腐': [75, 'g'],
      'みょうが': [1, '個'],
      '大葉': [1, '枚']
    }
  },
  {
    name: '鶏むね肉となすのおろし和え',
    cookpadId: '21695030',
    kcalPerServing: 244,
    minutes: 15,
    amounts: {
      '鶏むね肉': [50, 'g'],
      'なす': [50, 'g'],
      '大根': [50, 'g'],
      'ねぎ': null
    }
  },
  {
    name: '豚のみそ漬け',
    cookpadId: '21746981',
    kcalPerServing: 286,
    minutes: 45,
    amounts: {
      '豚肉': [100, 'g']
    }
  },
  {
    name: 'ハムと玉ねぎのマリネ',
    cookpadId: '21748210',
    kcalPerServing: 148,
    minutes: 20,
    amounts: {
      'ハム': [37.5, 'g'],
      '玉ねぎ': [0.0625, '個'],
      'ミニトマト': [1, '個']
    }
  },
  {
    name: 'ブリの照り焼き',
    cookpadId: '21858608',
    kcalPerServing: 289,
    minutes: 20,
    amounts: {
      'ブリ': [1, '切れ'],
      'ねぎ': [6, 'cm'],
      'エリンギ': [1, '本'],
      'パプリカ': [0.125, '個'],
      '小麦粉': [0.5, '大さじ']
    }
  },
  {
    name: 'もやしと小松菜のごま油和え',
    cookpadId: '21859724',
    kcalPerServing: 178,
    minutes: 10,
    amounts: {
      'もやし': [100, 'g'],
      '小松菜': [0.75, '株'],
      'キャベツ': [50, 'g']
    }
  },
  {
    name: 'なすとカニカマのマリネ',
    cookpadId: '22119696',
    kcalPerServing: 41,
    minutes: 20,
    amounts: {
      'なす': [50, 'g'],
      'カニカマ': [10, 'g']
    }
  },
  {
    name: 'もやしともずくの和え物',
    cookpadId: '22222307',
    kcalPerServing: 32,
    minutes: 10,
    amounts: {
      'もやし': [50, 'g'],
      'もずく酢': [25, 'g'],
      'わかめ': [1.5, 'g']
    }
  },
  {
    name: '鶏むね肉のゆずこしょう焼き',
    cookpadId: '22266300',
    kcalPerServing: 123,
    minutes: 20,
    amounts: {
      '鶏むね肉': [80, 'g']
    }
  },
  {
    name: 'おから入りポテトサラダ',
    cookpadId: '22288444',
    kcalPerServing: 107,
    minutes: 25,
    amounts: {
      'じゃがいも': [25, 'g'],
      'おからパウダー': [5, 'g'],
      'にんじん': [10, 'g'],
      'きゅうり': [10, 'g'],
      'ハム': [0.5, '枚']
    }
  },
  {
    name: '肉だんごと小松菜のパスタ',
    cookpadId: '22554595',
    kcalPerServing: 649,
    minutes: 20,
    amounts: {
      'パスタ': [100, 'g'],
      '肉だんご': [125, 'g'],
      'チーズ': null,
      '小松菜': [20, 'g']
    }
  },
  {
    name: '鶏ささみのオレンジマリネ',
    cookpadId: '24602638',
    kcalPerServing: 127,
    minutes: 25,
    amounts: {
      '鶏ささみ': [27.5, 'g'],
      '玉ねぎ': [0.125, '個'],
      'にんじん': [1 / 6, '本'],
      'ピーマン': [0.25, '個'],
      'オレンジ': [0.25, '個']
    }
  },
  {
    name: 'ツナとミックス野菜のピラフ',
    cookpadId: '23912293',
    kcalPerServing: 323,
    minutes: 60,
    amounts: {
      '米': [75, 'g'],
      'ミックスベジタブル': [25, 'g'],
      'ツナ': [0.5, '缶']
    }
  },
  {
    name: 'まぐろとろろ丼',
    cookpadId: '24008957',
    kcalPerServing: 733,
    minutes: 15,
    amounts: {
      'ご飯': [150, 'g'],
      'まぐろ': [100, 'g'],
      '大葉': [2, '枚'],
      'みょうが': [1, '本'],
      '長芋': [100, 'g'],
      '卵': [1, '個'],
      'ねぎ': [10, 'g']
    }
  },
  {
    name: 'しらすとほうれん草のバター炒め',
    cookpadId: '24057771',
    kcalPerServing: 68,
    minutes: 10,
    amounts: {
      'ほうれん草': [50, 'g'],
      'しめじ': [25, 'g'],
      'しらす': [10, 'g']
    }
  },
  {
    name: '春菊とツナのサラダ',
    cookpadId: '24319429',
    kcalPerServing: 79,
    minutes: 10,
    amounts: {
      '春菊': [32, 'g'],
      'にんじん': [8, 'g'],
      '玉ねぎ': [8, 'g'],
      'コーン': [16, 'g'],
      'ツナ': [16, 'g']
    }
  },
  {
    name: 'ごぼうと小松菜の中華和え',
    cookpadId: '24323853',
    kcalPerServing: 40,
    minutes: 15,
    amounts: {
      'ごぼう': [22, 'g'],
      'にんじん': [22, 'g'],
      '小松菜': [22, 'g']
    }
  },
  {
    name: '納豆の油揚げはさみ焼き',
    cookpadId: '24357551',
    kcalPerServing: 156,
    minutes: 15,
    amounts: {
      '油揚げ': [0.5, '袋'],
      '納豆': [1, 'パック'],
      'ねぎ': null,
      '長芋': [25, 'g']
    }
  },
  {
    name: '生姜とニラのうどん',
    cookpadId: '24456647',
    kcalPerServing: 299,
    minutes: 10,
    amounts: {
      'うどん': [1, '玉'],
      'ニラ': [0.25, '束'],
      'しょうが': [1, '小さじ']
    }
  },
  {
    name: '鶏もも肉と春キャベツの和風炒め',
    cookpadId: '24537919',
    kcalPerServing: 254,
    minutes: 15,
    amounts: {
      '鶏もも肉': [80, 'g'],
      'キャベツ': [50, 'g']
    }
  },
  {
    name: 'ブロッコリーのシーフード炒め',
    cookpadId: '24569548',
    kcalPerServing: 129,
    minutes: 10,
    amounts: {
      'ブロッコリー': [60, 'g'],
      'シーフードミックス': [50, 'g']
    }
  },
  {
    name: 'もやしとパプリカのツナ和え',
    cookpadId: '24569589',
    kcalPerServing: 107,
    minutes: 10,
    amounts: {
      'もやし': [25, 'g'],
      'ツナ': [35, 'g'],
      'パプリカ': [30, 'g']
    }
  },
  {
    name: '大根とわかめのキムチ和え',
    cookpadId: '24569712',
    kcalPerServing: 61,
    minutes: 10,
    amounts: {
      '大根': [60, 'g'],
      'わかめ': [2.5, 'g']
    }
  },
  {
    name: '豚肉の野菜きのこ巻き',
    cookpadId: '24617696',
    kcalPerServing: 405,
    minutes: 25,
    amounts: {
      '豚肉': [90, 'g'],
      'にんじん': [0.125, '本'],
      'いんげん': [2, '本'],
      'エリンギ': [1, '本']
    }
  },
  {
    name: 'しいたけのチーズ焼き',
    cookpadId: '24772950',
    kcalPerServing: 99,
    minutes: 10,
    amounts: {
      'しいたけ': [2, '本'],
      'チーズ': [20, 'g'],
      'ねぎ': null
    }
  },
  {
    name: '枝豆と梅の炊き込みご飯',
    cookpadId: '25618722',
    kcalPerServing: 301,
    minutes: 60,
    amounts: {
      '米': [75, 'g'],
      '梅干し': [15, 'g'],
      '枝豆': [15, 'g'],
      'しらす': [10, 'g']
    }
  },
  {
    name: 'あさりとしいたけの佃煮',
    cookpadId: '25830388',
    kcalPerServing: 69,
    minutes: 15,
    amounts: {
      'あさり': [20, 'g'],
      'しいたけ': [2, '個'],
      'しょうが': [5, 'g']
    }
  }
];

// レシピにだけ登場する食材も選択できるようにする。
const registeredNames = new Set(ingredients.map(item => item.name));
for (const recipe of recipes) {
  for (const name of Object.keys(recipe.amounts)) {
    if (registeredNames.has(name)) continue;
    ingredients.push({ name, quantity: null, unit: '' });
    registeredNames.add(name);
  }
}

// 2. DOM参照：繰り返し取得せず、初回にまとめて取得する。
const ingredientForm = document.getElementById('ingredient-form');
const ingredientList = document.getElementById('ingredient-list');
const servingsInput = document.getElementById('servings');
const recipeResults = document.getElementById('recipe-results');
const ingredientTemplate = document.getElementById('ingredient-template');
const recipeTemplate = document.getElementById('recipe-template');

// 3. 検索処理：画面操作と分離し、食材の順序に依存しない判定を行う。
function searchRecipes(selectedIngredients) {
  // チェックした食材と献立の材料を、食材名検索と同じルールで比較する。
  const selected = new Set(selectedIngredients.map(normalizeIngredientName));

  // 未選択の場合は例外として全献立を返す。
  if (selected.size === 0) {
    return recipes;
  }

  return recipes.filter(recipe =>
    Object.keys(recipe.amounts).every(name => selected.has(normalizeIngredientName(name)))
  );
  
}

function getSelectedIngredients() {
  return new FormData(ingredientForm).getAll('ingredient');
}

const detailsDialog = document.getElementById('details-dialog');
const detailsForm = document.getElementById('details-form');
const detailsTitle = document.getElementById('details-title');

// カタカナとひらがなを統一
function normalizeIngredientName(text) {
  return text
    .normalize('NFKC')
    .toLowerCase()
    .trim()
    .replace(/[ァ-ヶ]/g, char =>
      String.fromCharCode(char.charCodeAt(0) - 0x60)
    );
}

const nameField = document.getElementById('name-field');
const nameInput = detailsForm.elements.ingredientName;
const ingredientSearch = document.getElementById('ingredient-search');
const dateFields = [
  [detailsForm.elements.purchasedOn, '購入日'],
  [detailsForm.elements.bestBefore, '賞味期限'],
  [detailsForm.elements.useBy, '消費期限']
];

function setFieldError(field, message) {
  const error = document.getElementById(field.getAttribute('aria-describedby'));
  error.textContent = message;
  if (message) field.setAttribute('aria-invalid', 'true');
  else field.removeAttribute('aria-invalid');
}

function clearDetailsErrors() {
  for (const field of detailsForm.querySelectorAll('[aria-invalid="true"]')) {
    setFieldError(field, '');
  }
}

// UTCの日付ではなく、利用者の端末での今日を上限にする。
function updatePurchaseLimit() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  detailsForm.elements.purchasedOn.max = [now.getFullYear(), month, day].join('-');
}

function isValidStockAmount(value) {
  if (!value || value === '適量') return true;

  // 数量と単位は別々に検証する。単位だけの入力やゼロ除算は認めない。
  const match = value.match(/^(半|\d+\s*\/\s*\d+|\d*\.\d+|\d+)\s*([a-zA-Z一-龯ァ-ヶー]*)$/u);
  if (!match) return false;
  const [, quantity, unit] = match;
  if (unit && !stockUnits.has(unit.toLowerCase())) return false;
  if (quantity === '半') return Boolean(unit);
  return Number.isFinite(parseAmount(quantity));
}

function validateDetails() {
  clearDetailsErrors();
  updatePurchaseLimit();
  if (!nameInput.disabled) {
    const name = normalizeIngredientName(nameInput.value);
    if (!name) {
      setFieldError(nameInput, '食材名を入力してください');
    } else if (ingredients.some(item => normalizeIngredientName(item.name) === name)) {
      setFieldError(nameInput, '同じ食材名が既に存在します');
    }
  }

  const amount = detailsForm.elements.amount;
  const value = amount.value.normalize('NFKC').trim();
  if (/\p{Script=Hiragana}/u.test(value)) {
    setFieldError(amount, '残量・分量にひらがなは使用できません。例：200g、2個、半玉');
  } else if (!isValidStockAmount(value)) {
    setFieldError(amount, '残量・分量は0以上の数と単位で入力してください。例：200g、1/2玉、半玉');
  }

  // 空欄を飛ばし、それまでに入力した最も遅い日付と比べる。同日は許可する。
  let latest;
  for (const [field, label] of dateFields) {
    if (field.validity.badInput) {
      setFieldError(field, label + 'を正しく入力してください');
    } else if (field.validity.rangeOverflow) {
      setFieldError(field, '購入日は今日以前の日付を選択してください');
    } else if (field.value) {
      if (latest && field.valueAsNumber < latest.time) {
        setFieldError(field, label + 'は' + latest.label + 'と同じ日か、それより後にしてください');
      } else {
        latest = { time: field.valueAsNumber, label };
      }
    }
  }

  const firstError = detailsForm.querySelector('[aria-invalid="true"]');
  if (firstError) {
    firstError.focus();
    firstError.scrollIntoView({ block: 'center' });
  }
  return !firstError;
}

detailsForm.addEventListener('input', ({ target }) => {
  if (target.type === 'date') {
    for (const [field] of dateFields) setFieldError(field, '');
  } else if (target.hasAttribute('aria-invalid')) {
    setFieldError(target, '');
  }
});

detailsForm.elements.purchasedOn.addEventListener('focus', updatePurchaseLimit);

function openDetails(ingredient = null, quantityLabel = null) {
  const adding = ingredient === null;
  const fields = detailsForm.elements;
  detailsForm.reset();
  updatePurchaseLimit();
  clearDetailsErrors();
  nameField.hidden = !adding;
  nameInput.disabled = !adding;
  detailsTitle.textContent = adding ? '食材を追加' : ingredient.name + 'の詳細';

  if (adding) {
    nameInput.value = recipeDialog.open ? '' : ingredientSearch.value.trim();
  } else {
    fields.amount.value = ingredient.quantity === null ? '' : quantityLabel.textContent;
    fields.bestBefore.value = ingredient.bestBefore ?? '';
    fields.useBy.value = ingredient.useBy ?? '';
    fields.purchasedOn.value = ingredient.purchasedOn ?? '';
  }

  detailsForm.onsubmit = event => {
    event.preventDefault();
    if (!validateDetails()) return;

    const details = {
      quantity: fields.amount.value.trim() || null,
      unit: '',
      bestBefore: fields.bestBefore.value,
      useBy: fields.useBy.value,
      purchasedOn: fields.purchasedOn.value
    };

    if (adding) {
      const newIngredient = { name: nameInput.value.trim(), ...details };
      addIngredient(newIngredient);
    } else {
      Object.assign(ingredient, details);
      quantityLabel.textContent = ingredient.quantity ?? '未設定';
      updateExpiry(quantityLabel.closest('.ingredient-option'));
    }
    detailsDialog.close();
  };

  detailsDialog.showModal();
  if (adding) nameInput.focus();
}

document.getElementById('add-ingredient').addEventListener('click', () => openDetails());
document.getElementById('cancel-details').addEventListener('click', () => detailsDialog.close());

// 4. 表示処理：既存のチェック状態を保つため、追加した行だけを先頭に挿入する。
function addIngredient(ingredient) {
  if (ingredients.length === 0) ingredientList.replaceChildren();
  ingredients.unshift(ingredient);
  ingredientSearch.value = '';
  ingredientList.prepend(createIngredientRow(ingredient));
  ingredientList.scrollTop = 0;
}

// チェック状態を唯一の情報源として、検索条件にかかわらず選択中の食材を表示する。
const summary = document.getElementById('selection-summary');
const tags = document.getElementById('selection-tags');
function renderSelection() {
  const checked = ingredientList.querySelectorAll('input:checked');
  summary.hidden = checked.length === 0;
  document.getElementById('selection-count').textContent = '選択中：' + checked.length + '件';
  tags.replaceChildren();
  checked.forEach((checkbox, index) => {
    const tag = document.createElement('button');
    tag.type = 'button';
    tag.textContent = checkbox.value + ' ×';
    tag.setAttribute('aria-label', checkbox.value + 'の選択を解除');
    tag.addEventListener('click', () => {
      checkbox.click();
      const next = tags.children[index] ?? tags.lastElementChild ?? ingredientSearch;
      next.focus();
    });
    tags.append(tag);
  });
}

ingredientList.addEventListener('change', renderSelection);
new MutationObserver(renderSelection).observe(ingredientList, { childList: true });

const ingredientByRow = new WeakMap();

function updateExpiry(row, now = new Date()) {
  const { bestBefore, useBy } = ingredientByRow.get(row);
  const label = row.querySelector('.expiry-label');
  // 日付欄は YYYY-MM-DD。端末の現地日付で、期限の翌日から表示する。
  const today = now.toLocaleDateString('sv-SE');
  if (useBy && useBy < today) {
    row.dataset.expired = 'useBy';
    label.textContent = '消費期限切れ';
  } else if (bestBefore && bestBefore < today) {
    row.dataset.expired = 'bestBefore';
    label.textContent = '賞味期限切れ';
  } else {
    delete row.dataset.expired;
    label.textContent = '';
  }
}

// 日付が変わったときも、チェック状態や検索条件を保って表示だけ更新する。
let expiryTimer;
function refreshExpiry() {
  clearTimeout(expiryTimer);
  const now = new Date();
  ingredientList.querySelectorAll('.ingredient-option').forEach(row => updateExpiry(row, now));
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  expiryTimer = setTimeout(refreshExpiry, midnight - now);
}
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) refreshExpiry();
});

function createIngredientRow(ingredient) {
  const item = ingredientTemplate.content.cloneNode(true);
  const row = item.querySelector('.ingredient-option');
  ingredientByRow.set(row, ingredient);
  updateExpiry(row);
  const checkbox = item.querySelector('input');
  checkbox.value = ingredient.name;
  checkbox.checked = false;
  const detailsButton = item.querySelector('.details-button');
  const quantityLabel = item.querySelector('.ingredient-quantity');
  detailsButton.setAttribute('aria-label', ingredient.name + 'の詳細');
  detailsButton.addEventListener('click', () => openDetails(ingredient, quantityLabel));
  const deleteButton = item.querySelector('.delete-button');
  deleteButton.setAttribute('aria-label', ingredient.name + 'を削除');
  deleteButton.addEventListener('click', () => {
    if (!window.confirm(ingredient.name + 'を削除しますか？')) return;

    ingredients.splice(ingredients.indexOf(ingredient), 1);
    deleteButton.closest('.ingredient-option').remove();
    if (ingredients.length === 0) {
      ingredientList.textContent = '食材がありません。';
    }
    renderRecipes(searchRecipes(getSelectedIngredients()));
  });
  item.querySelector('.ingredient-name').textContent = ingredient.name;
  item.querySelector('.ingredient-quantity').textContent =
    ingredient.quantity === null ? '未設定' : `${ingredient.quantity}${ingredient.unit}`;
  return item;
}

function renderIngredients() {
  ingredientList.replaceChildren(...ingredients.map(createIngredientRow));
}

// 小さい分母から探すと、2/4 は 1/2 のように約分して表示できる。
function formatFraction(value) {
  const whole = Math.floor(value);
  const fraction = value - whole;

  for (let denominator = 1; denominator <= 16; denominator++) {
    const numerator = Math.round(fraction * denominator);
    if (Math.abs(fraction - numerator / denominator) > 0.0005) continue;

    if (numerator === 0) return String(whole);
    if (numerator === denominator) return String(whole + 1);
    const prefix = whole > 0 ? whole + 'と' : '';
    return prefix + numerator + '/' + denominator;
  }

  // 簡単な分数で表せない場合は、無理に近似しない。
  return String(Number(value.toFixed(2)));
}

function formatAmount(amount, servings) {
  if (amount === null) return '適量';

  const [quantity, unit] = amount;
  const total = quantity * servings;
  // 微量の食材は小数第2位で丸めず、有効数字で計算誤差を抑える。
  const spoon = unit === '大さじ' || unit === '小さじ';
  if (total > 0 && total < 0.01) {
    const small = Number(total.toPrecision(12));
    return spoon ? unit + small : small + unit;
  }

  if (['g', 'ml', 'cm'].includes(unit)) {
    return Number(total.toFixed(2)) + unit;
  }

  const value = formatFraction(total);
  return spoon ? unit + value : value + unit;
}

function renderRecipeDetails(card, recipe, servings) {
  const list = card.querySelector('.recipe-amounts');
  for (const [name, amount] of Object.entries(recipe.amounts)) {
    const item = document.createElement('li');
    item.textContent = name + '：' + formatAmount(amount, servings);
    list.append(item);
  }

  const prefix = recipe.estimatedCalories ? '推定 約' : '';
  card.querySelector('.recipe-calories').textContent =
    recipe.kcalPerServing === null ? '未設定' : '1人分：' + prefix + recipe.kcalPerServing + ' kcal';
  card.querySelector('.recipe-total-calories').textContent = servings > 1 && recipe.kcalPerServing !== null
    ? servings + '人分の合計：' + prefix + recipe.kcalPerServing * servings + ' kcal'
    : '';
}

// 人数だけを変えた場合は、開いている献立や検索結果を維持する。
let displayedRecipes = [];
const servingsError = document.getElementById('servings-error');
let lastValidServings = Number(servingsInput.defaultValue);

function updateServings() {
  if (servingsInput.validity.valid) {
    lastValidServings = servingsInput.valueAsNumber;
    servingsInput.removeAttribute('aria-invalid');
    servingsError.textContent = '';
  } else {
    servingsInput.setAttribute('aria-invalid', 'true');
    servingsError.textContent = '人数は1〜20の整数で入力してください。現在は' + lastValidServings + '人分を表示しています。';
  }

  recipeResults.querySelectorAll('.recipe-card').forEach((card, index) => {
    card.querySelector('.recipe-amounts').replaceChildren();
    renderRecipeDetails(card, displayedRecipes[index], lastValidServings);
  });
}

function renderRecipes(matchedRecipes) {
  displayedRecipes = matchedRecipes;
  const fragment = document.createDocumentFragment();

  if (matchedRecipes.length === 0) {
    const message = document.createElement('p');
    message.className = 'empty-message';
    message.textContent = '一致する献立がありません。';
    fragment.append(message);
  } else {
    for (const recipe of matchedRecipes) {
      const card = recipeTemplate.content.cloneNode(true);
      card.querySelector('.recipe-name').textContent = recipe.name;
      card.querySelector('.recipe-ingredients').textContent =
        `必要な食材：${Object.keys(recipe.amounts).join('、')}`;
      card.querySelector('.recipe-time').textContent = recipe.minutes === null ? '未設定' : '約' + recipe.minutes + '分';
      card.querySelector('.recipe-info h4').textContent = '主な材料と分量（目安）';
      const edit = card.querySelector('.edit-recipe');
      const remove = card.querySelector('.delete-recipe');
      edit.setAttribute('aria-label', recipe.name + 'を編集');
      remove.setAttribute('aria-label', recipe.name + 'を削除');
      edit.addEventListener('click', () => openRecipe(recipe));
      remove.addEventListener('click', () => deleteRecipe(recipe));
      fragment.append(card);
    }
  }

  recipeResults.replaceChildren(fragment);
  updateServings();
}

// 献立登録。最後の空行は、食材を選んだ時点で入力可能になる。
const recipeDialog = document.getElementById('recipe-dialog');
const recipeForm = document.getElementById('recipe-form');
const recipeRows = document.getElementById('recipe-rows');
const recipeError = document.getElementById('recipe-error');
const rowTemplate = document.getElementById('recipe-row-template');
const units = ['g', 'ml', '個', '本', '枚', '袋', '束', '玉', '株', '丁', '缶', '片',
  '切れ', '尾', '杯', '房', 'パック', '合', 'cm', '大さじ', '小さじ', '適量'];

const stockUnits = new Set([
  ...units.filter(unit => unit !== '適量' && !/\p{Script=Hiragana}/u.test(unit)),
  'kg', 'mg', 'l', 'dl', 'cc', 'グラム', 'キロ', 'リットル', 'ミリリットル',
  '箱', '瓶', '粒', '人前', '食', 'カップ', '匹', '切', '斤', '膳', '皿'
]);

let editingRecipe = null;

// 入力中の検索語と確定した食材名（data-selected）を区別する。
let foodListId = 0;
function setupFoodSearch(row) {
  const input = row.querySelector('.food');
  const list = row.querySelector('.food-options');
  list.id = 'food-list-' + (++foodListId);
  input.setAttribute('aria-controls', list.id);
  let active = -1;

  function close() {
    list.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
    active = -1;
  }

  function choose(name) {
    input.value = name;
    input.dataset.selected = name;
    close();
    if (input.hasAttribute('aria-invalid')) clearRecipeError();
    row.querySelector('button').disabled = false;
    row.querySelector('.unit').disabled = false;
    row.querySelector('.amount').disabled = row.querySelector('.unit').value === '適量';
    if (row === recipeRows.lastElementChild) appendRecipeRow();
  }

  function showOptions() {
    const keyword = input.value === input.dataset.selected ? '' : normalizeIngredientName(input.value);
    const used = new Set();
    for (const other of recipeRows.querySelectorAll('.food')) {
      if (other !== input && other.dataset.selected) {
        used.add(normalizeIngredientName(other.dataset.selected));
      }
    }

    close();
    list.replaceChildren();
    for (const { name } of ingredients) {
      const key = normalizeIngredientName(name);
      if (used.has(key) || !key.includes(keyword)) continue;

      const option = document.createElement('li');
      option.id = list.id + '-' + list.childElementCount;
      option.setAttribute('role', 'option');
      option.textContent = name;
      list.append(option);
    }
    if (!list.childElementCount) {
      const empty = document.createElement('li');
      empty.setAttribute('role', 'option');
      empty.setAttribute('aria-disabled', 'true');
      empty.textContent = '該当する食材がありません';
      list.append(empty);
    }

    list.hidden = false;
    list.scrollTop = 0;
    input.setAttribute('aria-expanded', 'true');
    const rect = input.getBoundingClientRect();
    const dialog = recipeDialog.getBoundingClientRect();
    list.classList.toggle('above', dialog.bottom - rect.bottom < 180 && rect.top - dialog.top > dialog.bottom - rect.bottom);
  }

  input.addEventListener('focus', () => {
    input.select();
    if (!input.hasAttribute('aria-invalid')) showOptions();
  });
  input.addEventListener('click', () => {
    if (list.hidden) showOptions();
    if (input.value === input.dataset.selected) input.select();
  });
  input.addEventListener('input', showOptions);
  input.addEventListener('blur', close);
  // 候補のクリックが完了するまで入力欄にフォーカスを残す。
  list.addEventListener('mousedown', event => event.preventDefault());
  list.addEventListener('click', event => {
    const option = event.target.closest('li:not([aria-disabled])');
    if (option) choose(option.textContent);
  });

  input.addEventListener('keydown', event => {
    if (event.isComposing || event.keyCode === 229) return;
    if (event.key === 'Escape' && !list.hidden) {
      event.preventDefault();
      input.value = input.dataset.selected || '';
      close();
      return;
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      if (!list.hidden && (active >= 0 || list.childElementCount === 1) && !list.firstElementChild.hasAttribute('aria-disabled')) {
        choose(list.children[Math.max(0, active)].textContent);
      }
      return;
    }
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    if (list.hidden) showOptions();
    if (list.firstElementChild.hasAttribute('aria-disabled')) return;
    const count = list.childElementCount;
    if (active >= 0) list.children[active].setAttribute('aria-selected', 'false');
    active = event.key === 'ArrowDown' ? (active + 1) % count : (active <= 0 ? count : active) - 1;
    const option = list.children[active];
    option.setAttribute('aria-selected', 'true');
    input.setAttribute('aria-activedescendant', option.id);
    option.scrollIntoView({ block: 'nearest' });
  });
}

function appendRecipeRow() {
  const row = rowTemplate.content.firstElementChild.cloneNode(true);
  setupFoodSearch(row);
  const amount = row.querySelector('.amount');
  const unit = row.querySelector('.unit');
  const remove = row.querySelector('button');
  for (const label of units) unit.add(new Option(label, label));

  unit.addEventListener('change', () => {
    amount.disabled = unit.value === '適量';
    if (amount.disabled) {
      amount.value = '';
      if (amount.hasAttribute('aria-invalid')) clearRecipeError();
    }
  });
  remove.addEventListener('click', () => {
    if (row.contains(recipeError)) clearRecipeError();
    row.remove();
  });
  recipeRows.append(row);
  return row;
}

function openRecipe(recipe = null) {
  editingRecipe = recipe;
  clearRecipeError();
  recipeForm.reset();
  recipeRows.replaceChildren();
  document.getElementById('recipe-title').textContent = recipe ? '献立を編集する' : '献立を追加する';

  if (recipe) {
    const fields = recipeForm.elements;
    fields.recipeName.value = recipe.name;
    fields.calories.value = recipe.kcalPerServing ?? '';
    fields.minutes.value = recipe.minutes ?? '';
    for (const [name, amount] of Object.entries(recipe.amounts)) {
      const row = appendRecipeRow();
      const food = row.querySelector('.food');
      food.value = name;
      food.dataset.selected = name;
      const unit = row.querySelector('.unit');
      unit.value = amount ? amount[1] : '適量';
      row.querySelector('.amount').value = amount ? amount[0] : '';
      unit.disabled = false;
      row.querySelector('.amount').disabled = !amount;
      row.querySelector('button').disabled = false;
    }
  }
  appendRecipeRow();
  recipeDialog.showModal();
  recipeDialog.scrollTop = 0;
}

function deleteRecipe(recipe) {
  if (!window.confirm('「' + recipe.name + '」を削除しますか？')) return;
  recipes.splice(recipes.indexOf(recipe), 1);
  renderRecipes(searchRecipes(getSelectedIngredients()));
  document.getElementById('recipe-status').textContent = recipe.name + 'を削除しました。';
}

document.getElementById('add-recipe').addEventListener('click', () => openRecipe());

document.getElementById('cancel-recipe').addEventListener('click', () => recipeDialog.close());
document.getElementById('register-ingredient').addEventListener('click', () => {
  openDetails();
});

// 小数と分数を、既存の分量表示で使える数値に変換する。
function parseAmount(text) {
  const value = text.normalize('NFKC').trim();
  if (/^\d+\s*\/\s*\d+$/.test(value)) {
    const [top, bottom] = value.split('/').map(Number);
    return top / bottom;
  }
  return /^(?:\d+\.?\d*|\.\d+)$/.test(value) ? Number(value) : NaN;
}

// 最初のエラーだけを該当する入力欄の近くに表示する。
function clearRecipeError() {
  const field = recipeForm.querySelector('[aria-invalid="true"]');
  if (field) {
    field.removeAttribute('aria-invalid');
    field.removeAttribute('aria-describedby');
  }
  recipeError.textContent = '';
  // 食材行を削除しても、次回使うメッセージ要素を残す。
  recipeForm.append(recipeError);
}

function showRecipeError(field, message) {
  const row = field.closest('.recipe-row');
  if (row) row.append(recipeError);
  else field.closest('label').after(recipeError);

  recipeError.textContent = message;
  field.setAttribute('aria-invalid', 'true');
  field.setAttribute('aria-describedby', recipeError.id);
  field.focus({ preventScroll: true });
  field.scrollIntoView({ block: 'center' });
}

recipeForm.addEventListener('input', event => {
  if (event.target.hasAttribute('aria-invalid')) clearRecipeError();
});

// 任意欄の空欄と不正な文字列を区別する。全角の数字も受け付ける。
function readOptionalInteger(field) {
  const text = field.value.trim().replace(/[０-９]/g, digit => digit.normalize('NFKC'));
  if (!text) return null;
  const value = Number(text);
  return /^[0-9]+$/.test(text) && Number.isSafeInteger(value) ? value : NaN;
}

recipeForm.addEventListener('submit', event => {
  event.preventDefault();
  clearRecipeError();
  const fields = recipeForm.elements;
  const name = fields.recipeName.value.trim();
  if (!name) {
    return showRecipeError(fields.recipeName, '献立名を入力してください');
  }
  const normalizedName = normalizeIngredientName(name);
  if (recipes.some(recipe => recipe !== editingRecipe && normalizeIngredientName(recipe.name) === normalizedName)) {
    return showRecipeError(fields.recipeName, '同じ献立名が既に存在します');
  }

  const amounts = Object.create(null);
  for (const row of recipeRows.children) {
    const input = row.querySelector('.food');
    const food = input.dataset.selected || '';
    if (input.value !== food) {
      return showRecipeError(input, '候補から食材を選択してください');
    }
    if (!food) continue;
    const unit = row.querySelector('.unit');
    const quantity = row.querySelector('.amount');
    const amount = parseAmount(quantity.value);
    if (unit.value !== '適量' && (!Number.isFinite(amount) || amount <= 0)) {
      return showRecipeError(quantity, food + 'の分量を正の数または分数で入力してください');
    }
    if (!unit.value) {
      return showRecipeError(unit, food + 'の単位を選択してください');
    }
    amounts[food] = unit.value === '適量' ? null : [amount, unit.value];
  }
  if (!Object.keys(amounts).length) {
    return showRecipeError(recipeRows.querySelector('.food'), '食材を1つ以上選択してください');
  }

  const kcalPerServing = readOptionalInteger(fields.calories);
  if (Number.isNaN(kcalPerServing)) {
    return showRecipeError(fields.calories, 'カロリーは0以上の整数で入力してください');
  }
  const minutes = readOptionalInteger(fields.minutes);
  if (Number.isNaN(minutes) || minutes === 0) {
    return showRecipeError(fields.minutes, '所要時間は1以上の整数で入力してください');
  }

  const recipe = { name, amounts, kcalPerServing, minutes };
  if (editingRecipe) {
    if (editingRecipe.estimatedCalories && editingRecipe.kcalPerServing === kcalPerServing) {
      recipe.estimatedCalories = true;
    }
    recipes[recipes.indexOf(editingRecipe)] = recipe;
  } else {
    recipes.unshift(recipe);
  }
  const matches = searchRecipes(getSelectedIngredients());
  renderRecipes(matches);
  const message = name + (editingRecipe ? 'を更新しました。' : 'を追加しました。');
  document.getElementById('recipe-status').textContent = matches.includes(recipe)
    ? message : message + '現在の食材の選択条件には一致しません。';
  recipeDialog.close();
});

// 絞り込みで隠れているチェックも対象にし、人数や食材の検索語は維持する。
const clearSelection = document.getElementById('clear-selection');
function updateClearSelection() {
  clearSelection.disabled = !ingredientList.querySelector('input:checked');
}

clearSelection.addEventListener('click', () => {
  for (const input of ingredientList.querySelectorAll('input:checked')) {
    input.checked = false;
  }
  ingredientList.dispatchEvent(new Event('change'));
  document.getElementById('recipe-status').textContent = '';
  renderRecipes(recipes);
});

ingredientList.addEventListener('change', updateClearSelection);
new MutationObserver(updateClearSelection).observe(ingredientList, { childList: true });
updateClearSelection();

// 5. イベント処理：チェック変更時ではなく、ボタン押下時だけ検索する。
function handleSearch(event) {
  document.getElementById('recipe-status').textContent = '';
  event.preventDefault();
  renderRecipes(searchRecipes(getSelectedIngredients()));
}

// 6. 初期化：リロードのたびに全チェックを解除し、全献立を表示する。
function initialize() {
  servingsInput.addEventListener('input', updateServings);
  servingsInput.addEventListener('invalid', event => {
    event.preventDefault();
    updateServings();
    servingsInput.focus();
  });
  renderIngredients();
  refreshExpiry();
  renderRecipes(recipes);
  ingredientForm.addEventListener('submit', handleSearch);
}

initialize();

document.getElementById('ingredient-list')
  .addEventListener('click', event => {

    // 詳細・削除・既存のチェック操作は除外
    if (event.target.closest('button, input, label')) {
      return;
    }

    // クリックされた食材カードを取得
    const card = event.target.closest('.ingredient-option');

    if (!card) return;

    const checkbox = card.querySelector(
      'input[type="checkbox"]'
    );

    if (checkbox && !checkbox.disabled) {
      checkbox.click();
    }
  });

  (() => {
  const search = document.getElementById('ingredient-search');
  const list = document.getElementById('ingredient-list');
  const status = document.getElementById('ingredient-search-status');

  if (!search || !list || !status) return;

  function filterIngredients() {
    const keyword = normalizeIngredientName(search.value);
    const cards = list.querySelectorAll('.ingredient-option');

    let count = 0;

    cards.forEach(card => {
      const name = card.querySelector('.ingredient-name');
      const matched = normalizeIngredientName(name.textContent).includes(keyword);

      card.hidden = !matched;

      if (matched) count++;
    });

    status.textContent = count > 0
      ? `${count}件の食材を表示中`
      : '該当する食材がありません。';
  }

  search.addEventListener('input', filterIngredients);

  list.addEventListener('change', event => {
  if (
    event.target.matches('input[name="ingredient"]') &&
    event.target.checked &&
    search.value !== ''
  ) {
    search.value = '';
    filterIngredients();
  }
});

  // 検索欄でEnterを押しても献立検索を実行しない
  search.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.isComposing) {
      event.preventDefault();
    }
  });

  // 食材の追加・削除にも対応
  const observer = new MutationObserver(filterIngredients);

  observer.observe(list, {
    childList: true
  });

  filterIngredients();
})();
