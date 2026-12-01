# Astro Portfolio Template

Astro v6 で構築したポートフォリオ兼技術ブログのテンプレートです。ダークモード・Notion CMS・RSS・OGP などに対応しています。

## 機能

- ホーム（Hero / Featured Projects / Recent Writing / Activities / Skills / Contact）
- About / Projects / Blog / Activities / Resume / Contact / Notion テンプレート配布ページ
- ダークモード（FOUC なし）
- 記事のタグ絞り込み・キーワード検索・投稿元（自サイト / Zenn / note）絞り込み
- Notion CMS 連携（任意。未設定ならローカル Markdown のみで動作）
- RSS フィード・Sitemap・SEO（OGP / JSON-LD）

## クイックスタート

```bash
npm install
npm run dev
```

## 置き換えるもの

テンプレートを自分のサイトにするには、まず以下のファイルを編集してください。

### 1. サイト設定

`src/site.config.ts` にサイト名・URL・著者名・SNS リンクなどをまとめています。

- `site.url` … 本番ドメイン（RSS / Sitemap / OGP の絶対 URL に使われます）
- `site.name` / `site.handle` / `site.author` … サイト名・ハンドルネーム・著者名
- `site.zenn` / `site.note` … 連携する Zenn / note のユーザー名（不要なら空文字）
- `socials` … 表示する SNS リンク

### 2. その他の置き換え

| 対象 | ファイル |
| --- | --- |
| プロフィール・自己紹介・将来目標 | `src/pages/about.astro` |
| トップの自己紹介（Hero） | `src/components/home/Hero.astro` |
| 経歴タイムライン・スキル | `src/data/resume.ts` |
| 配布テンプレート一覧 | `src/data/templates.ts` |
| お問い合わせフォーム | `src/pages/contact.astro`（Notion フォームの URL） |
| ファビコン | `public/favicon.svg` |
| プロフィール画像 / OGP 画像 | `public/avatar.svg`（PNG/JPG 推奨） |
| robots.txt / llms.txt | `public/robots.txt` / `public/llms.txt` |

### 3. Notion CMS（任意）

Notion を CMS として使う場合は `.env` を作成します（`.env.example` をコピー）。

```bash
cp .env.example .env
```

```env
NOTION_TOKEN=ntn_xxx
NOTION_BLOG_DATA_SOURCE_ID=xxx
NOTION_PROJECTS_DATA_SOURCE_ID=xxx
NOTION_ACTIVITIES_DATA_SOURCE_ID=xxx
```

接続確認は `npm run check:notion` で行えます。`NOTION_TOKEN` が未設定の場合は、ローカル Markdown のみで動作します。

## コンテンツの追加

- 記事: `src/content/blog/`
- プロジェクト: `src/content/projects/`
- 活動記録: `src/content/activities/`

いずれも Markdown ファイルを追加するだけです。frontmatter の形式は同梱のサンプル（`example-post.md` など）を参照してください。

## デプロイ

Vercel アダプタを使用しています。

- フレームワーク: Astro
- ビルドコマンド: `npm run build`
- 出力ディレクトリ: `dist`

## スクリプト

- `npm run dev` … 開発サーバー
- `npm run build` … ビルド
- `npm run preview` … ビルド結果のプレビュー
- `npm run check:notion` … Notion データソース接続確認

## ライセンス

MIT
