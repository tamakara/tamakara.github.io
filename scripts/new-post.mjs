#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const POSTS_ROOT = path.resolve(__dirname, '../src/content/posts');

function formatLocalIsoSeconds(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  const y = date.getFullYear();
  const m = pad(date.getMonth() + 1);
  const d = pad(date.getDate());
  const hh = pad(date.getHours());
  const mm = pad(date.getMinutes());
  const ss = pad(date.getSeconds());

  const offsetMin = -date.getTimezoneOffset();
  const sign = offsetMin >= 0 ? '+' : '-';
  const absOffset = Math.abs(offsetMin);
  const offH = pad(Math.floor(absOffset / 60));
  const offM = pad(absOffset % 60);

  return {
    datePart: `${y}-${m}-${d}`,
    iso: `${y}-${m}-${d}T${hh}:${mm}:${ss}${sign}${offH}:${offM}`,
  };
}

function parseArgs(argv) {
  const opts = {
    title: '',
    cat: '学习笔记',
    tags: [],
    draft: false,
  };

  const positional = [];
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--cat' || arg === '-c') {
      opts.cat = argv[++i] || opts.cat;
    } else if (arg === '--tags' || arg === '-t') {
      const raw = argv[++i] || '';
      opts.tags = raw
        .split(/[,，]/)
        .map((s) => s.trim())
        .filter(Boolean);
    } else if (arg === '--draft') {
      opts.draft = true;
    } else if (arg === '--help' || arg === '-h') {
      console.log(`
用法：
  pnpm new "<文章标题>" [选项]

说明：
  统一创建文章文件夹（含 index.mdx、components/、assets/），
  自动生成精确到秒的北京时间（+08:00）Frontmatter。

选项：
  -c, --cat <分类路径>   分类目录（支持多级，如 "学习笔记" 或 "嵌入式/STM32"，默认：学习笔记）
  -t, --tags <标签>      逗号分隔的标签列表（如 "STM32,DMA,嵌入式"）
  --draft                将 draft 设为 true（草稿，构建时不发布）

示例：
  pnpm new "STM32 串口空闲中断与 DMA" --cat 嵌入式/STM32 --tags STM32,UART,DMA
`);
      process.exit(0);
    } else {
      positional.push(arg);
    }
  }

  opts.title = positional.join(' ').trim();
  return opts;
}

const opts = parseArgs(process.argv.slice(2));
if (!opts.title) {
  console.error('❌ 请提供文章标题，例如：pnpm new "我的新文章" --cat 杂谈');
  process.exit(1);
}

const { datePart, iso } = formatLocalIsoSeconds();
const safeFolderTitle = opts.title.replace(/[\\/:*?"<>|]/g, ' ').replace(/\s+/g, ' ').trim();
const folderName = `${datePart}-${safeFolderTitle}`;

const categoryParts = opts.cat.split(/[\\/]+/).filter(Boolean);
const topCategory = categoryParts[0] || '随笔';
const postDir = path.join(POSTS_ROOT, ...categoryParts, folderName);

if (fs.existsSync(postDir)) {
  console.error(`❌ 文章目录已存在：${postDir}`);
  process.exit(1);
}

fs.mkdirSync(path.join(postDir, 'components'), { recursive: true });
fs.mkdirSync(path.join(postDir, 'assets'), { recursive: true });

const tagsYaml = opts.tags.length > 0 ? `[${opts.tags.join(', ')}]` : '[]';

const indexContent = `---
title: ${opts.title}
published: ${iso}
updated: ${iso}
category: ${topCategory}
tags: ${tagsYaml}
draft: ${opts.draft}
---

在这里开始编写正文（首页会自动提取前段文字作为摘要，无需手写 description）。

## 第一节

正文内容……
`;

const indexPath = path.join(postDir, 'index.mdx');
fs.writeFileSync(indexPath, indexContent, 'utf8');

console.log(`✅ 已创建新文章目录：${path.relative(process.cwd(), postDir)}`);
console.log(`   - 正文：${path.relative(process.cwd(), indexPath)}`);
console.log(`   - 组件目录：${path.relative(process.cwd(), path.join(postDir, 'components'))}`);
console.log(`   - 资源目录：${path.relative(process.cwd(), path.join(postDir, 'assets'))}`);
