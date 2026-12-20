---
title: Minecraftの実行先を選ぶ
description: Java版・統合版、サーバー操作、建築Bot、プロキシの違いを紹介します。
sidebar:
  order: 1
---

## 目的に合う実行先を選ぶ

ProgramineのMinecraft向け実行先は、同じBlockly画面でも動く場所とできることが異なります。使っているサーバーの種類と、作りたい動作を先に決めましょう。

| 実行先 | 向いている用途 |
| --- | --- |
| [Paper](/minecraft/paper/) | Paperプラグインとして、参加・チャットなどのイベントに反応する |
| [Vanilla](/minecraft/vanilla/) | Vanilla、Fabric、Forge、NeoForgeのJava版をRCONコマンドで操作する |
| [Bedrock](/minecraft/bedrock/) | Bedrock Dedicated Serverで参加者やブロックのイベントを扱う |
| [Builder](/minecraft/builder/) | Java版サーバーにBotプレイヤーを参加させ、歩行や簡単な建築をさせる |
| [Velocity](/minecraft/velocity/) | プロキシで接続・切断などを扱い、サーバー間をつなぐ |

Paperはゲーム内イベントやプレイヤー操作に便利です。Vanillaはサーバーコマンド中心で、参加者ごとのイベントはありません。Bedrockは対応イベントが用意されています。Builderはプレイヤーとして動くBotで、ブロック操作は手持ちや足場に左右されます。Velocityは各ゲームサーバーではなく、その前段のプロキシで動きます。

## 最初の作例

チャットに「こんにちは」と送るだけでも、実行先の確認になります。Paperなら「イベント」からプレイヤー参加時のブロックを置き、その中に「プレイヤーにメッセージを送信」を入れます。Bedrockでも「プレイヤーが参加したとき」から「プレイヤーにメッセージを送信」を選べます。Vanillaでは「スクリプトが有効になったとき」から「メッセージを全員に送信」を使います。

実サーバーで動かすには、作成したスクリプトを[デプロイ](/editor/deploy/)します。保存は編集内容の記録で、実行とは別の操作です。イベント型の作例は、テスト用プレイヤーで再参加するなどイベントを起こします。Vanillaはサーバー起動直後にRCONがまだ使えず、最初のコマンドが失敗する場合があります。

## 確認と困ったとき

ブロックの名前や選択肢は実行先ごとに違います。画面に存在しないブロックを前提にせず、各ページの手順を使ってください。実行先が違う場合はスクリプトを保存できても、想定したイベントやAPIがありません。まず利用中のサーバー方式を確認し、[Paper](/minecraft/paper/)、[Vanilla](/minecraft/vanilla/)、[Bedrock](/minecraft/bedrock/)、[Builder](/minecraft/builder/)、[Velocity](/minecraft/velocity/)の説明に進みましょう。
