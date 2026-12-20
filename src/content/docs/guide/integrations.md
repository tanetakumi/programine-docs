---
title: 外部サービスと連携する
description: OBS、わんコメ、VRChat などを Programine とつないで使う方法の概要です。
sidebar: { order: 4 }
---

Programine は、対応する外部アプリや機器と連携して、イベントを受け取ったり操作を送ったりできます。利用できる連携は実行先や接続方法によって異なります。

## 配信やデスクトップの連携

OBS と WebHID 対応機器は、エディタからローカル接続して操作できます。わんコメを使うと、配信コメントを受け取って処理に利用できます。VRChat は VRCOSC の Programine モジュールを介してイベントの受信や操作を行います。

## 連携を始める

エディタの「連携」メニューから使いたいサービスを開き、画面の案内に沿って接続します。メニューには OBS、HID、ワンコメ、VRChat、VTube Studio が並びます。サービスによっては、対応プラグインやモジュールのインストール、対象アプリの起動が必要です。接続手順と配布物は各連携のガイドを確認してください。

![「連携」メニューを開いた画面。OBS、HID、ワンコメ、VRChat、VTube Studio の項目が並んでいる](../../../assets/screenshots/editor-integrations-menu.png)

利用できるブロックや連携先は実行先によって異なります。[ゲームや Bot の選び方](/guide/games/)もあわせて確認してください。

## 接続ガイド

| やりたいこと | 手順 |
| --- | --- |
| 配信コメントに反応する | [わんコメ](/integrations/onecomme/) |
| 配信画面を操作する | [OBS](/integrations/obs/) |
| アバターの動きと連動する | [VRChat](/integrations/vrchat/) |
| モデルの表情を変える | [VTube Studio](/integrations/vtube-studio/) |
| 対応する機器と通信する | [WebHID](/integrations/webhid/) |

## 連携を組み合わせる

[コメントでゲームを昼にする](/recipes/chat/)作例は、実際に配信しなくても試せます。次は[ギフトで OBS を更新する](/recipes/gift/)か、[モデルのクリックで合図する](/recipes/avatar/)作例に進みましょう。

機器と接続しているタブは開いたままにします。同じ実行先を別タブで開いて接続した場合、どちらのタブが連携を担当しているかを確認してください。接続表示があるのに動かないときは[連携のトラブルシューティング](/integrations/troubleshooting/)を参照してください。
