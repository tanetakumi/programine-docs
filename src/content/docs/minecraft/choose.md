---
title: Minecraft の実行先を選ぶ
description: Java 版・統合版、サーバー操作、建築 Bot、プロキシの違いを紹介します。
sidebar:
  order: 1
---

## 目的に合う実行先を選ぶ

Programine の Minecraft 向け実行先は、同じ Blockly 画面でも動く場所とできることが異なります。使っているサーバーの種類と、作りたい動作を先に決めます。

| 実行先 | 向いている用途 |
| --- | --- |
| [Paper](/minecraft/paper/) | Paper プラグインとして、参加・チャットなどのイベントに反応する |
| [Vanilla](/minecraft/vanilla/) | Vanilla、Fabric、Forge、NeoForge の Java 版を RCON コマンドで操作する |
| [Bedrock](/minecraft/bedrock/) | Bedrock Dedicated Server で参加者やブロックのイベントを扱う |
| [Builder](/minecraft/builder/) | Java 版サーバーに Bot プレイヤーを参加させ、歩行や簡単な建築をさせる |
| [Velocity](/minecraft/velocity/) | プロキシで接続・切断などを扱い、サーバー間をつなぐ |

Paper はゲーム内イベントやプレイヤー操作に便利です。Vanilla はサーバーコマンド中心で、参加者ごとのイベントはありません。Bedrock は対応イベントが用意されています。Builder はプレイヤーとして動く Bot で、ブロック操作は手持ちや足場に左右されます。Velocity は各ゲームサーバーではなく、その前段のプロキシで動きます。

## 最初の作例

チャットに「こんにちは」と送るだけでも、実行先の確認になります。Paper なら「イベント」からプレイヤー参加時のブロックを置き、その中に「プレイヤーにメッセージを送信」を入れます。Bedrock でも「プレイヤーが参加したとき」から「プレイヤーにメッセージを送信」を選べます。Vanilla では「スクリプトが有効になったとき」から「メッセージを全員に送信」を使います。

実サーバーで動かすには、作成したスクリプトを[デプロイ](/editor/deploy/)します。保存は編集内容の記録で、実行とは別の操作です。イベント型の作例は、テスト用プレイヤーで再参加するなどイベントを起こします。Vanilla はサーバー起動直後に RCON がまだ使えず、最初のコマンドが失敗する場合があります。

## 確認と困ったとき

ブロックの名前や選択肢は実行先ごとに違います。画面に存在しないブロックを前提にせず、各ページの手順を使ってください。実行先が違う場合はスクリプトを保存できても、想定したイベントや API がありません。まず利用中のサーバー方式を確認し、[Paper](/minecraft/paper/)、[Vanilla](/minecraft/vanilla/)、[Bedrock](/minecraft/bedrock/)、[Builder](/minecraft/builder/)、[Velocity](/minecraft/velocity/) の説明に進みます。
