"use strict";
const express = require("express");

const app = express();

app.set('view engine', 'ejs');

app.use("/public", express.static(__dirname + "/public"));

app.use(express.urlencoded({ extended: true }));

// ===== VIVANT =====
let vivant = [
  { id:1, name:"乃木憂助", group:"丸菱商事(別班)", actor:"堺雅人", season:1},
  { id:2, name:"黒須駿", group:"JKT資源開発株式会社(別班)", actor:"松坂桃李", season:1},
  { id:3, name:"長野利彦", group:"丸菱商事(別班)", actor:"小日向文世", season:1},
  { id:4, name:"田代久美子", group:"ソカール(別班)", actor:"レイ・ヤマダ", season:1},
  { id:5, name:"熊谷一輝", group:"株式会社万俵製作所(別班)", actor:"西山潤", season:1},
  { id:6, name:"高田明敏", group:"経済産業省(別班)", actor:"市川笑三郎", season:1},
  { id:7, name:"廣瀬瑞樹", group:"株式会社レイシル(別班)", actor:"珠城りょう", season:1},
];

app.get("/vivant", (req, res) => {
  
  res.render('vivant', { data: vivant });
});

app.get("/vivant/create", (req, res) => {
  res.redirect('/public/vivant_new.html');
});

app.get("/vivant/:number", (req, res) => {
  const number = req.params.number;
  const detail = vivant[ number ];
  if (detail == undefined){
  return res.send("番号が見つかりません");
  }
  res.render('vivant_detail', { data: detail ,id: number});
});

app.post("/vivant", (req, res) => {
  const id = vivant[vivant.length-1].id + 1;
  const name = req.body.name;
  const group = req.body.group;
  const actor = req.body.actor;
  const season = Number(req.body.season);
  vivant.push({ id: id, name: name, group: group, actor: actor, season: season });
  res.redirect('/vivant');
});

app.get("/vivant/delete/:number", (req, res) => {
  vivant.splice( req.params.number, 1 );
  res.redirect('/vivant');
});

app.get("/vivant/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = vivant[ number ];
  res.render('vivant_edit', { id: number, data: detail });
});

app.post("/vivant/update/:number", (req, res) => {
  const number = req.params.number;
  vivant[number].name = req.body.name;
  vivant[number].group = req.body.group;
  vivant[number].actor = req.body.actor;
  vivant[number].season = Number(req.body.season);
  res.redirect('/vivant');
});

// ===== NOJIMA =====
let nojima = [
  { id:1, name:"iPhone 17", category:"スマートフォン", maker:"Apple", price:129800 },
  { id:2, name:"Pixel 10", category:"スマートフォン", maker:"Google", price:128900 },
  { id:3, name:"Galaxy S25", category:"スマートフォン", maker:"Samsung", price:124700 },
  { id:4, name:"iPad Air", category:"タブレット", maker:"Apple", price:98800 },
  { id:5, name:"AirPods Pro 3", category:"イヤホン", maker:"Apple", price:39800 },
  { id:6, name:"WH-1000XM6", category:"ヘッドホン", maker:"ソニー", price:59400 },
  { id:7, name:"Nintendo Switch 2", category:"ゲーム機", maker:"任天堂", price:49980 },
];

app.get("/nojima", (req, res) => {
  
  res.render('nojima', { data: nojima });
});

app.get("/nojima/create", (req, res) => {
  res.redirect('/public/nojima_new.html');
});

app.get("/nojima/:number", (req, res) => {
  const number = req.params.number;
  const detail = nojima[ number ];
  if (detail == undefined){
  return res.send("番号が見つかりません");
  }
  res.render('nojima_detail', { data: detail ,id: number});
});

app.post("/nojima", (req, res) => {
  const id = nojima[nojima.length-1].id + 1;
  const name = req.body.name;
  const category = req.body.category;
  const maker = req.body.maker;
  const price = Number(req.body.price);
  nojima.push({ id: id, name: name, category: category, maker: maker, price: price });
  res.redirect('/nojima');
});

app.get("/nojima/delete/:number", (req, res) => {
  nojima.splice( req.params.number, 1 );
  res.redirect('/nojima');
});

app.get("/nojima/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = nojima[ number ];
  res.render('nojima_edit', { id: number, data: detail });
});

app.post("/nojima/update/:number", (req, res) => {
  const number = req.params.number;
  nojima[number].name = req.body.name;
  nojima[number].category = req.body.category;
  nojima[number].maker = req.body.maker;
  nojima[number].price = Number(req.body.price);
  res.redirect('/nojima');
});
// ===== HOUKAI STARRAIL =====
let starrail = [
  { id:1, name:"姫子", path:"知恵", rarity:5, faction:"星穹列車" },
  { id:2, name:"ヴェルト", path:"虚無", rarity:5, faction:"星穹列車" },
  { id:3, name:"丹恒", path:"巡狩", rarity:4, faction:"星穹列車" },
  { id:4, name:"三月なのか", path:"存護", rarity:4, faction:"星穹列車" },
  { id:5, name:"景元", path:"知恵", rarity:5, faction:"仙舟「羅浮」" },
  { id:6, name:"符玄", path:"存護", rarity:5, faction:"仙舟「羅浮」" },
  { id:7, name:"カフカ", path:"虚無", rarity:5, faction:"星核ハンター" },
  { id:8, name:"銀狼", path:"虚無", rarity:5, faction:"星核ハンター" },
  { id:9, name:"刃", path:"壊滅", rarity:5, faction:"星核ハンター" },
  { id:10, name:"ブローニャ", path:"調和", rarity:5, faction:"ヤリーロ-VI" },
];

app.get("/starrail", (req, res) => {
  
  res.render('starrail', { data: starrail });
});

app.get("/starrail/create", (req, res) => {
  res.redirect('/public/starrail_new.html');
});

app.get("/starrail/:number", (req, res) => {
  const number = req.params.number;
  const detail = starrail[ number ];
  if (detail == undefined){
  return res.send("番号が見つかりません");
  }
  res.render('starrail_detail', { data: detail ,id: number});
});

app.post("/starrail", (req, res) => {
  const id = starrail[starrail.length-1].id + 1;
  const name = req.body.name;
  const path = req.body.path;
  const rarity = Number(req.body.rarity);
  const faction = req.body.faction;
  starrail.push({ id: id, name: name, path: path, rarity: rarity, faction: faction });
  res.redirect('/starrail');
});

app.get("/starrail/delete/:number", (req, res) => {
  starrail.splice( req.params.number, 1 );
  res.redirect('/starrail');
});

app.get("/starrail/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = starrail[ number ];
  res.render('starrail_edit', { id: number, data: detail });
});

app.post("/starrail/update/:number", (req, res) => {
  const number = req.params.number;
  starrail[number].name = req.body.name;
  starrail[number].path = req.body.path;
  starrail[number].rarity = Number(req.body.rarity);
  starrail[number].faction = req.body.faction;
  res.redirect('/starrail');
});

app.listen(3000, () => console.log("Example app listening on port 3000!"));
