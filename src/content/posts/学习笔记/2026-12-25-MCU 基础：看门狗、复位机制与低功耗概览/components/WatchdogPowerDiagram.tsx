export default function WatchdogPowerDiagram() {
  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5 text-xs">
      <div className="mb-4">
        <h4 className="text-sm font-bold text-[var(--text-90)]">
          对比图：两类看门狗喂狗窗口与 MCU 典型低功耗层级
        </h4>
        <p className="text-xs text-[var(--text-50)] mt-0.5">
          看门狗保障无人值守设备死机后自动自愈，低功耗休眠模式则决定电池供电设备的待机续航。
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
        {/* 看门狗窗口 */}
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3.5 space-y-2.5">
          <div className="font-bold text-[var(--text-90)] border-b border-[var(--line-divider)] pb-1.5">
            1. 独立看门狗（IWDG）vs 窗口看门狗（WWDG）
          </div>

          <div className="space-y-2">
            <div>
              <div className="flex justify-between font-mono text-[11px] mb-1">
                <span className="font-semibold text-[var(--text-90)]">IWDG（独立低速 RC 驱动）</span>
                <span className="text-emerald-600 dark:text-emerald-400">归零前任意时刻可喂狗</span>
              </div>
              <div className="h-5 rounded-md overflow-hidden flex font-mono text-[11px] text-center leading-5">
                <div className="flex-1 bg-emerald-500/20 border border-emerald-500/40 text-emerald-700 dark:text-emerald-300">
                  合法喂狗区间
                </div>
                <div className="w-16 bg-rose-500/20 border border-rose-500/45 text-rose-600 dark:text-rose-400">
                  超时复位
                </div>
              </div>
            </div>

            <div>
              <div className="flex justify-between font-mono text-[11px] mb-1">
                <span className="font-semibold text-[var(--text-90)]">WWDG（系统总线时钟驱动）</span>
                <span className="text-amber-600 dark:text-amber-400">过早或过晚均复位</span>
              </div>
              <div className="h-5 rounded-md overflow-hidden flex font-mono text-[11px] text-center leading-5">
                <div className="w-24 bg-rose-500/20 border border-rose-500/45 text-rose-600 dark:text-rose-400">
                  过早复位
                </div>
                <div className="flex-1 bg-emerald-500/20 border border-emerald-500/40 text-emerald-700 dark:text-emerald-300">
                  合法时间窗口
                </div>
                <div className="w-16 bg-rose-500/20 border border-rose-500/45 text-rose-600 dark:text-rose-400">
                  过晚复位
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 低功耗层级 */}
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3.5 space-y-2">
          <div className="font-bold text-[var(--text-90)] border-b border-[var(--line-divider)] pb-1.5">
            2. 低功耗模式阶梯（越深越省电，唤醒恢复越慢）
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg border border-sky-500/35 bg-sky-500/8 p-2">
              <div className="font-bold text-[var(--text-90)]">Sleep（浅睡）</div>
              <div className="text-[11px] text-[var(--text-75)] mt-1">仅停 CPU，外设照跑；任意中断微秒唤醒</div>
            </div>
            <div className="rounded-lg border border-amber-500/35 bg-amber-500/8 p-2">
              <div className="font-bold text-[var(--text-90)]">Stop（深睡）</div>
              <div className="text-[11px] text-[var(--text-75)] mt-1">停主时钟与 PLL，保留 RAM；外部 IRQ/RTC 唤醒</div>
            </div>
            <div className="rounded-lg border border-emerald-500/35 bg-emerald-500/8 p-2">
              <div className="font-bold text-[var(--text-90)]">Standby（待机）</div>
              <div className="text-[11px] text-[var(--text-75)] mt-1">内核断电级微安电流；特定引脚或 RTC 唤醒</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
