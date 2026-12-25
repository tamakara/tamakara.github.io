import { useState } from 'react';

type Mode = 'inversion' | 'inheritance';

interface Seg {
  span: number;
  label: string;
  tone: 'hi' | 'boost' | 'warn' | 'err' | 'lo' | 'wait' | 'empty';
}

const SCENES: Record<Mode, { rows: { name: string; segs: Seg[] }[]; summary: string }> = {
  inversion: {
    rows: [
      {
        name: '高优 H',
        segs: [
          { span: 2, label: '', tone: 'empty' },
          { span: 1, label: '等锁阻塞', tone: 'wait' },
          { span: 5, label: '被中优 M 间接饿死等待', tone: 'err' },
          { span: 2, label: '拿锁完成', tone: 'hi' },
          { span: 2, label: '', tone: 'empty' },
        ],
      },
      {
        name: '中优 M',
        segs: [
          { span: 3, label: '', tone: 'empty' },
          { span: 4, label: '抢占低优 L 持续运行', tone: 'warn' },
          { span: 5, label: '', tone: 'empty' },
        ],
      },
      {
        name: '低优 L',
        segs: [
          { span: 2, label: '持锁运行', tone: 'lo' },
          { span: 5, label: '被 M 抢占，无法释放锁', tone: 'wait' },
          { span: 1, label: '释放锁', tone: 'lo' },
          { span: 4, label: '', tone: 'empty' },
        ],
      },
    ],
    summary:
      '优先级反转：低优先级任务 L 持有普通二值信号量，高优先级任务 H 等待该锁而阻塞；此时无关的中优先级任务 M 抢占了 L 的 CPU，导致 L 迟迟无法释放锁，最终 H 反而被优先级更低的 M 无限期延迟。',
  },
  inheritance: {
    rows: [
      {
        name: '高优 H',
        segs: [
          { span: 2, label: '', tone: 'empty' },
          { span: 2, label: '等待 L 释放', tone: 'wait' },
          { span: 2, label: '立即拿锁完成', tone: 'hi' },
          { span: 6, label: '', tone: 'empty' },
        ],
      },
      {
        name: '中优 M',
        segs: [
          { span: 6, label: '无法抢占（L 已临时提级至 H）', tone: 'wait' },
          { span: 4, label: '待 H 完成后再运行 M', tone: 'warn' },
          { span: 2, label: '', tone: 'empty' },
        ],
      },
      {
        name: '低优 L',
        segs: [
          { span: 2, label: '持 Mutex', tone: 'lo' },
          { span: 2, label: '提级至 H 速还锁', tone: 'boost' },
          { span: 8, label: '释放后恢复原低优先级', tone: 'empty' },
        ],
      },
    ],
    summary:
      '优先级继承（Mutex）：当高优先级任务 H 因等待 Mutex 阻塞时，内核临时将持锁的低优先级任务 L 提升至与 H 同等优先级，阻止中优先级任务 M 插队；L 迅速完成临界操作并释放锁后自动恢复原优先级，H 随即接管 CPU。',
  },
};

const SPAN_CLASS: Record<number, string> = {
  1: 'col-span-1',
  2: 'col-span-2',
  3: 'col-span-3',
  4: 'col-span-4',
  5: 'col-span-5',
  6: 'col-span-6',
  8: 'col-span-8',
};

const TONE_CLASS: Record<Seg['tone'], string> = {
  hi: 'bg-[var(--primary)] text-white font-semibold',
  boost: 'bg-emerald-600 text-white font-semibold',
  warn: 'bg-amber-500/85 text-slate-950 font-semibold',
  err: 'bg-rose-600 text-white font-semibold',
  lo: 'bg-[var(--btn-regular-bg)] border border-[var(--line-divider)] text-[var(--text-90)]',
  wait: 'border border-dashed border-[var(--line-divider)] text-[var(--text-50)]',
  empty: 'text-[var(--text-50)]',
};

export default function PriorityInversionLab() {
  const [mode, setMode] = useState<Mode>('inversion');
  const scene = SCENES[mode];

  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5 text-xs">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <h4 className="text-sm font-bold text-[var(--text-90)]">
            互动甘特图：优先级反转 vs 互斥量优先级继承
          </h4>
          <p className="text-xs text-[var(--text-50)] mt-0.5">
            对比高（H）、中（M）、低（L）三个任务在普通信号量与互斥量下的 CPU 调度时序。
          </p>
        </div>

        <div className="inline-flex rounded-lg border border-[var(--line-divider)] overflow-hidden">
          <button
            type="button"
            onClick={() => setMode('inversion')}
            className={`px-3 py-1 font-medium cursor-pointer transition-colors ${
              mode === 'inversion'
                ? 'bg-[var(--primary)] text-white'
                : 'bg-[var(--card-bg)] text-[var(--text-75)] hover:text-[var(--primary)]'
            }`}
          >
            普通信号量（反转）
          </button>
          <button
            type="button"
            onClick={() => setMode('inheritance')}
            className={`px-3 py-1 font-medium cursor-pointer border-l border-[var(--line-divider)] transition-colors ${
              mode === 'inheritance'
                ? 'bg-[var(--primary)] text-white'
                : 'bg-[var(--card-bg)] text-[var(--text-75)] hover:text-[var(--primary)]'
            }`}
          >
            Mutex 优先级继承
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3.5 mb-3 overflow-x-auto">
        <div className="min-w-[520px] space-y-2.5">
          <div className="grid grid-cols-12 pl-16 font-mono text-[11px] text-[var(--text-50)]">
            <span className="col-span-2">t0</span>
            <span className="col-span-2">t1</span>
            <span className="col-span-2">t2</span>
            <span className="col-span-2">t3</span>
            <span className="col-span-2">t4</span>
            <span className="col-span-2">t5</span>
          </div>

          {scene.rows.map((r) => (
            <div key={r.name} className="flex items-center gap-2">
              <div className="w-14 shrink-0 font-semibold text-[var(--text-90)]">{r.name}</div>
              <div className="flex-1 grid grid-cols-12 gap-1">
                {r.segs.map((seg, i) => (
                  <div
                    key={`${r.name}-${i}`}
                    className={`${SPAN_CLASS[seg.span]} rounded-md px-1.5 py-1.5 text-center truncate text-[11px] ${TONE_CLASS[seg.tone]}`}
                  >
                    {seg.label}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] px-3 py-2 text-[var(--text-75)] leading-relaxed">
        {scene.summary}
      </div>
    </div>
  );
}
