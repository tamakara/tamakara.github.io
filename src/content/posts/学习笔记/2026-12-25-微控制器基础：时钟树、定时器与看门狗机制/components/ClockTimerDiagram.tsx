export default function ClockTimerDiagram() {
  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5 text-xs">
      <div className="mb-4">
        <h4 className="text-sm font-bold text-[var(--text-90)]">
          架构图：微控制器时钟树分频链路与定时器计数模型
        </h4>
        <p className="text-xs text-[var(--text-50)] mt-0.5">
          外部晶振经锁相环（PLL）倍频为主时钟，再经总线分频驱动外设与定时器；独立看门狗使用片内独立低速时钟以防主时钟失效。
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
        {/* 时钟树链路 */}
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3.5 space-y-2.5">
          <div className="font-semibold text-[var(--text-90)] border-b border-[var(--line-divider)] pb-1.5">
            1. 典型时钟树分配链路
          </div>

          <div className="space-y-2 font-mono">
            <div className="flex items-center gap-2">
              <div className="rounded-lg border border-sky-500/40 bg-sky-500/10 px-2.5 py-1.5 text-[var(--text-90)]">
                外部晶振 HSE / 内部 RC
              </div>
              <span className="text-[var(--text-50)]">→</span>
              <div className="rounded-lg border border-[var(--primary)]/50 bg-[var(--primary)]/10 px-2.5 py-1.5 font-bold text-[var(--primary)]">
                PLL 倍频 → SYSCLK
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="rounded-lg border border-[var(--line-divider)] bg-[var(--btn-regular-bg)]/45 p-2">
                <div className="font-bold text-[var(--text-90)]">AHB / APB 总线分频</div>
                <div className="font-sans text-[var(--text-75)] mt-0.5">
                  供给 CPU、DMA 与外设寄存器；部分 MCU 在 APB 分频 ≠ 1 时硬件自动对定时器时钟 ×2。
                </div>
              </div>
              <div className="rounded-lg border border-amber-500/40 bg-amber-500/8 p-2">
                <div className="font-bold text-amber-600 dark:text-amber-400">独立低速 RC (LSI)</div>
                <div className="font-sans text-[var(--text-75)] mt-0.5">
                  约 32 kHz，独立于主时钟运行，专供独立看门狗（IWDG）确保主晶振停振仍可复位。
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 定时器公式 */}
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3.5 flex flex-col justify-between space-y-2.5">
          <div className="font-semibold text-[var(--text-90)] border-b border-[var(--line-divider)] pb-1.5">
            2. 硬件定时器（TIM）核心计数器链路
          </div>

          <div className="flex flex-wrap items-center gap-1.5 font-mono">
            <div className="rounded-lg border border-[var(--line-divider)] bg-[var(--btn-regular-bg)]/45 px-2 py-1.5">
              f_TIM
            </div>
            <span className="text-[var(--text-50)]">→</span>
            <div className="rounded-lg border border-sky-500/40 bg-sky-500/10 px-2 py-1.5 font-semibold text-[var(--text-90)]">
              预分频 ÷(PSC + 1)
            </div>
            <span className="text-[var(--text-50)]">→</span>
            <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-2 py-1.5 font-semibold text-[var(--text-90)]">
              CNT 计数 0..ARR
            </div>
            <span className="text-[var(--text-50)]">→</span>
            <div className="rounded-lg border border-[var(--primary)]/50 bg-[var(--primary)]/10 px-2 py-1.5 font-bold text-[var(--primary)]">
              溢出中断 / TRGO / PWM
            </div>
          </div>

          <div className="rounded-lg border border-[var(--line-divider)] bg-[var(--btn-regular-bg)]/45 px-2.5 py-2 text-[var(--text-75)] leading-relaxed">
            <strong className="text-[var(--text-90)]">核心设计要点：</strong>
            利用 <code className="font-mono">TRGO</code>（触发输出）可直接硬件驱动 ADC 采样而无需 CPU 进入定时器中断，实现零软件抖动的精确等间隔采样。
          </div>
        </div>
      </div>
    </div>
  );
}
