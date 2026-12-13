# TAMAKARA's Blog

基于 **Astro 5 + MDX + React + Tailwind CSS v4** 极简自建的个人静态博客，部署于 GitHub Pages（[tamakara.top](https://tamakara.top)）。

设计目标：**纯静态极速加载 + 强迫症友好的“一文一文件夹”高内聚管理 + AI 时代文章内嵌互动小组件 + 全尺寸无障碍长文目录**。

---

## 核心特性

- **一文一文件夹（Page Bundle）+ 自由多级目录**：
  `src/content/posts/` 下可按分类自由建多级子目录，框架**只将包含 `index.md` 或 `index.mdx` 的文件夹识别为一篇文章**。文章正文、配图、专属 `.tsx` 互动小组件全部收口在同一个日期前缀文件夹内，删改迁移零残留。
- **AI 互动写作原生支持**：
  使用 `.mdx` 格式即可直接在文章中导入同目录下的 React 互动组件，并通过 `client:visible` 局部加载，保持首屏 0 冗余 JS。
- **全端长文目录（TOC）**：
  宽屏右侧独立卡片目录粘性吸顶（无滚动条、自动居中高亮当前章节）；窄屏 / 小窗口自动切换为顶部可折叠目录 + 右下角悬浮目录抽屉。
- **自动提取正文摘要**：
  首页文章列表自动清洗 Markdown/MDX 语法并截取正文前段自然句段，无需手动维护 `description`。
- **内置工具链**：
  `Ctrl + K` 本地全文检索、亮/暗主题切换（同步 Giscus 评论）、KaTeX 数学公式、Shiki 双主题代码高亮与一键复制、RSS / Sitemap 自动生成。

---

## 目录结构

```text
.
├── .github/workflows/deploy.yml   # GitHub Pages 自动构建与部署
├── public/                        # 站点图标、头像与验证文件
├── scripts/
│   ├── new-post.mjs               # 快速生成规范文章文件夹（pnpm new）
│   └── validate-posts.mjs         # 校验目录规范与秒级时间戳（pnpm validate）
├── src/
│   ├── components/                # 导航栏、侧边栏、全端目录、搜索弹窗、Giscus
│   ├── content/
│   │   └── posts/                 # 所有文章（自由按分类建子目录，一文一文件夹）
│   │       ├── 学习笔记/
│   │       │   └── 2026-09-14-容器化：Docker/
│   │       │       └── index.md
│   │       └── 杂谈/
│   │           └── 2026-12-13-新博客与互动组件演示/
│   │               ├── index.mdx
│   │               ├── components/
│   │               │   └── RingBufferDemo.tsx
│   │               └── assets/
│   ├── layouts/                   # 基础布局与三栏文章布局
│   ├── pages/                     # 主页、文章详情、归档、关于、RSS、搜索索引
│   ├── styles/global.css          # 主题配色变量、极光背景与排版样式
│   ├── utils/                     # 文章扫描排序、自动正文摘要、字数统计
│   ├── config.ts                  # 站点标题、作者信息、Giscus 配置
│   └── content.config.ts          # Astro Content Layer 扫描规则与 Zod 校验
└── package.json
```

---

## 常用命令

```bash
# 安装依赖
pnpm install

# 本地开发预览（http://localhost:4321）
pnpm dev

# 校验所有文章目录结构与秒级时间戳
pnpm validate

# 校验并构建纯静态站点（输出到 dist/）
pnpm build

# 本地预览构建产物
pnpm preview
```

---

## 新建文章与互动组件

使用内置脚手架 `pnpm new` 一键生成规范文章目录（包含 `index.mdx`、`components/`、`assets/`）与秒级北京时间（`+08:00`）Frontmatter：

```bash
# 创建文章
pnpm new "Linux 性能分析入门" --cat 学习笔记 --tags Linux,性能分析

# 支持多级分类目录
pnpm new "STM32 串口空闲中断与 DMA" --cat 嵌入式/STM32 --tags STM32,UART,DMA

# 创建草稿（生产构建时自动隐藏）
pnpm new "草稿标题" --cat 杂谈 --draft
```

需要互动小组件或配图时，直接放入对应文章文件夹的 `components/` 或 `assets/` 目录即可：

```mdx
import MyDemo from './components/MyDemo';

![示意图](./assets/diagram.png)
<MyDemo client:visible />
```

### Frontmatter 字段规范

构建前 `pnpm validate` 会自动校验所有文章，确保规范统一：

```yaml
---
title: 文章标题                       # 必填
published: 2026-12-13T21:05:00+08:00  # 必填，精确到秒（统一使用 +08:00 北京时间）
updated: 2026-12-13T21:05:00+08:00    # 可选，精确到秒，且不得早于 published
category: 学习笔记                     # 可选，不填时默认取所在顶层分类目录名
tags: [Linux, 运维]                    # 可选，标签数组
draft: false                          # 可选，true 表示草稿（仅开发预览可见）
---
```

> 无需填写 `description`，首页会自动从正文开头提取干净摘要；如需手动覆盖也可自行添加 `description` 字段。

---

## 部署

推送到 GitHub 仓库的 `main` 分支后，`.github/workflows/deploy.yml` 会自动执行 `pnpm run build`（含文章规范校验）并将静态产物发布至 GitHub Pages。
