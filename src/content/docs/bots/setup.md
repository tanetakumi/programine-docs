---
title: Bot の接続を準備する
description: Discord、Slack、Minecraft Builder の接続設定と、保存後の確認方法。
sidebar: { order: 0 }
---

公開デモでブロックを作る段階では Bot の認証情報は不要です。実際に参加・返信させるときは、Programine 本体で使うサーバーを選び、「ランタイム設定」で対象の Bot の項目を確認します。

## Discord

「Discord Bot Token」には使う Bot のトークンを設定します。メッセージの本文を読む場合は Message Content Intent が、メンバーの参加や退出を使う場合は Server Members Intent が必要です。接続後に[メッセージ応答](/bots/discord/)か[スラッシュコマンド](/bots/discord-commands/)を試します。

## Slack

同じ Slack App から取得した二つの値を使います。Socket Mode を有効にし、次の欄を取り違えないようにします。

| 欄 | 確認する点 |
| --- | --- |
| Bot User OAuth Token | ワークスペースにインストールした Bot のもの。先頭は `xoxb-` |
| App-Level Token | `connections:write` が付いたもの。先頭は `xapp-` |

「設定済み」は保存状態を示します。接続に成功したことも確認してから、[メンションや DM](/bots/slack/)で試してください。

## Minecraft Builder

「参加先のサーバー」と「Bot の名前」を入力します。Bot 名には半角英数字とアンダースコアを使い、3〜16 文字にします。接続先は本人確認を行わない構成の Java 版に限られるため、インターネットに公開せず、管理できる閉じた環境で使ってください。[最初の移動](/minecraft/builder/)を試す前に、接続先のバージョンと空きスペースを確認します。

## 接続し直すとき

設定の変更で Bot が再起動することがあります。作業中の人に知らせてから変更し、接続状況とエラー表示を確認してください。トークンは設定欄だけに入力し、プロジェクトの説明や公開するブロック、問い合わせの画像には含めないようにします。
