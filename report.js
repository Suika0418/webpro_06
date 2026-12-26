"use strict";

const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

let recipe = [
  {
    id: 1,
    name: "ゆで卵入りハンバーグ",
    recommend: 4,
    time: 30,
    protein: 35.4,
    fat: 45.8,
    carb: 18.6,
    image: "/public/images/hamburg.jpg",
    ingredients: [
      { name: "合いびき肉", amount: "300g", note: "" },
      { name: "卵", amount: "2個", note: "ゆで卵にする" },
      { name: "玉ねぎ", amount: "1/4個", note: "みじん切り" },
      { name: "パン粉", amount: "大さじ3", note: "" },
      { name: "牛乳", amount: "大さじ3", note: "" },
      { name: "塩", amount: "小さじ1/4", note: "" },
      { name: "こしょう", amount: "少々", note: "" },
      { name: "薄力粉", amount: "適量", note: "ゆで卵にまぶす" },
      { name: "サラダ油", amount: "大さじ1", note: "" },
      { name: "ケチャップ", amount: "大さじ3", note: "ソース用" },
      { name: "ウスターソース", amount: "大さじ1", note: "ソース用" },
      { name: "有塩バター", amount: "10g", note: "ソース用" }
    ],
    steps: [
      "冷蔵庫から出したばかりの卵を6分ゆでる",
      "ゆで卵を冷水で冷まして殻をむき，薄力粉をまぶす",
      "玉ねぎをみじん切りにし，600Wのレンジで30秒加熱する",
      "パン粉と牛乳を合わせ，ひき肉などと粘りが出るまで混ぜる",
      "肉だねを平たくのばし，ゆで卵を包んで形を整える",
      "焼き色をつけ，ふたをして弱火で蒸し焼きにする",
      "フライパンを拭き，ソースの材料を煮立ててソースを作る",
      "盛り付けてソースをかける"
    ]
  },
  {
    id: 2,
    name: "唐揚げ",
    recommend: 4,
    time: 50,
    protein: 26.9,
    fat: 30.1,
    carb: 24.5,
    image: "/public/images/karaage.jpg",
    ingredients: [
      { name: "鶏もも肉", amount: "1枚（300g）", note: "一口大に切る" },
      { name: "しょうゆ", amount: "大さじ1", note: "下味用" },
      { name: "酒", amount: "大さじ1", note: "下味用" },
      { name: "おろししょうが", amount: "2cm", note: "下味用" },
      { name: "おろしにんにく", amount: "2cm", note: "下味用" },
      { name: "片栗粉", amount: "大さじ3", note: "" },
      { name: "薄力粉", amount: "大さじ3", note: "" },
      { name: "サラダ油", amount: "適量", note: "揚げ油" },
    ],
    steps: [
      "鶏肉を一口大に切る",
      "下味の調味料を鶏肉にもみ込み，冷蔵庫で30分おく",
      "薄力粉と片栗粉をまぶす",
      "170℃の油で2分揚げる",
      "一度唐揚げを油からあげ，190℃の油で２度揚げする"
    ]
  },
  {
    id: 3,
    name: "チキン南蛮",
    recommend: 3,
    time: 20,
    protein: 30,
    fat: 49.1,
    carb: 21.3,
    image: "/public/images/nanban.jpg",
    ingredients: [
      { name: "鶏もも肉", amount: "1枚（250g）", note: "" },
      { name: "溶き卵", amount: "1個分", note: "" },
      { name: "薄力粉", amount: "適量", note: "" },
      { name: "塩こしょう", amount: "少々", note: "" },
      { name: "サラダ油", amount: "大さじ3", note: "" },
      { name: "ゆで卵", amount: "1個", note: "タルタルソース用" },
      { name: "玉ねぎ", amount: "1/4個（50g）", note: "タルタルソース用．みじん切り" },
      { name: "塩こしょう", amount: "少々", note: "タルタルソース用" },
      { name: "マヨネーズ", amount: "大さじ3", note: "タルタルソース用" },
      { name: "レモン汁", amount: "大さじ1", note: "タルタルソース用" },
      { name: "砂糖", amount: "大さじ2", note: "合わせ調味料" },
      { name: "酢", amount: "大さじ2", note: "合わせ調味料" },
      { name: "しょうゆ", amount: "大さじ2", note: "合わせ調味料" }
    ],
    steps: [
      "玉ねぎをみじん切りにして水に10分さらし，水気を切る",
      "玉ねぎを500Wで30秒ほど加熱する",
      "合わせ調味料を混ぜておく",
      "ゆで卵をつぶし，タルタルソースを作る",
      "鶏肉を切って塩こしょうし，薄力粉と溶き卵をつける",
      "油で両面を揚げ焼きにする",
      "余分な油を拭き，合わせ調味料をからめる",
      "盛り付けてタルタルソースをかける"
    ]
  },
  {
    id: 4,
    name: "ささみの天かす揚げ",
    recommend: 5,
    time: 20,
    protein: 22.5,
    fat: 13.2,
    carb: 10.5,
    image: "/public/images/sasami.jpg",
    ingredients: [
      { name: "ささみ", amount: "4本", note: "筋を取って半分に切る" },
      { name: "めんつゆ", amount: "大さじ1.5", note: "下味用" },
      { name: "酒", amount: "大さじ1", note: "下味用" },
      { name: "マヨネーズ", amount: "大さじ2", note: "" },
      { name: "片栗粉", amount: "大さじ3", note: "" },
      { name: "天かす", amount: "適量", note: "" }
    ],
    steps: [
      "ささみの筋を取って半分に切り，下味と一緒にビニール袋に入れてもみ込んで30分以上冷蔵庫にぶち込む",
      "マヨネーズと片栗粉をそのビニール袋に入れもむ",
      "天かすを全体にまぶす",
      "180℃の油で両面をきつね色に揚げる"
    ]
  },
  {
    id: 5,
    name: "鮭とほうれん草のポテトグラタン",
    recommend: 3,
    time: 40,
    protein: 18.1,
    fat: 15.7,
    carb: 44,
    image: "/public/images/gratin.jpg",
    ingredients: [
      { name: "じゃがいも", amount: "2個ぐらい", note: "5mm幅に切る" },
      { name: "玉ねぎ", amount: "100g", note: "薄切り" },
      { name: "ほうれん草", amount: "100~200g", note: "3cm幅に切る" },
      { name: "鮭", amount: "好きな量", note: "" },
      { name: "バター", amount: "5g", note: "鮭を焼く用" },
      { name: "バター", amount: "10g", note: "" },
      { name: "薄力粉", amount: "15g", note: "" },
      { name: "牛乳", amount: "200ml", note: "" },
      { name: "塩", amount: "少々", note: "" },
      { name: "ピザ用チーズ", amount: "50g", note: "" },
      { name: "パセリ（乾燥）", amount: "適量", note: "" },
      { name: "黒こしょう", amount: "適量", note: "" }
    ],
    steps: [
      "玉ねぎを薄切りにする",
      "じゃがいもを5mm幅に切り，レンジで柔らかくなるまで加熱する",
      "ほうれん草を綺麗な色になるまでゆでて水にさらし，絞って3cm幅に切る",
      "鮭を両面焼き，ほぐして皮と骨を取る",
      "玉ねぎを炒め，薄力粉を加えてさらに炒める",
      "牛乳を加えてとろみをつけ，塩で味を調えて鮭とほうれん草を混ぜる",
      "耐熱皿にじゃがいもと具を重ねて入れ，チーズをかける",
      "200℃のオーブンで焼き，パセリと黒こしょうを散らす"
    ]
  }
];

