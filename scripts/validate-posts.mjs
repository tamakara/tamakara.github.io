#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const POSTS_ROOT = path.resolve(__dirname, '../src/content/posts');

const ISO_SECONDS_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/;
const FOLDER_DATE_RE = /^(\d{4}-\d{2}-\d{2})-(.+)$/;

function walk(dir, results = { entries: [], strayMd: [] }) {
  if (!fs.existsSync(dir)) return results;
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, item.name);
    if (item.isDirectory()) {
      walk(full, results);
    } else if (item.isFile() && /\.(md|mdx)$/i.test(item.name)) {
      if (/^index\.(md|mdx)$/i.test(item.name)) {
        results.entries.push(full);
      } else {
        results.strayMd.push(full);
      }
    }
  }
  return results;
}

function parseFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return null;
  const fmRaw = match[1];
  const body = match[2];
  const data = {};
  for (const line of fmRaw.split(/\r?\n/)) {
    const m = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (m) {
      data[m[1]] = m[2].trim().replace(/^['"]|['"]$/g, '');
    }
  }
  return { data, body };
}

const { entries, strayMd } = walk(POSTS_ROOT);
const errors = [];
const warnings = [];
const seenSlugs = new Map();

for (const stray of strayMd) {
  warnings.push(`非 index 文件（不会被识别为文章）：${path.relative(POSTS_ROOT, stray)}`);
}

for (const file of entries) {
  const rel = path.relative(POSTS_ROOT, file);
  const folderName = path.basename(path.dirname(file));
  const raw = fs.readFileSync(file, 'utf8');
  const parsed = parseFrontmatter(raw);

  if (!parsed) {
    errors.push(`[${rel}] 缺少合法的 YAML Frontmatter`);
    continue;
  }

  const { data, body } = parsed;

  if (!data.title) {
    errors.push(`[${rel}] 缺少必填字段 title`);
  }

  if (!data.published) {
    errors.push(`[${rel}] 缺少必填字段 published`);
  } else if (!ISO_SECONDS_RE.test(data.published)) {
    errors.push(`[${rel}] published 必须精确到秒（如 2026-12-13T21:05:00+08:00），当前值：${data.published}`);
  }

  if (data.updated && !ISO_SECONDS_RE.test(data.updated)) {
    errors.push(`[${rel}] updated 必须精确到秒（如 2026-12-13T21:05:00+08:00），当前值：${data.updated}`);
  }

  if (data.published && data.updated && ISO_SECONDS_RE.test(data.published) && ISO_SECONDS_RE.test(data.updated)) {
    if (new Date(data.updated).getTime() < new Date(data.published).getTime()) {
      errors.push(`[${rel}] updated (${data.updated}) 早于 published (${data.published})`);
    }
  }

  const folderMatch = folderName.match(FOLDER_DATE_RE);
  if (!folderMatch) {
    errors.push(`[${rel}] 文章文件夹名应符合 YYYY-MM-DD-标题 规范，当前为：${folderName}`);
  } else if (data.published && ISO_SECONDS_RE.test(data.published)) {
    const pubDate = data.published.slice(0, 10);
    if (folderMatch[1] !== pubDate) {
      warnings.push(`[${rel}] 文件夹日期前缀 (${folderMatch[1]}) 与 published 日期 (${pubDate}) 不一致`);
    }
  }

  if (seenSlugs.has(folderName)) {
    errors.push(`[${rel}] 文章文件夹名重复（与 ${seenSlugs.get(folderName)} 冲突）：${folderName}`);
  } else {
    seenSlugs.set(folderName, rel);
  }

  if (!body.trim()) {
    warnings.push(`[${rel}] 文章正文为空`);
  }
}

if (warnings.length > 0) {
  console.log(`⚠️  发现 ${warnings.length} 条提醒：`);
  for (const w of warnings) console.log(`   - ${w}`);
}

if (errors.length > 0) {
  console.error(`❌ 文章校验失败（共 ${errors.length} 项错误）：`);
  for (const e of errors) console.error(`   - ${e}`);
  process.exit(1);
}

console.log(`✅ 文章校验通过：共扫描 ${entries.length} 篇文章文件夹，所有日期与结构均符合规范。`);
