---
title: VRChatと連携する
description: VRCOSCのProgramineモジュールを使い、VRChatのイベントや操作を連携します。
sidebar:
  order: 4
---

## できること

VRCOSCのProgramineモジュールを使い、VRChatの入退室、インスタンス移動、音声認識、アバター変更、アバターパラメーターなどのイベントを受信できます。また、パラメーター設定、チャットボックスへの表示、ジャンプ、ミュート、移動などの操作をProgramineのブロックから実行できます。

## 対応環境

- WindowsのPC版VRChat（Quest単体では使えません）
- VRChatと同じPCで動くVRCOSCと、Programineエディタを開いたブラウザー

## ダウンロード

:::tip[必要なファイル]
- [モジュールをダウンロード（ProgramineModules.dll）](https://programine.craftershub.jp/downloads/ProgramineModules.dll)（ビルドや開発ツールのインストールは不要です）
- [VRCOSC 本体をダウンロード（GitHub Releases）](https://github.com/VolcanicArts/VRCOSC/releases)（VRCOSCが未導入の場合）
:::

## 導入と接続手順

1. VRCOSCが未導入の場合は、上のリンクからインストーラーを取得してインストールし、一度起動します。
2. 上のリンクから `ProgramineModules.dll` をダウンロードします。
3. VRChatのAction Menuで「Options」→「OSC」→「Enabled」をオンにします。
4. エクスプローラーのアドレス欄に `%AppData%\VRCOSC\packages\local` と入力し、`ProgramineModules.dll` をそこへコピーします。フォルダーがなければ作成してください。
5. VRCOSCを起動します。VRCOSCを起動したままDLLを追加した場合は、デバッグ設定の「モジュールをディスクから再読み込み」を押します。
6. VRCOSCで `Programine` モジュールを有効にし、モジュールを開始します（VRChatを起動すると自動で始まります）。
7. Programineのエディタで「連携」メニューから「VRChat」を開き、「接続」を押します。接続ダイアログに入力欄はありません。

![「VRChat 接続」ダイアログ。入力欄はなく、「説明ページ」と「接続」のボタンだけがある](../../../assets/screenshots/integration-vrchat.png)

8. チャットボックスに表示するブロックを使う場合は、VRCOSCのChatBoxで `Programine` モジュールの `Message` イベントをクリップに追加します。

接続ダイアログのログにイベントが届き、操作ブロックがVRChatに反映されることを確認してください。

## 動作のポイント

- **アバターパラメーター受信:** 編集中の有効な受信ブロックに名前を書いたパラメーターだけが届きます。
- **音声認識イベント:** 自分が話した言葉を聞き取ったときのイベントは、VRCOSC側で音声認識を有効にしたときだけ届きます。
- **チャットボックスの文字数:** VRChatに表示されるチャットボックスは144文字までです。

## 更新・切断とトラブル

- **切断する:** エディタの接続ダイアログで「切断」を押します。
- **モジュールを更新する:** VRCOSCを終了してから、このページの新しい `ProgramineModules.dll` で `%AppData%\VRCOSC\packages\local` 内のファイルを上書きします。
- **接続できない場合:** VRChatのOSCが有効か、VRCOSCで `Programine` モジュールが開始しているか、VRChat・VRCOSC・ブラウザーが同じPCで動いているかを確認してください。他のアプリがポート `18766` を使用しているとモジュールの開始が失敗するため、VRCOSCのログも確認してください。
- **モジュールが表示されない場合:** VRCOSCを起動したままDLLを配置した場合は、デバッグ設定の「モジュールをディスクから再読み込み」を実行してください。
- **チャットボックスに出ない場合:** VRCOSCのChatBoxに `Programine` モジュールの `Message` イベントがクリップとして追加されているか確認してください。
