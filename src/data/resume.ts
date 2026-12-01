export type TimelineEntry = {
  period: string;
  title: string;
  organization?: string;
  description?: string;
  image?: string;
  url?: string;
  type: 'education' | 'work' | 'award' | 'certification'| 'organization';
};

// 経歴タイムライン（/resume に表示）
// 実際の経歴に置き換えてください。
export const timeline: TimelineEntry[] = [
  {
    period: '2026.04.01',
    type: 'education',
    title: '○○大学 ○○学部 ○○学科 入学',
    organization: '○○大学',
    url: 'https://example.com',
  },
  {
    period: '2023.04.01',
    type: 'education',
    title: '○○高等学校 入学',
    organization: '○○高等学校',
  },
];

// スキル一覧（About / Home に表示）
// キーがカテゴリ名、値がスキルの配列です。
export const skills = {
  Frontend: ['HTML/CSS', 'JavaScript', 'TypeScript', 'Astro'],
  Backend: ['Node.js', 'Python'],
  Tools: ['Git / GitHub', 'Notion'],
};