let years = [2024, 2025, 2026];

let radio = [
  {
    id: 1,
    name: "令和ロマン",
    boke: "髙比良くるま",
    tsukkomi: "松井ケムリ",
    detail: [ {year: 2024, rank: 1} ],
    programs: [
      {
        title: "令和ロマンのご様子",
        broadcast: "stand.fm",
        listen: [ {name: "stand.fm", cost: 0}, {name: "Spotify", cost: 0}, {name: "Apple Podcasts", cost: 0} ]
      },
      {
        title: "令和ロマンのUBUGOE",
        broadcast: "Artistspoken",
        listen: [ {name: "Artistspoken（個別会員）", cost: 550}, {name: "Artistspoken（プレミアム会員）", cost: 1200} ]
      }
    ]
  },
  {
    id: 2,
    name: "バッテリィズ",
    boke: "エース",
    tsukkomi: "寺家",
    detail: [ {year: 2024, rank: 2} ],
    programs: [
      {
        title: "バッテリィズのインズバ！",
        broadcast: "Artistspoken",
        listen: [ {name: "Artistspoken（個別会員）", cost: 550}, {name: "Artistspoken（プレミアム会員）", cost: 1200} ]
      },
      {
        title: "バッテリィズの東京ブルペン",
        broadcast: "ニッポン放送",
        listen: [ {name: "Apple Podcasts", cost: 0} ]
      },
      {
        title: "ビスケットブラザーズ × バッテリィズの金曜がっちゃんこ",
        broadcast: "ABCラジオ",
        listen: [ {name: "radikoプレミアム（エリアフリー）", cost: 385}, {name: "Apple Podcasts", cost: 0} ]
      }
    ]
  },
  {
    id: 3,
    name: "真空ジェシカ",
    boke: "川北茂澄",
    tsukkomi: "ガク",
    detail: [ {year: 2024, rank: 3}, {year: 2025, rank: 4}, {year: 2026, rank: 2} ],
    programs: [
      {
        title: "真空ジェシカのラジオ父ちゃん",
        broadcast: "TBSラジオ",
        listen: [ {name: "Spotify", cost: 0}, {name: "Apple Podcasts", cost: 0} ]
      },
      {
        title: "真空ジェシカのギガラジオ",
        broadcast: "YouTube",
        listen: [ {name: "YouTube", cost: 0} ]
      }
    ]
  },
  {
    id: 4,
    name: "エバース",
    boke: "佐々木隆史",
    tsukkomi: "町田和樹",
    detail: [ {year: 2024, rank: 4}, {year: 2025, rank: 3} ],
    programs: [
      {
        title: "エバースのモンキー125cc",
        broadcast: "stand.fm",
        listen: [ {name: "stand.fm", cost: 0} ]
      },
      {
        title: "エバースの野茂ラヂ雄",
        broadcast: "Artistspoken",
        listen: [ {name: "Artistspoken（個別会員）", cost: 550}, {name: "Artistspoken（プレミアム会員）", cost: 1200} ]
      },
      {
        title: "GURU GURU!（木曜日）",
        broadcast: "J-WAVE",
        listen: [ {name: "radiko", cost: 0} ]
      }
    ]
  },
  {
    id: 5,
    name: "ヤーレンズ",
    boke: "楢原真樹",
    tsukkomi: "出井隼之介",
    detail: [ {year: 2024, rank: 5}, {year: 2025, rank: 5}, {year: 2026, rank: 5} ],
    programs: [
      {
        title: "ヤーレンズのオールナイトニッポン0(ZERO)",
        broadcast: "ニッポン放送",
        listen: [ {name: "radiko", cost: 0} ]
      },
      {
        title: "ツギハギ月曜日〜ヤーレンズのダダダ団!〜",
        broadcast: "ABCラジオ",
        listen: [ {name: "radikoプレミアム（エリアフリー）", cost: 385}, {name: "Apple Podcasts", cost: 0} ]
      },
      {
        title: "ヤーレンズの一生ボケても怒られないサッカーの話",
        broadcast: "Podcast",
        listen: [ {name: "Spotify", cost: 0}, {name: "Apple Podcasts", cost: 0} ]
      },
      {
        title: "パンサー向井の＃ふらっと（隔週木曜日）",
        broadcast: "TBSラジオ",
        listen: [ {name: "radiko", cost: 0}, {name: "Apple Podcasts", cost: 0} ]
      }
    ]
  },
  {
    id: 6,
    name: "トム・ブラウン",
    boke: "みちお",
    tsukkomi: "布川ひろき",
    detail: [ {year: 2024, rank: 6} ],
    programs: [
      {
        title: "トム・ブラウンのニッポン放送圧縮計画",
        broadcast: "ニッポン放送",
        listen: [ {name: "radiko", cost: 0}, {name: "Spotify", cost: 0}, {name: "Apple Podcasts", cost: 0} ]
      },
      {
        title: "アッパレやってまーす!（土曜日・隔週）",
        broadcast: "MBSラジオ",
        listen: [ {name: "radikoプレミアム（エリアフリー）", cost: 385} ]
      }
    ]
  },
  {
    id: 7,
    name: "ダイタク",
    boke: "吉本大",
    tsukkomi: "吉本拓",
    detail: [ {year: 2024, rank: 7} ],
    programs: []
  },
  {
    id: 8,
    name: "マユリカ",
    boke: "阪本",
    tsukkomi: "中谷",
    detail: [ {year: 2024, rank: 7} ],
    programs: [
      {
        title: "マユリカのうなげろりん!!",
        broadcast: "ラジオ関西",
        listen: [ {name: "Spotify", cost: 0}, {name: "Apple Podcasts", cost: 0} ]
      }
    ]
  },
  {
    id: 9,
    name: "ジョックロック",
    boke: "ゆうじろー",
    tsukkomi: "福本ユウショウ",
    detail: [ {year: 2024, rank: 9}, {year: 2026, rank: 9} ],
    programs: [
      {
        title: "ジョックロックのミッドナイトフットボール",
        broadcast: "ABCラジオ",
        listen: [ {name: "radikoプレミアム（エリアフリー）", cost: 385} ]
      }
    ]
  },
  {
    id: 10,
    name: "ママタルト",
    boke: "大鶴肥満",
    tsukkomi: "檜原洋平",
    detail: [ {year: 2024, rank: 10}, {year: 2025, rank: 9} ],
    programs: [
      {
        title: "ママタルトのラジオ母ちゃん",
        broadcast: "GERA",
        listen: [ {name: "GERA", cost: 0} ]
      },
      {
        title: "ママタルトの地球ディッシュカバリー〜東京外大の先生と一緒〜",
        broadcast: "TBSラジオ",
        listen: [ {name: "Spotify", cost: 0}, {name: "Apple Podcasts", cost: 0} ]
      }
    ]
  },
  {
    id: 11,
    name: "たくろう",
    boke: "赤木裕",
    tsukkomi: "きむらバンド",
    detail: [ {year: 2025, rank: 1} ],
    programs: [
      {
        title: "東京のたくろう",
        broadcast: "stand.fm",
        listen: [ {name: "stand.fm", cost: 0} ]
      }
    ]
  },
  {
    id: 12,
    name: "ドンデコルテ",
    boke: "渡辺銀次",
    tsukkomi: "小橋共作",
    detail: [ {year: 2025, rank: 2} ],
    programs: [
      {
        title: "ドンデコルテの公式雑談",
        broadcast: "stand.fm",
        listen: [ {name: "stand.fm", cost: 0} ]
      },
      {
        title: "素敵じゃないか × ドンデコルテの月曜がっちゃんこ",
        broadcast: "ABCラジオ",
        listen: [ {name: "radikoプレミアム（エリアフリー）", cost: 385}, {name: "Apple Podcasts", cost: 0} ]
      },
      {
        title: "REQ JAM（水曜日）",
        broadcast: "JFN",
        listen: [ {name: "Apple Podcasts", cost: 0} ]
      }
    ]
  },
  {
    id: 13,
    name: "豪快キャプテン",
    boke: "べーやん",
    tsukkomi: "山下ギャンブルゴリラ",
    detail: [ {year: 2025, rank: 6}, {year: 2026, rank: 1} ],
    programs: [
      {
        title: "MBSヤングタウン",
        broadcast: "MBSラジオ",
        listen: [ {name: "radikoプレミアム（エリアフリー）", cost: 385} ]
      }
    ]
  },
  {
    id: 14,
    name: "カナメストーン",
    boke: "山口誠",
    tsukkomi: "零士",
    detail: [ {year: 2025, rank: 7} ],
    programs: [
      {
        title: "カナメストーンのカナメちゃん村",
        broadcast: "Podcast",
        listen: [ {name: "Spotify", cost: 0}, {name: "Apple Podcasts", cost: 0} ]
      }
    ]
  },
  {
    id: 15,
    name: "ヨネダ2000",
    boke: "誠",
    tsukkomi: "愛",
    detail: [ {year: 2025, rank: 8} ],
    programs: [
      {
        title: "ヨネダ2000のUBUGOE",
        broadcast: "Artistspoken",
        listen: [ {name: "Artistspoken（個別会員）", cost: 550}, {name: "Artistspoken（プレミアム会員）", cost: 1200} ]
      }
    ]
  },
  {
    id: 16,
    name: "めぞん",
    boke: "吉野おいなり君",
    tsukkomi: "原一刻",
    detail: [ {year: 2025, rank: 10} ],
    programs: [
      {
        title: "めぞんの「ねこ日記」",
        broadcast: "stand.fm",
        listen: [ {name: "stand.fm", cost: 0} ]
      }
    ]
  },
  {
    id: 17,
    name: "しんみ",
    boke: "永田敬介",
    tsukkomi: "森本しんたろう",
    detail: [ {year: 2026, rank: 10} ],
    programs: []
  },
  {
    id: 18,
    name: "ダンビラムーチョ",
    boke: "大原優一",
    tsukkomi: "原田フニャオ",
    detail: [ {year: 2026, rank: 8} ],
    programs: [
      {
        title: "稲村亜美とダンビラムーチョの野球のハナシ",
        broadcast: "YBSラジオ",
        listen: [ {name: "radikoプレミアム（エリアフリー）", cost: 385} ]
      }
    ]
  },
  {
    id: 19,
    name: "ミキ",
    boke: "亜生",
    tsukkomi: "昴生",
    detail: [ {year: 2026, rank: 6} ],
    programs: [
      {
        title: "ミキの深夜でんぱ!",
        broadcast: "文化放送",
        listen: [ {name: "radiko", cost: 0} ]
      },
      {
        title: "ミキの兄弟でんぱ!",
        broadcast: "KBS京都ラジオ",
        listen: [ {name: "radikoプレミアム（エリアフリー）", cost: 385} ]
      }
    ]
  },
  {
    id: 20,
    name: "空前メテオ",
    boke: "茶屋",
    tsukkomi: "大門正尚",
    detail: [ {year: 2026, rank: 7} ],
    programs: []
  },
  {
    id: 21,
    name: "アインシュタイン",
    boke: "稲田直樹",
    tsukkomi: "河井ゆずる",
    detail: [ {year: 2026, rank: 4} ],
    programs: [
      {
        title: "アインシュタイン・山崎紘菜 Heat&Heart!",
        broadcast: "文化放送",
        listen: [ {name: "radiko", cost: 0}, {name: "Apple Podcasts", cost: 0} ]
      }
    ]
  },
  {
    id: 22,
    name: "ちゃんぴおんず",
    boke: "大ちゃん",
    tsukkomi: "日本一おもしろい大崎",
    detail: [ {year: 2026, rank: 3} ],
    programs: []
  }
];

