# 寄稿ガイド

記事の下の「このページを編集」リンクから、GitHub のブラウザ上で修正を提案できます。変更内容を確認して Pull Request を作成してください。本文だけの修正に開発環境は不要です。

## 新しい記事を追加する

`src/content/docs/` の中で、目的に合うフォルダーに Markdown ファイルを追加します。ファイル名は小文字の英数字とハイフンを使います。

| フォルダー | 記事の内容 |
| --- | --- |
| guide | 初めて使う人への案内・FAQ |
| editor | エディタ、保存、実行 |
| blocks | ブロックの使い方 |
| recipes | 目的別の作例 |
| minecraft | Minecraft の実行先 |
| bots | Discord、Slack |
| games | その他のゲーム |
| integrations | アプリや機器との接続 |
| servers | サーバー利用とデータ管理 |

例えば `recipes/welcome.md` は `/recipes/welcome/` に掲載されます。サイドバーは自動生成されます。順序を指定する場合だけ `sidebar` を設定します。

```md
---
title: 参加者にあいさつする
description: Minecraft Paper で参加者だけにメッセージを送ります。
sidebar: { order: 4 }
---

完成すると何が起きるか、最初に一文で書きます。

## 準備
実行先、必要なアプリ、デモで試せる範囲を書きます。

## ブロックを組む
実際の表示名を使い、手順を順番に書きます。

## 動作を確認する
試す入力と期待する結果を示します。
```

## Pages CMS を使う

リポジトリにアクセスできる編集者は、Pages CMS で作業ブランチを開き、「ガイド」から対象フォルダーと記事を選びます。変更を保存したら GitHub で Pull Request を作成してください。トップページは MDX のため GitHub で編集します。

手動の画像は `public/images/` に置き、本文から `![画面の説明](/images/example.png)` の形で参照します。`public/screenshots/` はデモの自動撮影用です。本番の CraftersHub や Programine を撮った画像は `src/assets/screenshots/` にあり、本文から相対パス（例 `../../../assets/screenshots/servers-ready.png`）で参照すると、ビルド時に WebP へ変換されます。アカウント情報やトークン、サーバーの IP アドレスが写っていないことを確認してください。IP は例示用の `203.0.113.10` に置き換えます。

## 確認する

GitHub Actions がビルドと内部リンクの確認を行います。ローカルでは `pnpm build` の後に `python3 scripts/check-links.py` を実行できます。レビュー時はデモと本体の違い、保存と実行の違い、データの上書きや削除が起きる手順の注意書きも確認してください。
