# 寄稿ガイド

ガイド記事は `src/content/docs/guide/` に Markdown で追加してください。Astro Starlight が `guide` 以下の記事からサイドバーを自動生成します。ファイルには `title`、`description` を frontmatter に書き、本文を続けます。

```md
---
title: 記事タイトル
description: 記事の内容を短く説明します。
---

本文を書きます。
```

## GitHub から寄稿する

1. リポジトリを fork し、記事用のブランチを作成します。
2. `src/content/docs/guide/` に記事を追加または編集します。
3. 変更を commit して fork に push し、元リポジトリへ Pull Request（PR）を作成します。
4. レビューの指摘を反映し、マージ後の公開を確認します。

## Pages CMS から寄稿する

1. Pages CMS でこの GitHub リポジトリと編集対象ブランチを開きます。
2. 「ガイド」の記事を選んで編集するか、新しい記事を作成します。
3. タイトル、説明、本文を入力し、保存します。保存すると選択中のブランチに commit されます。
4. 変更をレビューしてもらう場合は、作業ブランチで保存して Pull Request を作成します。公開ブランチへ直接保存した場合は、サイトのビルド後に公開されます。

画像は CMS の画像ライブラリから `public/images/` に追加できます。記事内では `/images/ファイル名.png` のような公開パスを使います。`public/screenshots/` は自動生成画像用のため、手動アップロード先にしないでください。
