import { useState } from 'react';

const STEPS = [
  {
    short: '1. 加载 MSP',
    actor: '复位硬件逻辑',
    msp: '0x20020000',
    pc: '0x08000000',
    data: '未初始化',
    dataOk: false,
    bss: '未初始化',
    bssOk: false,
    desc: '上电复位后，处理器硬件自动读取向量表第 0 项（首地址 +0x00）的 32 位值并装入主栈指针 MSP，建立有效堆栈顶。',
  },
  {
    short: '2. 跳转 Reset',
    actor: '复位硬件逻辑',
    msp: '0x20020000',
    pc: 'Reset_Handler',
    data: '未初始化',
    dataOk: false,
    bss: '未初始化',
    bssOk: false,
    desc: '硬件读取向量表第 1 项（+0x04）的 Reset_Handler 入口地址装入 PC（最低位 bit0 = 1 标识 Thumb 状态），开始执行启动汇编代码。',
  },
  {
    short: '3. SystemInit',
    actor: '启动汇编调 C',
    msp: '0x20020000',
    pc: 'SystemInit()',
    data: '未初始化',
    dataOk: false,
    bss: '未初始化',
    bssOk: false,
    desc: '执行基础系统初始化：使能硬件 FPU、将时钟配置恢复默认复位状态，并设置 SCB->VTOR 指向正确的向量表基址。',
  },
  {
    short: '4. 拷贝 .data',
    actor: '启动汇编循环',
    msp: '0x20020000',
    pc: 'CopyDataInit',
    data: '已就绪 (非零初值)',
    dataOk: true,
    bss: '未清零',
    bssOk: false,
    desc: '依据链接脚本导出的 _sidata、_sdata 与 _edata 符号，将已初始化且非零的全局/静态变量初值从 Flash 复制到 RAM。',
  },
  {
    short: '5. 清零 .bss',
    actor: '启动汇编循环',
    msp: '0x20020000',
    pc: 'FillZerobss',
    data: '已就绪',
    dataOk: true,
    bss: '已清零 (全 0)',
    bssOk: true,
    desc: '依据链接脚本导出的 _sbss 与 _ebss 符号，将未初始化或初值为 0 的全局/静态变量区间整段写 0。',
  },
  {
    short: '6. 进入 main()',
    actor: 'C 运行环境就绪',
    msp: '0x20020000',
    pc: 'main()',
    data: '已就绪',
    dataOk: true,
    bss: '已清零',
    bssOk: true,
    desc: '调用静态构造入口（如 __libc_init_array）后跳转至 main()，正式进入 C 语言应用程序逻辑。',
  },
];

export default function BootSequenceLab() {
  const [idx, setIdx] = useState(0);
  const s = STEPS[idx];

  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h4 className="text-sm font-bold text-[var(--text-90)]">
            互动步进图：Cortex-M 上电复位到 <code className="font-mono">main()</code> 的启动链路
          </h4>
          <p className="text-xs text-[var(--text-50)] mt-0.5">
            逐步观察复位硬件逻辑与启动汇编如何依次建立堆栈与 C 运行环境。
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={idx === 0}
            onClick={() => setIdx((v) => Math.max(0, v - 1))}
            className="px-2.5 py-1 rounded-lg border border-[var(--line-divider)] bg-[var(--card-bg)] text-[var(--text-90)] disabled:opacity-40 cursor-pointer"
          >
            ◀ 上一步
          </button>
          <button
            type="button"
            disabled={idx === STEPS.length - 1}
            onClick={() => setIdx((v) => Math.min(STEPS.length - 1, v + 1))}
            className="px-2.5 py-1 rounded-lg bg-[var(--primary)] text-white disabled:opacity-40 cursor-pointer font-medium"
          >
            ▶ 下一步
          </button>
          <button
            type="button"
            onClick={() => setIdx(0)}
            className="px-2 py-1 rounded-lg border border-[var(--line-divider)] text-[var(--text-50)] hover:text-[var(--text-90)] cursor-pointer"
          >
            重置
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-6 gap-1.5 font-mono mb-3">
        {STEPS.map((st, i) => (
          <button
            key={st.short}
            type="button"
            onClick={() => setIdx(i)}
            className={`px-2 py-1.5 rounded-lg border text-center font-semibold cursor-pointer transition-colors ${
              i === idx
                ? 'border-[var(--primary)] bg-[var(--primary)] text-white'
                : i < idx
                  ? 'border-emerald-500/45 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                  : 'border-[var(--line-divider)] bg-[var(--card-bg)] text-[var(--text-50)]'
            }`}
          >
            {st.short}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono mb-3">
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3 space-y-1">
          <div className="font-sans text-[var(--text-50)] font-semibold">CPU 状态</div>
          <div>
            MSP: <strong className="text-[var(--text-90)]">{s.msp}</strong>
          </div>
          <div>
            PC : <strong className="text-[var(--primary)]">{s.pc}</strong>
          </div>
          <div className="font-sans text-[var(--text-75)]">执行主体：{s.actor}</div>
        </div>

        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3 flex flex-col justify-between">
          <div className="font-sans text-[var(--text-50)] font-semibold">RAM .data 段</div>
          <div
            className={`font-sans text-sm font-bold my-1 ${
              s.dataOk ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'
            }`}
          >
            {s.data}
          </div>
          <div className="font-sans text-[var(--text-50)]">非零初值全局/静态变量</div>
        </div>

        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3 flex flex-col justify-between">
          <div className="font-sans text-[var(--text-50)] font-semibold">RAM .bss 段</div>
          <div
            className={`font-sans text-sm font-bold my-1 ${
              s.bssOk ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'
            }`}
          >
            {s.bss}
          </div>
          <div className="font-sans text-[var(--text-50)]">未初始化或零初值全局/静态变量</div>
        </div>
      </div>

      <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] px-3 py-2 text-[var(--text-75)] leading-relaxed">
        {s.desc}
      </div>
    </div>
  );
}
