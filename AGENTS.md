# AI 协作入口说明（AGENTS.md）

本仓库为个人静态博客（Astro 5 + MDX + React + Tailwind CSS v4）。

## 核心规范文档路由

- **文章编写、规范、组件与分品类要求（必读）**：请完整阅读并严格遵循根目录下的 **[WRITING_GUIDE.md](./WRITING_GUIDE.md)**。
- **项目架构、目录结构与开发命令**：参见 **[README.md](./README.md)**。

## 不可突破的快速底线

1. **一文一文件夹**：文章统一位于 `src/content/posts/<大分类>/YYYY-MM-DD-<文章标题>/index.mdx`，优先用 `pnpm new` 生成骨架。
2. **时间戳格式**：`published`（必填）与 `updated`（可选）必须为精确到秒的 `+08:00` 时间（`YYYY-MM-DDTHH:mm:ss+08:00`）；修改旧文时**禁止改动原 `published`**；不写 `description`。
3. **独立成篇 & 通用纯粹**：严禁跨文章串联引用；`学习笔记` 保持纯粹通用视角，且至少参考引用 1 篇官方代表性文档。
4. **可视化按需添加**：有教学价值才加，形态不限于可交互（静态矢量图同样适用），复用 `src/styles/global.css` 主题变量。
5. **交付门禁**：每次新增或修改文章后，必须执行 `pnpm validate`（或 `pnpm build`）确认 0 报错。