let horror = [
  {
    id: 1,
    name: "SIREN",
    watch: true,
    story: "2003年8月3日午前0時に赤い海とサイレンとともに「異界」へ隔離された寒村・羽生蛇村を舞台に、人であり続けようとする人々の群像劇",
    cost: 1100,
    platforms: ["PS2", "PS3", "PS4", "PS5"],
    explain: ["プレイステーションでしか遊べない", "信じられないレベルで攻略が難しい", "操作性も悪い", "だが内容は本当にアツくてジャンプみたいに面白いから知ってほしい", "余談だが8/3は筆者の弟の誕生日で，SIREN2の出演俳優が筆者の地元で蕎麦屋を営んでいる"]
  },
  {
    id: 2,
    name: "Mouthwashing",
    watch: true,
    story: "宇宙で難破船に取り残された5人のクルーが極限状態の中で真実と狂気に迫っていく",
    cost: 1500,
    platforms: ["PC", "PS5", "PS4", "Switch", "Xbox"],
    explain: ["途中絵面がグロすぎてやってられないかも", "キャラとストーリーがとてもいいので，早く履修して沼に浸かろう"]
  },
  {
    id: 3,
    name: "Poppy Playtime",
    watch: true,
    story: "かつての従業員が，突然閉鎖されたおもちゃ工場に戻り，そこで起きたことの真相を探る．",
    cost: 8470,
    platforms: ["PC", "Switch", "PS5", "スマホ"],
    explain: ["現在の最新チャプターに辿り着くまで，お金も時間もかかる", "早く履修して最終章への期待を膨らませよう"]
  },
  {
    id: 4,
    name: "夜廻",
    watch: false,
    story: "行方不明になった愛犬ポロとおねえちゃんを探すため、幼い少女が怪異の潜む夜の街を懐中電灯ひとつで歩き回る",
    cost: 2000,
    platforms: ["PC", "Switch", "PS5"],
    explain: ["絵がものすごく綺麗，水彩画みたい", "怖すぎず，入手アイテムも可愛い"]
  },
  {
    id: 5,
    name: "Ib",
    watch: true,
    story: "両親と「ゲルテナ展」を訪れた9歳の少女イヴが、美術館の異変をきっかけに奇妙な異世界へ迷い込み、謎解きや探索をしながら脱出を目指す",
    cost: 2050,
    platforms: ["PC", "Switch", "PS4", "PS5"],
    explain: ["古いゲームなので最新ゲームを慣れ親しんでる身からすると，操作性やグラフィックに物足りなさを感じるかも", "ストーリーやキャラが人気なので，早いとこ履修して沼に浸かった方がいい"]
  }
];

