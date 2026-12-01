import { getCollection, type CollectionEntry } from 'astro:content';
import { notionEnabled } from './notion';

export type BlogEntry =
  | CollectionEntry<'blog'>
  | CollectionEntry<'notionBlog'>;

export type ProjectEntry =
  | CollectionEntry<'projects'>
  | CollectionEntry<'notionProjects'>;

export type ActivityEntry =
  | CollectionEntry<'activities'>
  | CollectionEntry<'notionActivities'>;

export type ProjectStatus = 'active' | 'wip' | 'archived';
export type ActivityType = 'community' | 'event' | 'oss' | 'hackathon' | 'other';

export type NormalizedPost = {
  /** URL スラグ（/blog/<slug>） */
  slug: string;
  /** render() に渡す元エントリ */
  entry: BlogEntry;
  data: {
    title: string;
    description: string;
    pubDate: Date;
    updatedDate?: Date;
    tags: string[];
    category?: string;
    image?: string;
    draft: boolean;
  };
};

export type NormalizedProject = {
  /** URL スラグ（/projects/<slug>） */
  slug: string;
  entry: ProjectEntry;
  data: {
    title: string;
    description: string;
    tags: string[];
    github?: string;
    demo?: string;
    featured: boolean;
    status: ProjectStatus;
    startDate: Date;
    endDate?: Date;
  };
};

export type NormalizedActivity = {
  /** URL スラグ（/activities/<slug>） */
  slug: string;
  entry: ActivityEntry;
  data: {
    title: string;
    description: string;
    date: Date;
    endDate?: Date;
    type: ActivityType;
    organization?: string;
    role?: string;
    image?: string;
    links?: { label: string; url: string }[];
    featured: boolean;
  };
};

function textOrUndefined(value: string | null | undefined): string | undefined {
  const text = value?.trim();
  return text ? text : undefined;
}

function normalizeLocalPost(entry: CollectionEntry<'blog'>): NormalizedPost {
  return {
    slug: entry.id,
    entry,
    data: {
      title: entry.data.title,
      description: entry.data.description,
      pubDate: entry.data.pubDate,
      updatedDate: entry.data.updatedDate,
      tags: entry.data.tags,
      category: entry.data.category,
      image: entry.data.image,
      draft: entry.data.draft,
    },
  };
}

function normalizeNotionPost(
  entry: CollectionEntry<'notionBlog'>,
): NormalizedPost | null {
  const p = entry.data.properties;
  const pubDate = p.PubDate?.start;

  // 公開日がないページは記事として扱わない
  if (!pubDate) return null;

  return {
    slug: p.Slug.trim() || entry.id,
    entry,
    data: {
      title: p.Name,
      description: p.Description,
      pubDate,
      updatedDate: p.UpdatedDate?.start ?? undefined,
      tags: p.Tags,
      category: textOrUndefined(p.Category),
      image: textOrUndefined(p.Cover),
      draft: p.Draft,
    },
  };
}

/**
 * ローカル Markdown と Notion CMS の記事をマージして返す。
 * 同じスラグがある場合は Notion 側を優先する。
 */
