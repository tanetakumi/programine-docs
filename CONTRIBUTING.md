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

## 画像を扱う

スクリーンショットや写真は `src/assets/` 以下の種類別フォルダーに置き、本文から相対パス（例 `../../../assets/portal/servers-ready.webp`）で参照します。ビルド時に Astro がレスポンシブ画像（`srcset`）を生成します。

| フォルダー | 入れる画像 |
| --- | --- |
| `src/assets/portal/` | CraftersHub のマイページ・管理・公開画面 |
| `src/assets/editor/` | Programine エディタ・ブロック・作例画面 |
| `src/assets/demo/` | 公開デモの画面（自動撮影を含む） |
| `src/assets/apps/` | ゲーム実画面・OBS・わんコメ・VTube Studio・写真など |

画像を追加したら `pnpm images` を実行して、長辺 1280px 以内の WebP に変換してからコミットしてください。SVG 図解は `public/diagrams/` に置き、`/diagrams/example.svg` の形で参照します。アカウント情報やトークン、サーバーの IP アドレスが写っていないことを確認してください。IP は例示用の `203.0.113.10` に置き換えます。

## 確認する

GitHub Actions がビルドと内部リンクの確認を行います。ローカルでは `pnpm build` の後に `python3 scripts/check-links.py` を実行できます。レビュー時はデモと本体の違い、保存と実行の違い、データの上書きや削除が起きる手順の注意書きも確認してください。