app.get("/recipe", (req, res) => {
  res.render('recipe', {data: recipe} );
});

app.get("/recipe/manage", (req, res) => {
  res.render('recipe_manage', {data: recipe} );
});

app.get("/recipe/create", (req, res) => {
  res.redirect('/public/recipe_new.html');
});

app.get("/recipe/:number", (req, res) => {
  const number = req.params.number;
  if( number >= recipe.length ) {
    res.status(404).send("そのレシピはありません");
  } else {
    const detail = recipe[ number ];
    const total = detail.protein * 4 + detail.fat * 9 + detail.carb * 4;
    let score = 0;
    if( total > 0 ) {
      let p = detail.protein * 4 / total * 100 - 15;
      let f = detail.fat * 9 / total * 100 - 25;
      let c = detail.carb * 4 / total * 100 - 60;
      if( p < 0 ) p = -p;
      if( f < 0 ) f = -f;
      if( c < 0 ) c = -c;
      score = Math.floor( 100 - ( p + f + c ) / 2 + 0.5 );
    }
    res.render('recipe_detail', {
      id: number,
      data: detail,
      calorie: Math.floor( total + 0.5 ),
      score: score
    });
  }
});

app.get("/recipe/edit/:number", (req, res) => {
  const number = req.params.number;
  if( number >= recipe.length ) {
    res.status(404).send("そのレシピはありません");
  } else {
    res.render('recipe_edit', {id: number, data: recipe[ number ]} );
  }
});

