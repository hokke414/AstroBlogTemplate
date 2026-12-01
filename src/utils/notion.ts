/**
 * Notion CMS 設定。
 * NOTION_TOKEN が未設定のときはローカル Markdown だけで動作します。
 */

export const NOTION_DATA_SOURCE_IDS = {
  blog: import.meta.env.NOTION_BLOG_DATA_SOURCE_ID ?? '',
  projects: import.meta.env.NOTION_PROJECTS_DATA_SOURCE_ID ?? '',
  activities: import.meta.env.NOTION_ACTIVITIES_DATA_SOURCE_ID ?? '',
} as const;

export const notionEnabled = Boolean(import.meta.env.NOTION_TOKEN);
