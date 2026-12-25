import { useState } from 'react';

const STEPS = [
  {
    short: '1. 读取栈顶',
    actor: '复位硬件电路',
    msp: '0x20020000',
    pc: '0x08000000',
    dataReady: false,
    bssReady: false,
    desc: '通电复位瞬间，CPU 硬件自动读取 Flash 起始地址（+0x00）的 4 字节内容并装入主栈指针 SP(MSP)，先为函数调用建立合法栈空间。',
  },
  {
    short: '2. 跳转复位入口',
    actor: '复位硬件电路',
    msp: '0x20020000',
    pc: 'Reset_Handler',
    dataReady: false,
    bssReady: false,
    desc: '硬件紧接着读取 Flash 偏移 +0x04 处的复位向量地址装入程序计数器 PC，CPU 跳转到启动汇编文件的 Reset_Handler。',
  },
  {
    short: '3. 系统初始化',
    actor: '启动汇编调 C',
    msp: '0x20020000',
    pc: 'SystemInit()',
    dataReady: false,
    bssReady: false,
    desc: '调用厂商提供的 SystemInit() 完成底层硬件复位态配置（如时钟默认状态、硬件浮点单元 FPU 使能及向量表位置初始化）。',
  },
  {
    short: '4. 复制 .data',
    actor: '启动汇编循环',
    msp: '0x20020000',
    pc: 'CopyDataInit',
    dataReady: true,
    bssReady: false,
    desc: '根据链接脚本提供的地址范围，把“已初始化且初值非零”的全局变量初始值从 Flash 逐字拷贝到 RAM 中。',
  },
  {
    short: '5. 清零 .bss',
    actor: '启动汇编循环',
    msp: '0x20020000',
    pc: 'FillZerobss',
    dataReady: true,
    bssReady: true,
    desc: '把 RAM 中“未初始化或初值为 0”的全局/静态变量区域整段写 0——这正是 C 语言全局变量默认初值为 0 的底层原因。',
  },
  {
    short: '6. 进入 main()',
    actor: 'C 运行环境就绪',
    msp: '0x20020000',
    pc: 'main()',
    dataReady: true,
    bssReady: true,
    desc: '栈和全局数据均已就绪，启动代码执行跳转指令进入 main()，用户编写的 C 语言程序正式开始执行。',
  },
];

export default function BootFlowLab() {
  const [step, setStep] = useState(0);
  const cur = STEPS[step];

  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h4 className="text-sm font-bold text-[var(--text-90)]">
            互动步进图：MCU 上电到执行 <code className="font-mono">main()</code> 的 6 个步骤
          </h4>
          <p className="text-xs text-[var(--text-50)] mt-0.5">
            点击“下一步”观察复位硬件与启动文件如何一步步搭建出 C 语言运行环境。
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className="px-2.5 py-1 rounded-lg border border-[var(--line-divider)] bg-[var(--card-bg)] text-[var(--text-90)] disabled:opacity-40 cursor-pointer"
          >
            ◀ 上一步
          </button>
          <button
            type="button"
            disabled={step === STEPS.length - 1}
            onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
            className="px-2.5 py-1 rounded-lg bg-[var(--primary)] text-white disabled:opacity-40 cursor-pointer font-medium"
          >
            ▶ 下一步
          </button>
          <button
            type="button"
            onClick={() => setStep(0)}
            className="px-2 py-1 rounded-lg border border-[var(--line-divider)] text-[var(--text-50)] hover:text-[var(--text-90)] cursor-pointer"
          >
            重置
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-6 gap-1.5 mb-3">
        {STEPS.map((st, i) => (
          <button
            key={st.short}
            type="button"
            onClick={() => setStep(i)}
            className={`px-2 py-1.5 rounded-lg border text-center font-medium cursor-pointer transition-colors ${
              i === step
                ? 'border-[var(--primary)] bg-[var(--primary)] text-white'
                : i < step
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
          <div className="font-sans font-semibold text-[var(--text-50)]">核心寄存器</div>
          <div>
            SP(MSP): <strong className="text-[var(--text-90)]">{cur.msp}</strong>
          </div>
          <div>
            PC&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: <strong className="text-[var(--primary)]">{cur.pc}</strong>
          </div>
          <div className="font-sans text-[var(--text-75)]">阶段主体：{cur.actor}</div>
        </div>
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3 flex flex-col justify-between">
          <div className="font-sans font-semibold text-[var(--text-50)]">RAM .data 段</div>
          <div
            className={`font-sans text-sm font-bold ${
              cur.dataReady ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'
            }`}
          >
            {cur.dataReady ? '已从 Flash 复制完成' : '随机未初始化状态'}
          </div>
          <div className="font-sans text-[var(--text-50)]">非零初值全局变量</div>
        </div>
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3 flex flex-col justify-between">
          <div className="font-sans font-semibold text-[var(--text-50)]">RAM .bss 段</div>
          <div
            className={`font-sans text-sm font-bold ${
              cur.bssReady ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'
            }`}
          >
            {cur.bssReady ? '已整段清零' : '随机未初始化状态'}
          </div>
          <div className="font-sans text-[var(--text-50)]">未初始化或初值为 0 的全局变量</div>
        </div>
      </div>

      <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] px-3 py-2 text-[var(--text-75)] leading-relaxed">
        {cur.desc}
      </div>
    </div>
  );
}