app.post("/recipe/update/:number", (req, res) => {
  const number = req.params.number;
  if( number >= recipe.length ) {
    res.status(404).send("そのレシピはありません");
  } else {
    const ingredients = [];
    let i = 0;
    for( let name of req.body.ing_name ) {
      if( name != "" ) {
        ingredients.push( { name: name, amount: req.body.ing_amount[i], note: req.body.ing_note[i] } );
      }
      i += 1;
    }

    const steps = [];
    for( let step of req.body.step ) {
      if( step != "" ) {
        steps.push( step );
      }
    }
    recipe[ number ] = {
      id: recipe[ number ].id,
      name: req.body.name,
      recommend: Number( req.body.recommend ),
      time: Number( req.body.time ),
      protein: Number( req.body.protein ),
      fat: Number( req.body.fat ),
      carb: Number( req.body.carb ),
      image: req.body.image,
      ingredients: ingredients,
      steps: steps
    };
    res.redirect( '/recipe/' + number );
  }
});

app.get("/recipe/delete/:number", (req, res) => {
  const number = req.params.number;
  if( number >= recipe.length ) {
    res.status(404).send("そのレシピはありません");
  } else {
    recipe.splice( number, 1 );
    res.redirect('/recipe/manage');
  }
});

app.post("/recipe", (req, res) => {
  let id = 1;
  for( let row of recipe ) {
    if( row.id >= id ) {
      id = row.id + 1;
    }
  }

  const ingredients = [];
  let i = 0;
  for( let name of req.body.ing_name ) {
    if( name != "" ) {
      ingredients.push( { name: name, amount: req.body.ing_amount[i], note: req.body.ing_note[i] } );
    }
    i += 1;
  }

  const steps = [];
  for( let step of req.body.step ) {
    if( step != "" ) {
      steps.push( step );
    }
  }

  recipe.push( {
    id: id,
    name: req.body.name,
    recommend: Number( req.body.recommend ),
    time: Number( req.body.time ),
    protein: Number( req.body.protein ),
    fat: Number( req.body.fat ),
    carb: Number( req.body.carb ),
    image: req.body.image,
    ingredients: ingredients,
    steps: steps
  } );
  res.redirect('/recipe/manage');
});

