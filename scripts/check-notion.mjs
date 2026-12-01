#!/usr/bin/env node
import process from 'node:process';

try {
  process.loadEnvFile();
} catch {
  // .env がない場合は process.env のみ使う
}

const token = process.env.NOTION_TOKEN;

const dataSources = {
  'Blog Posts': process.env.NOTION_BLOG_DATA_SOURCE_ID,
  Projects: process.env.NOTION_PROJECTS_DATA_SOURCE_ID,
  Activities: process.env.NOTION_ACTIVITIES_DATA_SOURCE_ID,
};

if (!token) {
  console.error('NOTION_TOKEN が未設定です。.env を確認してください。');
  process.exit(1);
}

let ok = true;

for (const [name, id] of Object.entries(dataSources)) {
  const res = await fetch(`https://api.notion.com/v1/data_sources/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      'Notion-Version': '2025-09-03',
    },
  });
  const body = await res.json();

  if (res.ok) {
    const title = body.title?.map((t) => t.plain_text).join('') || id;
    console.log(`✓ ${name}: ${title}`);
  } else {
    ok = false;
    console.error(
      `✗ ${name}: ${body.code ?? res.status} - ${body.message ?? '取得に失敗しました'}`,
    );
  }
}

if (!ok) {
  console.error(
    '\nNotion の各データベースを、使用するインテグレーションに接続してください。',
  );
}

process.exit(ok ? 0 : 1);
