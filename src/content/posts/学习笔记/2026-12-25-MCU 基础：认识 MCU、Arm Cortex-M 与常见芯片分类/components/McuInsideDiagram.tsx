export default function McuInsideDiagram() {
  const blocks = [
    {
      title: '1. CPU 内核（运算与控制中心）',
      tag: '如 Arm Cortex-M',
      tone: 'border-[var(--primary)]/50 bg-[var(--primary)]/8',
      items: ['算术逻辑单元（ALU）与通用寄存器', '程序计数器（PC）与堆栈指针（SP）', '中断控制器（NVIC）与系统控制块（SCB）'],
    },
    {
      title: '2. 片内存储器（程序与数据空间）',
      tag: '单芯片集成',
      tone: 'border-emerald-500/40 bg-emerald-500/8',
      items: ['Flash（非易失）：断电不丢，存放固件代码与常量', 'SRAM（易失）：掉电清空，存放运行变量与栈空间', '部分芯片还带独立 Data Flash / EEPROM'],
    },
    {
      title: '3. 系统时钟与总线矩阵',
      tag: '节拍与道路',
      tone: 'border-amber-500/40 bg-amber-500/8',
      items: ['时钟源与锁相环（PLL）为全芯片提供同步节拍', '高速总线（AHB）连接 CPU、Flash、SRAM 与 DMA', '外设总线（APB）连接低速通信与定时外设'],
    },
    {
      title: '4. 片上外设（与外部交互）',
      tag: '厂商差异化核心',
      tone: 'border-sky-500/40 bg-sky-500/8',
      items: ['数字 IO（GPIO）、定时器（TIM）、PWM、看门狗', '模拟接口（ADC / DAC）、直接内存访问（DMA）', '通信总线：UART / I2C / SPI / CAN / USB / 以太网'],
    },
  ];

  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5 text-xs">
      <div className="mb-4">
        <h4 className="text-sm font-bold text-[var(--text-90)]">
          架构全景：一颗微控制器（MCU）芯片内部的四大组成部分
        </h4>
        <p className="text-xs text-[var(--text-50)] mt-0.5">
          MCU 的核心特征是“单芯片集成”——将处理器内核、存储器、时钟总线与丰富外设封装在同一块硅片上，上电即可独立运行。
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {blocks.map((b) => (
          <div key={b.title} className={`rounded-xl border p-3.5 bg-[var(--card-bg)] ${b.tone}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-bold text-[var(--text-90)]">{b.title}</span>
              <span className="px-2 py-0.5 rounded bg-[var(--btn-regular-bg)] text-[var(--text-75)] font-mono text-[11px]">
                {b.tag}
              </span>
            </div>
            <ul className="space-y-1 text-[var(--text-75)] list-disc pl-4">
              {b.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