app.get("/radio", (req, res) => {
  res.render('radio', {data: years} );
});

app.get("/radio/manage", (req, res) => {
  res.render('radio_manage', {data: years} );
});

app.get("/radio/year/create", (req, res) => {
  res.redirect('/public/radio_year_new.html');
});

app.post("/radio/year", (req, res) => {
  const year = Number( req.body.year );
  let found = false;
  let pos = 0;
  for( let y of years ) {
    if( y == year ) {
      found = true;
    }
    if( y < year ) {
      pos += 1;
    }
  }
  if( found == false ) {
    years.splice( pos, 0, year );
  }
  res.redirect('/radio/manage');
});

app.get("/radio/year/delete/:year", (req, res) => {
  const year = Number( req.params.year );
  const newYears = [];
  for( let y of years ) {
    if( y != year ) {
      newYears.push( y );
    }
  }
  years = newYears;

  const newRadio = [];
  for( let row of radio ) {
    const newDetail = [];
    for( let d of row.detail ) {
      if( d.year != year ) {
        newDetail.push( d );
      }
    }
    row.detail = newDetail;
    if( newDetail.length > 0 ) {
      newRadio.push( row );
    }
  }
  radio = newRadio;
  res.redirect('/radio/manage');
});

app.get("/radio/year/:year", (req, res) => {
  const year = Number( req.params.year );
  let found = false;
  for( let y of years ) {
    if( y == year ) {
      found = true;
    }
  }
  if( found == false ) {
    res.status(404).send("その年のデータはありません");
  } else {
    const list = [];
    let number = 0;
    for( let row of radio ) {
      for( let d of row.detail ) {
        if( d.year == year ) {
          let pos = 0;
          for( let item of list ) {
            if( item.rank <= d.rank ) {
              pos += 1;
            }
          }
          list.splice( pos, 0, {number: number, rank: d.rank, data: row} );
        }
      }
      number += 1;
    }
    res.render('radio_year', {year: year, data: list} );
  }
});

