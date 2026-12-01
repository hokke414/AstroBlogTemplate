// ============================================================
// サイト設定
// テンプレートを利用する際は、まずこのファイルを編集してください。
// ============================================================

export const site = {
  /** 本番ドメイン（RSS / Sitemap / OGP の絶対 URL に使われます） */
  url: 'https://example.com',
  /** サイト名（<title> や OGP に使われます） */
  name: 'My Portfolio',
  /** ヘッダーのロゴ・フッターのコピーライトに表示するハンドルネーム */
  handle: 'yourname',
  /** 著者名（メタ情報・構造化データに使われます） */
  author: 'Your Name',
  /** 著者の肩書き（構造化データに使われます） */
  jobTitle: 'Web Developer',
  /** 著者の説明（構造化データに使われます） */
  authorDescription: 'Web 開発や個人開発に取り組むエンジニア。',
  /** デフォルトの meta description */
  defaultDescription:
    'ポートフォリオ兼技術ブログ。Web 開発・個人開発・コミュニティ活動を発信しています。',
  /** デフォルトの OGP 画像（public/ 配下のパス） */
  ogImage: '/avatar.svg',
  /** Twitter（X）のハンドル（@ は付けない） */
  twitter: 'yourname',
  /** Zenn / note のユーザー名（記事を取得しない場合は空文字にする） */
  zenn: 'yourname',
  note: 'yourname',
} as const;

export const socials = [
  { label: 'GitHub', url: 'https://github.com/yourname', icon: 'github' },
  { label: 'Zenn', url: 'https://zenn.dev/yourname', icon: 'zenn' },
  { label: 'note', url: 'https://note.com/yourname', icon: 'note' },
  { label: 'X', url: 'https://x.com/yourname', icon: 'x' },
  { label: 'Instagram', url: 'https://instagram.com/yourname', icon: 'instagram' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/yourname', icon: 'linkedin' },
  { label: 'Email', url: 'mailto:you@example.com', icon: 'mail' },
] as const;
