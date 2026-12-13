import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * 严格要求精确到秒且带偏移时区的 ISO-8601 时间戳（统一使用 +08:00 北京时间）
 * 示例：2026-12-13T21:05:00+08:00
 */
const ISO_DATETIME_SECONDS_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/;

const isoDateTimeField = z
  .union([z.string(), z.date()])
  .transform((val) => {
    if (val instanceof Date) return val;
    const trimmed = val.trim();
    if (!ISO_DATETIME_SECONDS_RE.test(trimmed)) {
      throw new Error(`时间格式必须精确到秒（如 2026-12-13T21:05:00+08:00），当前值：${trimmed}`);
    }
    return new Date(trimmed);
  });

const posts = defineCollection({
  // 仅将包含 index.md 或 index.mdx 的文件夹识别为一篇文章，支持任意多级分类子目录
  loader: glob({
    pattern: '**/index.{md,mdx}',
    base: './src/content/posts',
    generateId: ({ entry }) => {
      // entry 形如 "学习笔记/2026-09-14-容器化：Docker/index.md"
      // 去掉末尾的 /index.md(x) 保留相对路径以便提取分类与文章文件夹名
      return entry.replace(/\/index\.(md|mdx)$/i, '');
    },
  }),
  schema: z.object({
    title: z.string().min(1, '文章必须填写 title'),
    published: isoDateTimeField,
    updated: isoDateTimeField.optional(),
    category: z.string().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    description: z.string().optional(),
  }),
});

export const collections = { posts };
