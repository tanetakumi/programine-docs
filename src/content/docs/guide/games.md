---
title: ゲームや Bot を選ぶ
description: 15 種類の実行先を、作りたい仕組みから選びます。
sidebar: { order: 3 }
---

「実行ターゲット」は、組んだブロックがどこで動くかを決める設定です。例えば「チャットに返事をする」場合でも、Discord のメッセージと Minecraft のチャットでは、入口になるイベントが違います。

公開デモでは「設定」→「実行ターゲット」で切り替えます。編集途中なら先に保存しましょう。実際に動かす場合は、使えるサーバーの種類も確認します。ここにあるのはエディタの対応先で、レンタルできるゲームは [CraftersHub の一覧](https://www.craftershub.jp/)で確認してください。

[ゲームを組み合わせて遊ぶアイデア集](/guide/ideas/)では、どんな出来事を合図にできるか、配信やほかのゲームへどうつなぐかを実行先ごとに紹介します。

## Minecraft の場合

| やりたいこと | 選ぶ実行先 |
| --- | --- |
| Java 版でプレイヤーの参加に反応する | [Paper](/minecraft/paper/) |
| Java 版の標準サーバーや MOD 環境にコマンドを送る | [Vanilla・Fabric・Forge・NeoForge](/minecraft/vanilla/) |
| 統合版の専用サーバーで動かす | [Bedrock](/minecraft/bedrock/) |
| Bot に歩かせたり、ブロックを置かせたりする | [Builder](/minecraft/builder/) |
| 複数のサーバーをつなぐ入口で接続を扱う | [Velocity](/minecraft/velocity/) |

迷ったら[実行先の比較](/minecraft/choose/)で、サーバーの種類を確認してください。

## チャットに反応する Bot

- [Discord のメッセージ](/bots/discord/)と[スラッシュコマンド](/bots/discord-commands/)は、入力方法に合わせて使い分けます。
- [Slack](/bots/slack/) ではチャンネルでのメンションと DM で呼び出す方法を紹介します。

## その他のゲーム

各ページに、そのゲームで試せる最初の作例と動作の確認方法があります。

| 実行先 | 最初の作例 |
| --- | --- |
| [7 Days to Die](/games/sdtd/) | 特定のチャットにだけ返事をする |
| [ARK: Survival Ascended](/games/ark-asa/) | サーバーに入ったプレイヤーにあいさつする |
| [Core Keeper](/games/corekeeper/) | 参加するたびに本人だけに案内を送る |
| [FiveM](/games/fivem/) | 街に入った人の画面に通知を出す |
| [Palworld](/games/palworld/) | 夜になったら朝にする |
| [Rust](/games/rust/) | 参加した人にメッセージを送る |
| [Terraria](/games/terraria/) | 昼と夜の切り替わりを知らせる |
| [Valheim](/games/valheim/) | 参加を全員の画面中央に表示する |