app.get("/radio/:number", (req, res) => {
  const number = req.params.number;
  if( number >= radio.length ) {
    res.status(404).send("そのコンビはありません");
  } else {
    res.render('radio_detail', {id: number, year: req.query.year, data: radio[ number ]} );
  }
});

app.get("/radio/year/:year/manage", (req, res) => {
  const year = Number( req.params.year );
  let found = false;
  for( let y of years ) {
    if( y == year ) {
      found = true;
    }
  }
  if( found == false ) {
    res.status(404).send("その年のデータはありません");
  } else {
    const list = [];
    let number = 0;
    for( let row of radio ) {
      for( let d of row.detail ) {
        if( d.year == year ) {
          let pos = 0;
          for( let item of list ) {
            if( item.rank <= d.rank ) {
              pos += 1;
            }
          }
          list.splice( pos, 0, {number: number, rank: d.rank, data: row} );
        }
      }
      number += 1;
    }
    res.render('radio_year_manage', {year: year, data: list} );
  }
});

app.get("/radio/year/:year/create", (req, res) => {
  const year = Number( req.params.year );
  let found = false;
  for( let y of years ) {
    if( y == year ) {
      found = true;
    }
  }
  if( found == false ) {
    res.status(404).send("その年のデータはありません");
  } else {
    res.render('radio_combo_new', {year: year} );
  }
});

app.post("/radio/year/:year", (req, res) => {
  const year = Number( req.params.year );
  let found = false;
  for( let y of years ) {
    if( y == year ) {
      found = true;
    }
  }
  if( found == false ) {
    res.status(404).send("その年のデータはありません");
  } else {
    let same = false;
    for( let row of radio ) {
      if( row.name == req.body.name ) {
        row.detail.push( {year: year, rank: Number( req.body.rank )} );
        same = true;
      }
    }
    if( same == false ) {
      let id = 1;
      for( let row of radio ) {
        if( row.id >= id ) {
          id = row.id + 1;
        }
      }
      radio.push( {
        id: id,
        name: req.body.name,
        boke: req.body.boke,
        tsukkomi: req.body.tsukkomi,
        detail: [ {year: year, rank: Number( req.body.rank )} ],
        programs: []
      } );
    }
    res.redirect('/radio/year/' + year + '/manage');
  }
});

app.get("/radio/year/:year/delete/:number", (req, res) => {
  const year = Number( req.params.year );
  const number = req.params.number;
  if( number >= radio.length ) {
    res.status(404).send("そのコンビはありません");
  } else {
    const newDetail = [];
    for( let d of radio[ number ].detail ) {
      if( d.year != year ) {
        newDetail.push( d );
      }
    }
    if( newDetail.length == 0 ) {
      radio.splice( number, 1 );
    } else {
      radio[ number ].detail = newDetail;
    }
    res.redirect('/radio/year/' + year + '/manage');
  }
});

app.get("/radio/edit/:number", (req, res) => {
  const number = req.params.number;
  if( number >= radio.length ) {
    res.status(404).send("そのコンビはありません");
  } else {
    res.render('radio_edit', {id: number, year: req.query.year, data: radio[ number ]} );
  }
});

