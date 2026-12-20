---
title: VRChatと連携する
description: VRCOSCのProgramineモジュールを使い、VRChatのイベントや操作を連携します。
sidebar:
  order: 4
---

## できること

VRCOSCのProgramineモジュールを介して、入退室、インスタンス移動、音声認識、アバター変更やパラメーターのイベントを受信できます。パラメーター設定、チャットボックス表示、ジャンプ、ミュート、移動もブロックから実行できます。手順は[公式ガイド](https://programine.craftershub.jp/guides/vrchat/)を参照してください。

## 準備とモジュール導入

Windows PC版VRChatとVRCOSCが必要です。VRCOSCをインストールし、一度起動します。公式ガイドからビルド済みの `ProgramineModules.dll` をダウンロードします。VRChatのAction Menuで「Options」→「OSC」→「Enabled」をオンにしてください。

エクスプローラーのアドレス欄に `%AppData%\VRCOSC\packages\local` と入力します。フォルダーがなければ作成し、DLLをコピーします。VRCOSCを起動し、Programineモジュールを有効にして開始してください。VRChatを起動するとモジュールは自動で開始します。

## 接続と確認

1. Programineのエディタで「連携」メニューから「VRChat」を開き、「接続」を押します。接続ダイアログに入力欄はありません。

![「VRChat 接続」ダイアログ。入力欄はなく、「説明ページ」と「接続」のボタンだけがある](../../../assets/screenshots/integration-vrchat.png)

2. アバターパラメーターを受信する場合は、受信ブロックに対象のパラメーター名を入力して有効にします。名前を書いたものだけが届きます。
3. 操作ブロックを置いて実行します。たとえば「チャットボックスに送信」ではVRCOSCのChatBoxにProgramineモジュールの `Message` イベントをクリップとして追加します。表示は144文字までです。
4. 接続ログにイベントが届き、操作がVRChatに反映されることを確認します。

音声認識イベントを使うにはVRCOSC側で音声認識を有効にします。

## 切断とトラブル

エディタの接続ダイアログで「切断」を押します。モジュールを更新するときはVRCOSCを終了してからDLLを置き換えます。接続できない場合は、VRChatのOSCが有効か、VRCOSCでモジュールが開始しているか、VRChatとVRCOSCが同じPCかを確認してください。モジュールを追加したのにVRCOSCを起動したままの場合は、デバッグ設定の「モジュールをディスクから再読み込み」を実行します。チャットボックスに出ない場合はChatBoxのクリップ設定を確認してください。
