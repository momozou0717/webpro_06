"use strict";
const express = require("express");

const app = express();

app.set('view engine', 'ejs');

app.use("/public", express.static(__dirname + "/public"));

app.use(express.urlencoded({ extended: true }));

// ===== VIVANT =====
let vivant = [
  { id:1, code:"丸菱商事", name:"乃木憂助"},
  { id:2, code:"JKT資源開発株式会社", name:"黒須駿"},
  { id:3, code:"丸菱商事", name:"長野利彦"},
  { id:4, code:"ソカール", name:"田代久美子"},
  { id:5, code:"株式会社万俵製作所", name:"熊谷一輝"},
  { id:6, code:"経済産業省", name:"高田明敏"},
  { id:7, code:"株式会社レイシル", name:"廣瀬瑞樹"},
];

app.get("/vivant", (req, res) => {
  
  res.render('vivant', { data: vivant });
});

app.get("/vivant/:number", (req, res) => {
  
  const number = req.params.number;
  const detail = vivant[ number ];
  res.render('vivant_detail', { data: detail });
});

app.get("/vivant_add", (req, res) => {
  let id = req.query.id;
  let code = req.query.code;
  let name = req.query.name;
  let newdata = { id: id, code: code, name: name };
  vivant.push( newdata );
  res.redirect('/public/vivant_add.html');
});
// ===== NOJIMA =====

// ===== HOUKAI STARRAIL =====

app.listen(3000, () => console.log("Example app listening on port 3000!"));
