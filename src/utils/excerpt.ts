/**
 * 从 Markdown / MDX 正文开头自动提取干净的摘要文本，免去手动写 description。
 */
export function extractExcerpt(body: string | undefined, maxLength = 150): string {
  if (!body) return '';

  let text = body
    // 移除 MDX import / export 语句
    .replace(/^(?:import|export)\s+.*$/gm, '')
    // 移除围栏代码块
    .replace(/```[\s\S]*?```/g, ' ')
    // 移除块级数学公式
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    // 移除自闭合 JSX / HTML 标签 (如 <DemoComponent client:visible />)
    .replace(/<[A-Za-z][^>]*\/>/g, ' ')
    // 移除成对 HTML / JSX 标签但保留简单文字
    .replace(/<\/?[A-Za-z][^>]*>/g, ' ')
    // 移除图片 ![alt](url)
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    // 链接 [text](url) -> text
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    // 移除 Markdown 表格分隔行与竖线
    .replace(/^\|?[\s:-]+\|[\s|:-]*$/gm, '')
    .replace(/\|/g, ' ')
    // 移除标题符号、引用符号、列表符号、分割线
    .replace(/^#{1,6}\s+.*$/gm, '')
    .replace(/^>\s?/gm, '')
    .replace(/^[-*+]\s+/gm, '')
    .replace(/^\d+\.\s+/gm, '')
    .replace(/^[-*_]{3,}$/gm, '')
    // 移除行内代码反引号与加粗/斜体/删除线标记
    .replace(/`([^`]+)`/g, '$1')
    .replace(/(\*\*|__|\*|_|~~)/g, '')
    // 合并空白与换行
    .replace(/\s+/g, ' ')
    .trim();

  if (!text) {
    // 如果开头全是标题，兜底保留标题文字
    text = body
      .replace(/^(?:import|export)\s+.*$/gm, '')
      .replace(/```[\s\S]*?```/g, ' ')
      .replace(/[#>*_`[\]()|]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  if (text.length <= maxLength) return text;

  const slice = text.slice(0, maxLength);
  // 尽量在自然句末或逗号处截断
  const lastBreak = Math.max(
    slice.lastIndexOf('。'),
    slice.lastIndexOf('！'),
    slice.lastIndexOf('？'),
    slice.lastIndexOf('；'),
    slice.lastIndexOf('. '),
    slice.lastIndexOf('，'),
  );

  if (lastBreak > maxLength * 0.55) {
    return slice.slice(0, lastBreak + 1).trim();
  }

  return `${slice.trim()}…`;
}

/**
 * 统计中英文字数与预估阅读时长（分钟）。
 */
export function getReadingStats(body: string | undefined): { words: number; minutes: number } {
  if (!body) return { words: 0, minutes: 1 };
  const cleaned = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/^(?:import|export)\s+.*$/gm, '')
    .replace(/<[^>]+>/g, ' ');

  const cjkCount = (cleaned.match(/[\u4e00-\u9fa5]/g) || []).length;
  const latinCount = (cleaned.replace(/[\u4e00-\u9fa5]/g, ' ').match(/[A-Za-z0-9_]+/g) || []).length;
  const words = cjkCount + latinCount;
  const minutes = Math.max(1, Math.ceil(words / 350));
  return { words, minutes };
}
