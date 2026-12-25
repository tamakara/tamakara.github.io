export default function CortexMCoreDiagram() {
  const blocks = [
    {
      name: 'PC (R15)',
      role: '程序计数器',
      desc: '指向下一条待取指执行的指令地址；分支、函数调用与异常入口均通过改写 PC 实现跳转。',
    },
    {
      name: 'LR (R14)',
      role: '链接寄存器',
      desc: '执行子函数调用指令（BL）时保存返回地址；进入异常时由硬件写入特殊标记 EXC_RETURN。',
    },
    {
      name: 'SP (MSP / PSP)',
      role: '双栈指针 (R13)',
      desc: 'MSP 为主栈指针（启动、内核与中断使用）；PSP 为进程栈指针（RTOS 各任务独立使用），实现栈隔离。',
    },
    {
      name: 'FPU',
      role: '硬件浮点单元',
      desc: '单精度/双精度浮点协处理器，复位默认关闭以降低功耗，需在系统初始化阶段通过 CPACR 使能。',
    },
    {
      name: 'NVIC',
      role: '嵌套向量中断控制器',
      desc: '统一仲裁所有外部中断的抢占优先级、子优先级与挂起队列，支持中断嵌套与尾链（Tail-Chaining）。',
    },
    {
      name: 'SCB->VTOR',
      role: '向量表偏移寄存器',
      desc: '指定中断向量表在存储空间中的起始基址；程序不在默认首地址启动时必须重定位该寄存器。',
    },
  ];

  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5 text-xs">
      <div className="mb-4">
        <h4 className="text-sm font-bold text-[var(--text-90)]">
          结构图：Arm Cortex-M 处理器内核关键寄存器与系统控制单元
        </h4>
        <p className="text-xs text-[var(--text-50)] mt-0.5">
          除通用寄存器 <code className="font-mono">R0~R12</code> 外，理解以下 6 个核心单元即可打通启动、异常压栈与 RTOS 调度机制。
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {blocks.map((b) => (
          <div
            key={b.name}
            className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3.5 space-y-1.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono font-bold text-sm text-[var(--primary)]">{b.name}</span>
              <span className="px-2 py-0.5 rounded-md bg-[var(--btn-regular-bg)] text-[var(--text-75)] font-medium">
                {b.role}
              </span>
            </div>
            <p className="text-[var(--text-75)] leading-relaxed">{b.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
