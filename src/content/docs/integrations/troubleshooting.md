---
title: 連携のトラブルシューティング
description: OBS、HID、わんコメ、VRChat、VTube Studio に接続できないときの確認項目です。
sidebar:
  order: 6
---

## まず確認すること

連携機器ごとの設定と詳しい操作は、[わんコメ](/integrations/onecomme/)、[OBS](/integrations/obs/)、[HID](/integrations/webhid/)、[VRChat](/integrations/vrchat/)、[VTube Studio](/integrations/vtube-studio/) の各ガイドを確認してください。まず、アプリや機器を起動し、連携ダイアログの接続状態とエラーを確認します。設定後に接続し直すと状態を更新できます。

## 接続できない

| 連携先 | 確認すること |
| --- | --- |
| OBS | OBS の「ツール」→「WebSocketサーバー設定」でサーバーが有効か確認します。Programine に入力したポート、URL、パスワードが OBS 側と一致しているか確認します。 |
| わんコメ | プラグイン画面で `programine-onecomme` が有効か確認し、再読み込みします。受信コメントがない場合は、わんコメ自体で配信コメントが届いているか確認します。 |
| HID | Chrome または Edge を使い、ページが HTTPS または `localhost` で開かれているか確認します。USB 接続と電源を確認し、ブラウザの選択画面で機器への接続を許可します。 |
| VRChat | VRChat の OSC を有効にし、VRCOSC の `Programine` モジュールが開始済みか確認します。VRChat・VRCOSC・ブラウザが同じ PC 上で動いている必要があります。 |
| VTube Studio | API を有効にし、設定したポートを照合します。初回の許可ポップアップを閉じていないか、ブラウザのローカルネットワーク接続が許可されているか確認します。 |

## 接続後にイベントや操作が動かない

わんコメの転送対象が「ギフトのみ」だと通常コメントは届きません。VRChat のアバターパラメーターは受信ブロックに名前を指定した項目だけが届き、音声認識は VRCOSC 側の設定が必要です。VTube Studio のホットキーや表情は、現在のモデルに登録されている名前・ファイルを使います。OBS や VTube Studio の名前は「ブロックで使える名前」一覧からコピーすると入力違いを避けられます。

改善しない場合はアプリを再起動し、表示されたエラーと機器側の接続状態を確認してください。