app.post("/radio/update/:number", (req, res) => {
  const number = req.params.number;
  if( number >= radio.length ) {
    res.status(404).send("そのコンビはありません");
  } else {
    radio[ number ].name = req.body.name;
    radio[ number ].boke = req.body.boke;
    radio[ number ].tsukkomi = req.body.tsukkomi;
    res.redirect('/radio/edit/' + number + '?year=' + req.body.year);
  }
});

app.get("/radio/:number/program/create", (req, res) => {
  const number = req.params.number;
  if( number >= radio.length ) {
    res.status(404).send("そのコンビはありません");
  } else {
    res.render('radio_program_new', {id: number, year: req.query.year, data: radio[ number ]} );
  }
});

app.post("/radio/:number/program", (req, res) => {
  const number = req.params.number;
  if( number >= radio.length ) {
    res.status(404).send("そのコンビはありません");
  } else {
    const listen = [];
    let i = 0;
    for( let name of req.body.listen_name ) {
      if( name != "" ) {
        listen.push( {name: name, cost: Number( req.body.listen_cost[i] )} );
      }
      i += 1;
    }
    radio[ number ].programs.push( {
      title: req.body.title,
      broadcast: req.body.broadcast,
      listen: listen
    } );
    res.redirect('/radio/edit/' + number + '?year=' + req.body.year);
  }
});

app.get("/radio/:number/program/delete/:index", (req, res) => {
  const number = req.params.number;
  const index = req.params.index;
  if( number >= radio.length ) {
    res.status(404).send("そのコンビはありません");
  } else if( index >= radio[ number ].programs.length ) {
    res.status(404).send("そのラジオはありません");
  } else {
    radio[ number ].programs.splice( index, 1 );
    res.redirect('/radio/edit/' + number + '?year=' + req.query.year);
  }
});

app.get("/horror", (req, res) => {
  res.render('horror', {data: horror} );
});

app.get("/horror/manage", (req, res) => {
  res.render('horror_manage', {data: horror} );
});

app.get("/horror/create", (req, res) => {
  res.redirect('/public/horror_new.html');
});

app.get("/horror/:number", (req, res) => {
  const number = req.params.number;
  if( number >= horror.length ) {
    res.status(404).send("そのゲームはありません");
  } else {
    res.render('horror_detail', {id: number, data: horror[ number ]} );
  }
});

app.get("/horror/edit/:number", (req, res) => {
  const number = req.params.number;
  if( number >= horror.length ) {
    res.status(404).send("そのゲームはありません");
  } else {
    res.render('horror_edit', {id: number, data: horror[ number ]} );
  }
});

app.post("/horror/update/:number", (req, res) => {
  const number = req.params.number;
  if( number >= horror.length ) {
    res.status(404).send("そのゲームはありません");
  } else {
    let watch = false;
    if( req.body.watch == "実況" ) {
      watch = true;
    }

    const platforms = [];
    for( let platform of req.body.platform ) {
      if( platform != "" ) {
        platforms.push( platform );
      }
    }

    const explain = [];
    for( let reason of req.body.explain ) {
      if( reason != "" ) {
        explain.push( reason );
      }
    }

    horror[ number ] = {
      id: horror[ number ].id,
      name: req.body.name,
      watch: watch,
      story: req.body.story,
      cost: Number( req.body.cost ),
      platforms: platforms,
      explain: explain
    };
    res.redirect( '/horror/' + number );
  }
});

app.get("/horror/delete/:number", (req, res) => {
  const number = req.params.number;
  if( number >= horror.length ) {
    res.status(404).send("そのゲームはありません");
  } else {
    horror.splice( number, 1 );
    res.redirect('/horror/manage');
  }
});

app.post("/horror", (req, res) => {
  let id = 1;
  for( let row of horror ) {
    if( row.id >= id ) {
      id = row.id + 1;
    }
  }

  let watch = false;
  if( req.body.watch == "実況" ) {
    watch = true;
  }

  const platforms = [];
  for( let platform of req.body.platform ) {
    if( platform != "" ) {
      platforms.push( platform );
    }
  }

  const explain = [];
  for( let reason of req.body.explain ) {
    if( reason != "" ) {
      explain.push( reason );
    }
  }

  horror.push( {
    id: id,
    name: req.body.name,
    watch: watch,
    story: req.body.story,
    cost: Number( req.body.cost ),
    platforms: platforms,
    explain: explain
  } );
  res.redirect('/horror/manage');
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
