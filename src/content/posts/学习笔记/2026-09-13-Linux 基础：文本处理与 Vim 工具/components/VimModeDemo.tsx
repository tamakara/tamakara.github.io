import { useState } from 'react';

interface ModeSpec {
  id: 'normal' | 'insert' | 'visual' | 'command';
  name: string;
  badge: string;
  enter: string;
  desc: string;
  shortcuts: { key: string; action: string }[];
}

const MODES: ModeSpec[] = [
  {
    id: 'normal',
    name: '普通模式 (Normal)',
    badge: 'bg-indigo-500/20 text-indigo-600 dark:text-indigo-300 border-indigo-500/40',
    enter: '默认进入 / 任意模式按 Esc 返回',
    desc: 'Vim 的大本营：所有按键都是移动、复制、删除等编辑指令，不是直接打字。',
    shortcuts: [
      { key: 'h j k l', action: '左 / 下 / 上 / 右移动光标' },
      { key: 'gg / G', action: '跳到文件首行 / 末行' },
      { key: 'dd / yy / p', action: '剪切整行 / 复制整行 / 粘贴' },
      { key: 'u / Ctrl+r', action: '撤销 / 重做' },
      { key: '/关键词', action: '向下搜索（n 下一个，N 上一个）' },
    ],
  },
  {
    id: 'insert',
    name: '插入模式 (Insert)',
    badge: 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 border-emerald-500/40',
    enter: '在普通模式按 i / a / o',
    desc: '和普通记事本一样正常打字编辑；改完代码记得第一时间按 Esc 回到普通模式。',
    shortcuts: [
      { key: 'i / I', action: '光标前插入 / 行首插入' },
      { key: 'a / A', action: '光标后插入 / 行尾插入' },
      { key: 'o / O', action: '下方新开一行 / 上方新开一行' },
      { key: 'Esc', action: '退出插入模式，返回普通模式' },
    ],
  },
  {
    id: 'visual',
    name: '可视模式 (Visual)',
    badge: 'bg-amber-500/20 text-amber-600 dark:text-amber-300 border-amber-500/40',
    enter: '在普通模式按 v / V / Ctrl+v',
    desc: '像鼠标拖选一样高亮选中一段文本，再配合 y 复制、d 删除或 > 批量缩进。',
    shortcuts: [
      { key: 'v', action: '按字符选中' },
      { key: 'V', action: '按整行选中' },
      { key: 'Ctrl + v', action: '块选中（批量给多行加 // 注释神器）' },
      { key: 'y / d', action: '复制 / 删除选中区域' },
    ],
  },
  {
    id: 'command',
    name: '底行命令模式 (Command)',
    badge: 'bg-violet-500/20 text-violet-600 dark:text-violet-300 border-violet-500/40',
    enter: '在普通模式按 :',
    desc: '负责保存、退出、全局替换、显示行号等文件级操作。',
    shortcuts: [
      { key: ':w / :q', action: '保存 / 退出' },
      { key: ':wq', action: '保存并退出' },
      { key: ':q!', action: '放弃修改强制退出（保命必背）' },
      { key: ':%s/旧/新/g', action: '全文批量替换' },
      { key: ':set nu', action: '显示行号' },
    ],
  },
];

export default function VimModeDemo() {
  const [active, setActive] = useState<ModeSpec['id']>('normal');
  const cur = MODES.find((m) => m.id === active) || MODES[0];

  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5">
      <div className="mb-4">
        <h4 className="text-sm font-bold text-[var(--text-90)]">
          互动速查：Vim 四大模式切换与保命快捷键
        </h4>
        <p className="text-xs text-[var(--text-50)] mt-0.5">
          核心铁律：一切操作以 Normal 模式为枢纽，迷路了连按两下 Esc 准没错。
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
        {MODES.map((m) => {
          const isCur = m.id === active;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setActive(m.id)}
              className={`rounded-xl border px-3 py-2 text-left text-xs transition-all cursor-pointer ${
                isCur
                  ? 'border-[var(--primary)] bg-[var(--card-bg)] shadow-xs font-bold text-[var(--primary)]'
                  : 'border-[var(--line-divider)] bg-[var(--card-bg)]/60 text-[var(--text-75)] hover:border-[var(--primary)]/50'
              }`}
            >
              {m.name}
            </button>
          );
        })}
      </div>

      <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className={`rounded-lg border px-2.5 py-0.5 text-xs font-semibold ${cur.badge}`}>
            {cur.name}
          </span>
          <span className="font-mono text-[11px] text-[var(--text-50)]">进入方式：{cur.enter}</span>
        </div>
        <p className="text-xs text-[var(--text-75)] mb-3 leading-relaxed">{cur.desc}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {cur.shortcuts.map((s) => (
            <div
              key={s.key}
              className="flex items-center justify-between gap-2 rounded-lg bg-[var(--btn-regular-bg)]/50 px-3 py-1.5 text-xs"
            >
              <kbd className="font-mono font-semibold text-[var(--primary)]">{s.key}</kbd>
              <span className="text-[var(--text-75)] text-right">{s.action}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