export async function getPublishedPosts(): Promise<NormalizedPost[]> {
  const [localEntries, notionEntries] = await Promise.all([
    getCollection('blog', ({ data }) => !data.draft),
    notionEnabled
      ? getCollection('notionBlog', ({ data }) => !data.properties.Draft)
      : Promise.resolve([]),
  ]);

  const bySlug = new Map<string, NormalizedPost>();

  for (const entry of localEntries) {
    const post = normalizeLocalPost(entry);
    bySlug.set(post.slug, post);
  }

  for (const entry of notionEntries) {
    const post = normalizeNotionPost(entry);
    if (post) bySlug.set(post.slug, post);
  }

  return [...bySlug.values()].sort(
    (a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime(),
  );
}

function normalizeLocalProject(
  entry: CollectionEntry<'projects'>,
): NormalizedProject {
  return {
    slug: entry.id,
    entry,
    data: {
      title: entry.data.title,
      description: entry.data.description,
      tags: entry.data.tags,
      github: entry.data.github,
      demo: entry.data.demo,
      featured: entry.data.featured,
      status: entry.data.status,
      startDate: entry.data.startDate,
      endDate: entry.data.endDate,
    },
  };
}

function normalizeNotionProject(
  entry: CollectionEntry<'notionProjects'>,
): NormalizedProject | null {
  const p = entry.data.properties;
  const startDate = p.StartDate?.start;

  // 開始日がないページはプロジェクトとして扱わない
  if (!startDate) return null;

  const status: ProjectStatus =
    p.Status === 'wip' || p.Status === 'archived' ? p.Status : 'active';

  return {
    slug: p.Slug.trim() || entry.id,
    entry,
    data: {
      title: p.Name,
      description: p.Description,
      tags: p.Tags,
      github: textOrUndefined(p.GitHub),
      demo: textOrUndefined(p.Demo),
      featured: p.Featured,
      status,
      startDate,
      endDate: p.EndDate?.start ?? undefined,
    },
  };
}

async function loadProjects(): Promise<NormalizedProject[]> {
  const [localEntries, notionEntries] = await Promise.all([
    getCollection('projects'),
    notionEnabled
      ? getCollection('notionProjects', ({ data }) => !data.properties.Draft)
      : Promise.resolve([]),
  ]);

  const bySlug = new Map<string, NormalizedProject>();

  for (const entry of localEntries) {
    const project = normalizeLocalProject(entry);
    bySlug.set(project.slug, project);
  }

  for (const entry of notionEntries) {
    const project = normalizeNotionProject(entry);
    if (project) bySlug.set(project.slug, project);
  }

  return [...bySlug.values()].sort(
    (a, b) => b.data.startDate.getTime() - a.data.startDate.getTime(),
  );
}

export async function getFeaturedProjects(): Promise<NormalizedProject[]> {
  return (await loadProjects()).filter((p) => p.data.featured);
}

export async function getAllProjects(): Promise<NormalizedProject[]> {
  return loadProjects();
}

function parseLinks(raw: string): { label: string; url: string }[] {
  return raw
    .split('\n')
    .map((line) => {
      const [label, ...rest] = line.split('|');
      const url = rest.join('|').trim();
      if (!label.trim() || !url) return null;
      return { label: label.trim(), url };
    })
    .filter((link): link is { label: string; url: string } => link !== null);
}

function normalizeLocalActivity(
  entry: CollectionEntry<'activities'>,
): NormalizedActivity {
  return {
    slug: entry.id,
    entry,
    data: {
      title: entry.data.title,
      description: entry.data.description,
      date: entry.data.date,
      endDate: entry.data.endDate,
      type: entry.data.type,
      organization: entry.data.organization,
      role: entry.data.role,
      image: entry.data.image,
      links: entry.data.links,
      featured: entry.data.featured,
    },
  };
}

function normalizeNotionActivity(
  entry: CollectionEntry<'notionActivities'>,
): NormalizedActivity | null {
  const p = entry.data.properties;
  const date = p.Date?.start;

  // 日付がないページは活動記録として扱わない
  if (!date) return null;

  const type: ActivityType =
    p.Type === 'community' ||
    p.Type === 'event' ||
    p.Type === 'oss' ||
    p.Type === 'hackathon'
      ? p.Type
      : 'other';

  const links = parseLinks(p.Links);

  return {
    slug: p.Slug.trim() || entry.id,
    entry,
    data: {
      title: p.Name,
      description: p.Description,
      date,
      endDate: p.EndDate?.start ?? undefined,
      type,
      organization: textOrUndefined(p.Organization),
      role: textOrUndefined(p.Role),
      image: textOrUndefined(p.Image),
      links: links.length > 0 ? links : undefined,
      featured: p.Featured,
    },
  };
}

export async function getAllActivities(): Promise<NormalizedActivity[]> {
  const [localEntries, notionEntries] = await Promise.all([
    getCollection('activities'),
    notionEnabled
      ? getCollection('notionActivities', ({ data }) => !data.properties.Draft)
      : Promise.resolve([]),
  ]);

  const bySlug = new Map<string, NormalizedActivity>();

  for (const entry of localEntries) {
    const activity = normalizeLocalActivity(entry);
    bySlug.set(activity.slug, activity);
  }

  for (const entry of notionEntries) {
    const activity = normalizeNotionActivity(entry);
    if (activity) bySlug.set(activity.slug, activity);
  }

  return [...bySlug.values()].sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function allTags(items: { data: { tags: string[] } }[]): string[] {
  return [...new Set(items.flatMap((i) => i.data.tags))].sort((a, b) =>
    a.localeCompare(b, 'ja'),
  );
}
