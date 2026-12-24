# 管理者向け仕様書

## システムの構成
本システムは、次の3つのWebアプリケーションを1つのサーバで動かしている。
- VIVANT 登場人物早見表（/vivant）
- 家電の商品管理（/nojima）
- 崩壊：スターレイル キャラクター管理（/starrail）

## 動作環境
- Node.js（v26.12.1）
- npm
- Webブラウザ（Chrome など）

## インストール方法
次のコマンドを順に実行する。
```
git clone https://github.com/momozou0717/webpro_06.git
cd webpro_06
npm install
```

## 起動方法
webpro_06 のフォルダで、次のコマンドを実行する。
```
node report.js
```
「Example app listening on port 3000!」と表示されれば起動完了である。

## アクセス方法
Webブラウザで次のURLを開く。

システム | URL
-|-
VIVANT | http://localhost:3000/vivant
NOJIMA | http://localhost:3000/nojima
STARRAIL | http://localhost:3000/starrail

## 停止方法
サーバを起動したターミナルで、control + C を押す。

## 注意事項
- データはプログラム内の変数に保存しているため、サーバを停止・再起動すると、追加・変更・削除した内容は消え、初期のデータに戻る。
- ポート3000をほかのプログラムが使っている場合は起動できない。その場合は、そのプログラムを停止してから起動する。