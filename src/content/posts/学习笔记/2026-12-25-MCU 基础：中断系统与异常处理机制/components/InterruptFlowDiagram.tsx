export default function InterruptFlowDiagram() {
  const steps = [
    {
      num: '1',
      title: '外设事件触发',
      desc: '按键按下、串口收到字节或定时器溢出，外设向中断控制器发出请求信号。',
    },
    {
      num: '2',
      title: 'NVIC 优先级仲裁',
      desc: '判断该中断是否使能、是否高于当前运行优先级；若暂不能响应则置位 Pending 排队。',
    },
    {
      num: '3',
      title: '硬件自动保存现场',
      desc: 'CPU 暂停主程序，自动将 PC、LR、xPSR 及 R0~R3、R12 共 8 个寄存器压栈。',
    },
    {
      num: '4',
      title: '查向量表跳转 ISR',
      desc: '根据 SCB->VTOR 找到中断向量表，按中断号查出 ISR 入口地址装入 PC 开始执行。',
    },
    {
      num: '5',
      title: '出栈恢复原断点',
      desc: 'ISR 执行完毕返回，硬件自动弹出先前压栈的 8 个寄存器，主程序从被打断处无缝继续。',
    },
  ];

  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5 text-xs">
      <div className="mb-4">
        <h4 className="text-sm font-bold text-[var(--text-90)]">
          流程图：Cortex-M 硬件中断从触发到返回的 5 步完整生命周期
        </h4>
        <p className="text-xs text-[var(--text-50)] mt-0.5">
          中断现场保存与向量查表完全由硬件电路自动完成，这使得微控制器能够以极低延迟响应外部紧急事件。
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
        {steps.map((s) => (
          <div
            key={s.num}
            className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3 flex flex-col justify-between space-y-1.5"
          >
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-[var(--primary)] text-white font-mono font-bold flex items-center justify-center shrink-0">
                {s.num}
              </span>
              <span className="font-bold text-[var(--text-90)]">{s.title}</span>
            </div>
            <p className="text-[var(--text-75)] leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
