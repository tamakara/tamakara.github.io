export default function DmaPingPongDiagram() {
  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5 text-xs">
      <div className="mb-4">
        <h4 className="text-sm font-bold text-[var(--text-90)]">
          工作原理图：传统 CPU 搬运 vs DMA 直接搬运与乒乓双缓冲
        </h4>
        <p className="text-xs text-[var(--text-50)] mt-0.5">
          DMA 将重复性的字节搬运交给专用硬件通道，仅在半满或全满时通知 CPU 批量处理，极大解放算力。
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3.5 space-y-2">
          <div className="font-bold text-[var(--text-90)]">方式一：传统逐字节中断搬运</div>
          <div className="flex flex-wrap items-center gap-1.5 font-mono">
            <span className="px-2 py-1 rounded bg-[var(--btn-regular-bg)] text-[var(--text-90)]">外设 DR</span>
            <span className="text-[var(--text-50)]">→ 每字节进中断 →</span>
            <span className="px-2 py-1 rounded border border-rose-500/45 bg-rose-500/10 text-rose-600 dark:text-rose-400 font-bold">
              CPU 暂停业务
            </span>
            <span className="text-[var(--text-50)]">→</span>
            <span className="px-2 py-1 rounded bg-[var(--btn-regular-bg)] text-[var(--text-90)]">SRAM</span>
          </div>
          <p className="text-[var(--text-75)] leading-relaxed">
            每收到 1 个数据就打断 CPU 压栈/出栈一次，在高速串口、ADC 或音频流场景下 CPU 几乎被中断耗尽。
          </p>
        </div>

        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3.5 space-y-2">
          <div className="font-bold text-[var(--text-90)]">方式二：DMA 硬件直接搬运</div>
          <div className="flex flex-wrap items-center gap-1.5 font-mono">
            <span className="px-2 py-1 rounded bg-[var(--btn-regular-bg)] text-[var(--text-90)]">外设 DR</span>
            <span className="text-[var(--primary)] font-bold">→ DMA 硬件通道 →</span>
            <span className="px-2 py-1 rounded border border-emerald-500/45 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold">
              SRAM 缓冲区
            </span>
          </div>
          <p className="text-[var(--text-75)] leading-relaxed">
            数据搬运与地址递增全由 DMA 自动完成；搬完一整块后才发 1 次中断通知 CPU，CPU 全程专注业务计算。
          </p>
        </div>
      </div>

      {/* 乒乓双缓冲 */}
      <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3.5 space-y-2">
        <div className="font-semibold text-[var(--text-90)]">循环模式（Circular）下的乒乓双缓冲机制</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono">
          <div className="rounded-lg border border-[var(--primary)]/50 bg-[var(--primary)]/10 px-3 py-2">
            <div className="font-bold text-[var(--primary)]">前半区 Buffer[0 .. N/2-1]</div>
            <div className="font-sans text-[var(--text-75)] mt-0.5">
              触发 <strong>HT（半满中断）</strong>后，CPU 安全读取并处理前半区数据
            </div>
          </div>
          <div className="rounded-lg border border-emerald-500/45 bg-emerald-500/10 px-3 py-2">
            <div className="font-bold text-emerald-600 dark:text-emerald-400">后半区 Buffer[N/2 .. N-1]</div>
            <div className="font-sans text-[var(--text-75)] mt-0.5">
              同一时间 DMA 正在安全写入后半区，写满触发 <strong>TC（全满中断）</strong>后互换角色
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
