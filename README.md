# Programine Docs

[公開サイト](https://programine-docs.tanetakumi.workers.dev/) ・ [記事の書き方](CONTRIBUTING.md)

日本語の利用者ガイドです。記事は `src/content/docs/` の Markdown、トップは `src/content/docs/index.mdx` で管理します。Astro Starlight がナビゲーションと検索索引を生成します。

## ローカルで確認

Node.js 24 と pnpm 10 を使用します。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

`pnpm build` で静的サイトを生成し、`pnpm preview` で検索も確認できます。通常のビルドに本体や Orca は不要です。

## 画像を更新

本体を隣のディレクトリに置いた環境で、Python 3 と Orca CLI を使用します。

```sh
pnpm --dir ../programine/workers/programine-demo build
pnpm screenshots
```

ビルド済みデモを一時的に localhost で配信し、Orca の新規タブで初期画面を撮影します。`ORCA_CLI_COMMAND` 未設定時は `orca-ide` を使います。記事から参照している `public/screenshots/editor.png` が置き換わります。画像の差分を確認してから PR に含めてください。

本番の画面（`src/assets/screenshots/`）は、管理者アカウントでログインした Orca の内蔵ブラウザで 1280×800 にして撮影しています。撮影前に、接続先の IP アドレス、限定公開のゲーム、管理者だけに表示されるメニューを隠してください。

## 公開

GitHub Actions は PR と main への push でビルドし、内部リンクと画像の参照先を確認します。自動公開を有効にするには、リポジトリの Actions Secrets に公開用の `CLOUDFLARE_API_TOKEN` と `CLOUDFLARE_ACCOUNT_ID` を登録し、Actions Variables の `DEPLOY_DOCS` を `true` に設定します。公開処理は main への push 時のみ実行します。手動公開は Cloudflare に認証済みの環境で `pnpm run deploy` を実行します。

Pages CMS は GitHub アプリでこのリポジトリへのアクセスを許可すると、ルートの `.pages.yml` を読み込みます。
