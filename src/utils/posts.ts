import { getCollection, type CollectionEntry } from 'astro:content';
import { extractExcerpt, getReadingStats } from './excerpt';

export interface PostItem {
  entry: CollectionEntry<'posts'>;
  slug: string;
  title: string;
  published: Date;
  updated?: Date;
  category: string;
  tags: string[];
  excerpt: string;
  words: number;
  minutes: number;
}

function resolveSlugAndCategory(id: string): { slug: string; folderCategory?: string } {
  // id 形如 "学习笔记/2026-09-14-容器化：Docker" 或 "2026-12-13-新博客"
  const parts = id.split('/').filter(Boolean);
  const folderName = parts[parts.length - 1] || id;
  const folderCategory = parts.length > 1 ? parts[0] : undefined;
  return {
    slug: folderName,
    folderCategory,
  };
}

export async function getPublishedPosts(): Promise<PostItem[]> {
  const entries = await getCollection('posts', ({ data }) => {
    return import.meta.env.PROD ? !data.draft : true;
  });

  const items: PostItem[] = entries.map((entry) => {
    const { slug, folderCategory } = resolveSlugAndCategory(entry.id);
    const category = entry.data.category?.trim() || folderCategory || '随笔';
    const excerpt = entry.data.description?.trim() || extractExcerpt(entry.body, 150);
    const { words, minutes } = getReadingStats(entry.body);

    return {
      entry,
      slug,
      title: entry.data.title.trim(),
      published: entry.data.published,
      updated: entry.data.updated,
      category,
      tags: entry.data.tags || [],
      excerpt,
      words,
      minutes,
    };
  });

  return items.sort((a, b) => b.published.getTime() - a.published.getTime());
}

export function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatDateTime(date: Date): string {
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  const ss = String(date.getSeconds()).padStart(2, '0');
  return `${formatDate(date)} ${hh}:${mm}:${ss}`;
}
