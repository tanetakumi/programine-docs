---
title: VRChat と連携する
description: VRCOSC の Programine モジュールを使い、VRChat のイベントや操作を連携します。
sidebar:
  order: 4
---

## できること

VRCOSC の Programine モジュールを使い、VRChat の入退室、インスタンス移動、音声認識、アバター変更、アバターパラメーターなどのイベントを受信できます。また、パラメーター設定、チャットボックスへの表示、ジャンプ、ミュート、移動などの操作を Programine のブロックから実行できます。

## 対応環境

- Windows の PC 版 VRChat（Quest 単体では使えません）
- VRChat と同じ PC で動く VRCOSC と、Programine エディタを開いたブラウザ

## ダウンロード

:::tip[必要なファイル]
- [モジュールをダウンロード（ProgramineModules.dll）](https://programine.craftershub.jp/downloads/ProgramineModules.dll)（ビルドや開発ツールのインストールは不要です）
- [VRCOSC 本体をダウンロード（GitHub Releases）](https://github.com/VolcanicArts/VRCOSC/releases)（VRCOSC が未導入の場合）
:::

## 導入と接続手順

1. VRCOSC が未導入の場合は、上のリンクからインストーラーを取得してインストールし、一度起動します。
2. 上のリンクから `ProgramineModules.dll` をダウンロードします。
3. VRChat の Action Menu で「Options」→「OSC」→「Enabled」をオンにします。
4. エクスプローラーのアドレス欄に `%AppData%\VRCOSC\packages\local` と入力し、`ProgramineModules.dll` をそこへコピーします。フォルダがなければ作成してください。
5. VRCOSC を起動します。VRCOSC を起動したまま DLL を追加した場合は、デバッグ設定の「モジュールをディスクから再読み込み」を押します。
6. VRCOSC で `Programine` モジュールを有効にし、モジュールを開始します（VRChat を起動すると自動で始まります）。
7. Programine のエディタで「連携」メニューから「VRChat」を開き、「接続」を押します。接続ダイアログに入力欄はありません。

![「VRChat 接続」ダイアログ。入力欄はなく、「説明ページ」と「接続」のボタンだけがある](../../../assets/editor/integration-vrchat.webp)

8. チャットボックスに表示するブロックを使う場合は、VRCOSC の ChatBox で `Programine` モジュールの `Message` イベントをクリップに追加します。

接続ダイアログのログにイベントが届き、操作ブロックが VRChat に反映されることを確認してください。

## 動作のポイント

| 項目 | 仕様 |
| --- | --- |
| アバターパラメーター受信 | 編集中の有効な受信ブロックに名前を書いたパラメーターだけが届きます。 |
| 音声認識イベント | 自分が話した言葉を聞き取ったときのイベントは、VRCOSC 側で音声認識を有効にしたときだけ届きます。 |
| チャットボックスの文字数 | VRChat に表示されるチャットボックスは 144 文字までです。 |

## 更新・切断とトラブル

### 切断する

エディタの接続ダイアログで「切断」を押します。

### モジュールを更新する

VRCOSC を終了してから、このページの新しい `ProgramineModules.dll` で `%AppData%\VRCOSC\packages\local` 内のファイルを上書きします。

### トラブルシューティング

| 症状 | 確認すること |
| --- | --- |
| 接続できない | VRChat の OSC が有効か、VRCOSC で `Programine` モジュールが開始しているか、VRChat・VRCOSC・ブラウザが同じ PC で動いているかを確認します。他のアプリがポート `18766` を使用しているとモジュールの開始が失敗するため、VRCOSC のログも確認します。 |
| モジュールが表示されない | VRCOSC を起動したまま DLL を配置した場合は、デバッグ設定の「モジュールをディスクから再読み込み」を実行します。 |
| チャットボックスに出ない | VRCOSC の ChatBox に `Programine` モジュールの `Message` イベントがクリップとして追加されているか確認します。 |
