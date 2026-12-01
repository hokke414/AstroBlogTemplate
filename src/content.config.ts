import { defineCollection, z } from 'astro:content';
import { glob, type Loader } from 'astro/loaders';
import { notionLoader, notionPageSchema } from '@astro-notion/loader';
import { transformedPropertySchema } from '@astro-notion/loader/schemas';
import { NOTION_DATA_SOURCE_IDS, notionEnabled } from './utils/notion';

const notionBlogSchema = notionPageSchema({
  properties: z.object({
    Name: transformedPropertySchema.title,
    Slug: transformedPropertySchema.rich_text,
    Description: transformedPropertySchema.rich_text,
    PubDate: transformedPropertySchema.date,
    UpdatedDate: transformedPropertySchema.date,
    Tags: transformedPropertySchema.multi_select,
    Category: transformedPropertySchema.select,
    Draft: transformedPropertySchema.checkbox,
    Cover: transformedPropertySchema.url,
  }),
});

const notionProjectSchema = notionPageSchema({
  properties: z.object({
    Name: transformedPropertySchema.title,
    Slug: transformedPropertySchema.rich_text,
    Description: transformedPropertySchema.rich_text,
    Tags: transformedPropertySchema.multi_select,
    GitHub: transformedPropertySchema.url,
    Demo: transformedPropertySchema.url,
    Featured: transformedPropertySchema.checkbox,
    Status: transformedPropertySchema.select,
    StartDate: transformedPropertySchema.date,
    EndDate: transformedPropertySchema.date,
    Draft: transformedPropertySchema.checkbox,
  }),
});

const notionActivitySchema = notionPageSchema({
  properties: z.object({
    Name: transformedPropertySchema.title,
    Slug: transformedPropertySchema.rich_text,
    Description: transformedPropertySchema.rich_text,
    Date: transformedPropertySchema.date,
    EndDate: transformedPropertySchema.date,
    Type: transformedPropertySchema.select,
    Organization: transformedPropertySchema.select,
    Role: transformedPropertySchema.rich_text,
    Image: transformedPropertySchema.url,
    Links: transformedPropertySchema.rich_text,
    Featured: transformedPropertySchema.checkbox,
    Draft: transformedPropertySchema.checkbox,
  }),
});

// NOTION_TOKEN がない環境では空のコレクションとして扱う
const disabledNotionLoader: Loader = {
  name: 'notion-disabled',
  async load() {},
};

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    category: z.string().optional(),
    image: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    tags: z.array(z.string()),
    github: z.string().optional(),
    demo: z.string().optional(),
    featured: z.boolean().default(false),
    status: z.enum(['active', 'wip', 'archived']).default('active'),
    startDate: z.coerce.date(),
    endDate: z.coerce.date().optional(),
  }),
});

const activities = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/activities' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    endDate: z.coerce.date().optional(),
    type: z.enum(['community', 'event', 'oss', 'hackathon', 'other']),
    organization: z.string().optional(),
    role: z.string().optional(),
    image: z.string().optional(),
    links: z
      .array(z.object({ label: z.string(), url: z.string() }))
      .optional(),
    featured: z.boolean().default(false),
  }),
});

const notionBlog = defineCollection({
  loader: notionEnabled
    ? notionLoader({
        auth: import.meta.env.NOTION_TOKEN,
        data_source_id: NOTION_DATA_SOURCE_IDS.blog,
        collectionName: 'notion-blog',
        filter: { property: 'Draft', checkbox: { equals: false } },
        sorts: [{ property: 'PubDate', direction: 'descending' }],
        imageSavePath: 'assets/images/notion/blog',
        publicPath: 'public/notion-assets',
      })
    : disabledNotionLoader,
  schema: notionBlogSchema,
});

const notionProjects = defineCollection({
  loader: notionEnabled
    ? notionLoader({
        auth: import.meta.env.NOTION_TOKEN,
        data_source_id: NOTION_DATA_SOURCE_IDS.projects,
        collectionName: 'notion-projects',
        filter: { property: 'Draft', checkbox: { equals: false } },
        sorts: [{ property: 'StartDate', direction: 'descending' }],
        imageSavePath: 'assets/images/notion/projects',
        publicPath: 'public/notion-assets',
      })
    : disabledNotionLoader,
  schema: notionProjectSchema,
});

const notionActivities = defineCollection({
  loader: notionEnabled
    ? notionLoader({
        auth: import.meta.env.NOTION_TOKEN,
        data_source_id: NOTION_DATA_SOURCE_IDS.activities,
        collectionName: 'notion-activities',
        filter: { property: 'Draft', checkbox: { equals: false } },
        sorts: [{ property: 'Date', direction: 'descending' }],
        imageSavePath: 'assets/images/notion/activities',
        publicPath: 'public/notion-assets',
      })
    : disabledNotionLoader,
  schema: notionActivitySchema,
});

export const collections = {
  blog,
  projects,
  activities,
  notionBlog,
  notionProjects,
  notionActivities,
};
