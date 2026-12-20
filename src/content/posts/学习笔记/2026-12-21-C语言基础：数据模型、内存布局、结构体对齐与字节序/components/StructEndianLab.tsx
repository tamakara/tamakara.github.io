import { useState } from 'react';

type LayoutMode = 'default' | 'reorder' | 'pack1';
type EndianMode = 'little' | 'big';

interface MemCell {
  kind: 'a' | 'b' | 'c' | 'pad';
  label: string;
  val: string;
}

export default function StructEndianLab() {
  const [mode, setMode] = useState<LayoutMode>('default');
  const [endian, setEndian] = useState<EndianMode>('little');

  const bBytes =
    endian === 'little'
      ? [
          { val: '0x78', label: 'b[0] 低位' },
          { val: '0x56', label: 'b[1]' },
          { val: '0x34', label: 'b[2]' },
          { val: '0x12', label: 'b[3] 高位' },
        ]
      : [
          { val: '0x12', label: 'b[0] 高位' },
          { val: '0x34', label: 'b[1]' },
          { val: '0x56', label: 'b[2]' },
          { val: '0x78', label: 'b[3] 低位' },
        ];

  let code = '';
  let cells: MemCell[] = [];
  let note = '';

  if (mode === 'default') {
    code = `struct S {\n  uint8_t  a; // 0xAA，偏移 0\n  uint32_t b; // 0x12345678，偏移 4\n  uint8_t  c; // 0xCC，偏移 8\n};`;
    cells = [
      { kind: 'a', label: 'a', val: '0xAA' },
      { kind: 'pad', label: 'PAD', val: '--' },
      { kind: 'pad', label: 'PAD', val: '--' },
      { kind: 'pad', label: 'PAD', val: '--' },
      ...bBytes.map((x) => ({ kind: 'b' as const, label: x.label, val: x.val })),
      { kind: 'c', label: 'c', val: '0xCC' },
      { kind: 'pad', label: 'PAD', val: '--' },
      { kind: 'pad', label: 'PAD', val: '--' },
      { kind: 'pad', label: 'PAD', val: '--' },
    ];
    note =
      '默认对齐下，uint32_t 必须从 4 的整数倍偏移（+4）开始，因此 a 后填充 3 字节；整体大小须为最大基本成员（4 字节）的整数倍，c 后再填充 3 字节，共 12 字节。';
  } else if (mode === 'reorder') {
    code = `struct S {\n  uint32_t b; // 0x12345678，偏移 0\n  uint8_t  a; // 0xAA，偏移 4\n  uint8_t  c; // 0xCC，偏移 5\n};`;
    cells = [
      ...bBytes.map((x) => ({ kind: 'b' as const, label: x.label, val: x.val })),
      { kind: 'a', label: 'a', val: '0xAA' },
      { kind: 'c', label: 'c', val: '0xCC' },
      { kind: 'pad', label: 'PAD', val: '--' },
      { kind: 'pad', label: 'PAD', val: '--' },
    ];
    note =
      '按成员宽度从大到小排列后，不改变任何逻辑即可将 sizeof 从 12 字节降至 8 字节（节省 33% 内存），同时所有成员仍保持自然对齐。';
  } else {
    code = `#pragma pack(1)\nstruct S {\n  uint8_t  a; // 偏移 0\n  uint32_t b; // 偏移 1（非对齐）\n  uint8_t  c; // 偏移 5\n};\n#pragma pack()`;
    cells = [
      { kind: 'a', label: 'a', val: '0xAA' },
      ...bBytes.map((x) => ({ kind: 'b' as const, label: x.label, val: x.val })),
      { kind: 'c', label: 'c', val: '0xCC' },
    ];
    note =
      '#pragma pack(1) 消除全部填充字节（共 6 字节），常用于与网络或二进制协议帧严格对齐；代价是成员 b 跨越 4 字节字边界，部分架构需要两次总线访存拼接。';
  }

  const padCount = cells.filter((c) => c.kind === 'pad').length;

  const cellStyle = (kind: MemCell['kind']) => {
    switch (kind) {
      case 'a':
        return 'border-sky-500/45 bg-sky-500/10 text-[var(--text-90)]';
      case 'b':
        return 'border-[var(--primary)]/50 bg-[var(--primary)]/10 text-[var(--text-90)]';
      case 'c':
        return 'border-emerald-500/45 bg-emerald-500/10 text-[var(--text-90)]';
      case 'pad':
        return 'border-dashed border-[var(--line-divider)] bg-transparent text-[var(--text-50)] opacity-75';
    }
  };

  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5 text-xs">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <h4 className="text-sm font-bold text-[var(--text-90)]">
            互动实验室：结构体字节对齐、成员重排与大小端字节序
          </h4>
          <p className="text-xs text-[var(--text-50)] mt-0.5">
            切换对齐策略与大小端模式，观察成员 <code className="font-mono">b = 0x12345678</code> 在真实内存字节格中的排布。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-[var(--line-divider)] overflow-hidden">
            {(
              [
                ['default', '默认对齐 (12B)'],
                ['reorder', '成员重排 (8B)'],
                ['pack1', 'pack(1) (6B)'],
              ] as const
            ).map(([k, label], idx) => (
              <button
                key={k}
                type="button"
                onClick={() => setMode(k)}
                className={`px-2.5 py-1 font-medium cursor-pointer transition-colors ${
                  idx > 0 ? 'border-l border-[var(--line-divider)]' : ''
                } ${
                  mode === k
                    ? 'bg-[var(--primary)] text-white'
                    : 'bg-[var(--card-bg)] text-[var(--text-75)] hover:text-[var(--primary)]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="inline-flex rounded-lg border border-[var(--line-divider)] overflow-hidden">
            {(
              [
                ['little', '小端 (x86/Arm)'],
                ['big', '大端 (网络序)'],
              ] as const
            ).map(([k, label], idx) => (
              <button
                key={k}
                type="button"
                onClick={() => setEndian(k)}
                className={`px-2.5 py-1 font-medium cursor-pointer transition-colors ${
                  idx > 0 ? 'border-l border-[var(--line-divider)]' : ''
                } ${
                  endian === k
                    ? 'bg-[var(--primary)] text-white'
                    : 'bg-[var(--card-bg)] text-[var(--text-75)] hover:text-[var(--primary)]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 代码 + 统计 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3">
          <div className="font-semibold text-[var(--text-75)] mb-1.5">结构体定义</div>
          <pre className="m-0 font-mono text-[12px] leading-relaxed text-[var(--text-90)] whitespace-pre-wrap">
            {code}
          </pre>
        </div>

        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3 flex flex-col justify-between">
          <div className="font-semibold text-[var(--text-75)]">空间统计</div>
          <div className="grid grid-cols-3 gap-2 my-2 text-center">
            <div className="rounded-lg border border-[var(--line-divider)] bg-[var(--btn-regular-bg)]/40 py-2">
              <div className="text-[var(--text-50)]">sizeof</div>
              <div className="font-mono text-base font-bold text-[var(--primary)]">{cells.length} B</div>
            </div>
            <div className="rounded-lg border border-[var(--line-divider)] bg-[var(--btn-regular-bg)]/40 py-2">
              <div className="text-[var(--text-50)]">有效载荷</div>
              <div className="font-mono text-base font-bold text-emerald-600 dark:text-emerald-400">6 B</div>
            </div>
            <div className="rounded-lg border border-[var(--line-divider)] bg-[var(--btn-regular-bg)]/40 py-2">
              <div className="text-[var(--text-50)]">填充字节</div>
              <div
                className={`font-mono text-base font-bold ${
                  padCount === 0
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : padCount <= 2
                      ? 'text-amber-600 dark:text-amber-400'
                      : 'text-rose-600 dark:text-rose-400'
                }`}
              >
                {padCount} B
              </div>
            </div>
          </div>
          <div className="text-[var(--text-50)]">
            {endian === 'little'
              ? '当前小端模式：低地址存放最低有效字节 0x78，高地址存放最高有效字节 0x12。'
              : '当前大端模式：低地址存放最高有效字节 0x12，高地址存放最低有效字节 0x78。'}
          </div>
        </div>
      </div>

      {/* 字节格子 */}
      <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3 space-y-2">
        <div className="flex items-center justify-between text-[var(--text-50)]">
          <span className="font-semibold text-[var(--text-75)]">内存按字节排布（每行 4 字节 = 1 个 32 位机器字）</span>
          <span className="font-mono">偏移 +0 → +{cells.length - 1}</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono">
          {cells.map((cell, idx) => (
            <div
              key={`${idx}-${cell.label}`}
              className={`rounded-lg border px-2.5 py-1.5 flex items-center justify-between ${cellStyle(cell.kind)}`}
            >
              <span className="text-[var(--text-50)]">+{idx}</span>
              <span className="font-bold">{cell.val}</span>
              <span className="text-[11px] opacity-85">{cell.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] px-3 py-2 text-[var(--text-75)] leading-relaxed">
        {note}
      </div>
    </div>
  );
}
