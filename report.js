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

app.listen(8080, () => console.log("Example app listening on port 8080!"));
