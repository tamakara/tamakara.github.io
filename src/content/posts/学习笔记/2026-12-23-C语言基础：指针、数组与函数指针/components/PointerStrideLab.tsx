import { useState } from 'react';

type ExprMode = 'a' | 'a1' | 'ampa1' | 'trick';

interface Slot {
  idx: number;
  name: string;
  addr: string;
  val: string;
  oob?: boolean;
}

const SLOTS: Slot[] = [
  { idx: 0, name: 'a[0]', addr: '0x20000000', val: '10' },
  { idx: 1, name: 'a[1]', addr: '0x20000004', val: '20' },
  { idx: 2, name: 'a[2]', addr: '0x20000008', val: '30' },
  { idx: 3, name: 'a[3]', addr: '0x2000000C', val: '40' },
  { idx: 4, name: '尾后地址', addr: '0x20000010', val: '??', oob: true },
];

const MODES: Record<
  ExprMode,
  {
    label: string;
    target: number;
    stride: string;
    type: string;
    addr: string;
    deref: string;
    isError?: boolean;
    note: string;
  }
> = {
  a: {
    label: 'a',
    target: 0,
    stride: '步长 = sizeof(int) = 4 B',
    type: 'int *',
    addr: '0x20000000',
    deref: '*a == 10',
    note: '在大多数表达式中，数组名 a 自动转换为指向首元素的指针（类型 int *），指向 a[0] 的地址 0x20000000。',
  },
  a1: {
    label: 'a + 1',
    target: 1,
    stride: '偏移 = +1 × 4 B = +4 B',
    type: 'int *',
    addr: '0x20000004',
    deref: '*(a + 1) == 20',
    note: '因为 a 转换后的类型是 int *，a + 1 向前步进 1 个 int（4 字节），准确指向 a[1]。',
  },
  ampa1: {
    label: '&a + 1',
    target: 4,
    stride: '偏移 = +1 × 16 B = +16 B',
    type: 'int (*)[4]（数组指针）',
    addr: '0x20000010',
    deref: '指向数组末尾之后（不可解引用）',
    isError: true,
    note: '取地址运算符 & 抑制数组退化。&a 的类型是指向整个数组的指针 int (*)[4]，因此 &a + 1 一次跨越 4 × 4 = 16 字节，落在尾后地址 0x20000010。',
  },
  trick: {
    label: '(int *)(&a + 1) - 1',
    target: 3,
    stride: '+16 B 后强转为 int *，再 -4 B',
    type: 'int *',
    addr: '0x2000000C',
    deref: '*((int *)(&a + 1) - 1) == 40',
    note: '&a + 1 先抵达尾后地址 0x20000010；强制转换为 int * 后，指针步长变为 4 字节，再减 1 回退 4 字节，恰好指向最后一个元素 a[3] = 40。',
  },
};

export default function PointerStrideLab() {
  const [mode, setMode] = useState<ExprMode>('a');
  const current = MODES[mode];

  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5 text-xs">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <h4 className="text-sm font-bold text-[var(--text-90)]">
            互动演示：数组名退化与指针算术步长（<code className="font-mono">int a[4]</code>）
          </h4>
          <p className="text-xs text-[var(--text-50)] mt-0.5">
            假设 32 位平台（<code className="font-mono">int</code> 占 4 字节），切换表达式观察指针类型、步长与目标地址变化。
          </p>
        </div>

        <div className="inline-flex flex-wrap rounded-lg border border-[var(--line-divider)] overflow-hidden">
          {(['a', 'a1', 'ampa1', 'trick'] as ExprMode[]).map((k, idx) => (
            <button
              key={k}
              type="button"
              onClick={() => setMode(k)}
              className={`px-2.5 py-1 font-mono font-medium cursor-pointer transition-colors ${
                idx > 0 ? 'border-l border-[var(--line-divider)]' : ''
              } ${
                mode === k
                  ? 'bg-[var(--primary)] text-white'
                  : 'bg-[var(--card-bg)] text-[var(--text-75)] hover:text-[var(--primary)]'
              }`}
            >
              {MODES[k].label}
            </button>
          ))}
        </div>
      </div>

      {/* 内存条 */}
      <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3.5 mb-3">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 font-mono">
          <span className="text-[var(--text-50)]">int a[4] = {'{'}10, 20, 30, 40{'}'};（总占 16 B）</span>
          <span
            className={`font-semibold ${
              current.isError ? 'text-rose-600 dark:text-rose-400' : 'text-[var(--primary)]'
            }`}
          >
            {current.stride}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 font-mono text-center">
          {SLOTS.map((s) => {
            const hit = s.idx === current.target;
            return (
              <div
                key={s.idx}
                className={`rounded-lg border-2 p-2 transition-colors ${s.oob ? 'border-dashed' : ''} ${
                  hit
                    ? s.oob
                      ? 'border-rose-500 bg-rose-500/10'
                      : 'border-[var(--primary)] bg-[var(--primary)]/10'
                    : 'border-[var(--line-divider)] bg-[var(--btn-regular-bg)]/30'
                }`}
              >
                <div className="text-[var(--text-50)]">{s.name}</div>
                <div className="text-sm font-bold text-[var(--text-90)] my-0.5">{s.val}</div>
                <div className="text-[11px] text-[var(--text-50)]">{s.addr}</div>
                <div
                  className={`mt-1 text-[11px] font-bold ${
                    hit
                      ? s.oob
                        ? 'text-rose-600 dark:text-rose-400'
                        : 'text-[var(--primary)]'
                      : 'invisible'
                  }`}
                >
                  ▲ 当前指向
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 属性栏 */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-3 font-mono">
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] px-3 py-2">
          <div className="font-sans text-[var(--text-50)]">表达式类型</div>
          <div className="font-bold text-[var(--primary)] mt-0.5">{current.type}</div>
        </div>
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] px-3 py-2">
          <div className="font-sans text-[var(--text-50)]">计算得到的地址</div>
          <div className="font-bold text-[var(--text-90)] mt-0.5">{current.addr}</div>
        </div>
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] px-3 py-2">
          <div className="font-sans text-[var(--text-50)]">解引用结果</div>
          <div
            className={`font-bold mt-0.5 ${
              current.isError ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'
            }`}
          >
            {current.deref}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] px-3 py-2 text-[var(--text-75)] leading-relaxed">
        {current.note}
      </div>
    </div>
  );
}
