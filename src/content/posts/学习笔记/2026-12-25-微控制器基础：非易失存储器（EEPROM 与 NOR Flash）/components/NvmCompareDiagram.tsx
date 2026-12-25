export default function NvmCompareDiagram() {
  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5 text-xs">
      <div className="mb-4">
        <h4 className="text-sm font-bold text-[var(--text-90)]">
          结构对比：EEPROM 按字节覆写 vs NOR Flash 扇区擦写与双副本防掉电
        </h4>
        <p className="text-xs text-[var(--text-50)] mt-0.5">
          两种非易失介质的物理写入机制截然不同，直接决定了数据结构设计与掉电安全策略。
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
        {/* EEPROM */}
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3.5 flex flex-col justify-between space-y-2.5">
          <div>
            <div className="flex items-center justify-between border-b border-[var(--line-divider)] pb-1.5 mb-2">
              <span className="font-bold text-[var(--text-90)]">EEPROM（如 24C02）</span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-medium">
                100 万次擦写 · 字节粒度
              </span>
            </div>
            <p className="text-[var(--text-75)] leading-relaxed">
              无需手动先擦整块，可直接覆盖指定地址字节；唯一边界限制是<strong>页写缓存（典型 8 B / 16 B）</strong>，跨页写必须拆分，否则地址低位卷回覆盖本页开头。
            </p>
          </div>
          <div className="grid grid-cols-4 gap-1.5 font-mono text-center pt-1">
            {['Byte 0', 'Byte 1 (改)', 'Byte 2', 'Byte 3'].map((t, i) => (
              <div
                key={t}
                className={`rounded-lg border py-1.5 ${
                  i === 1
                    ? 'border-[var(--primary)] bg-[var(--primary)]/12 text-[var(--primary)] font-bold'
                    : 'border-[var(--line-divider)] bg-[var(--btn-regular-bg)]/35 text-[var(--text-75)]'
                }`}
              >
                {t}
              </div>
            ))}
          </div>
        </div>

        {/* NOR Flash */}
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3.5 flex flex-col justify-between space-y-2.5">
          <div>
            <div className="flex items-center justify-between border-b border-[var(--line-divider)] pb-1.5 mb-2">
              <span className="font-bold text-[var(--text-90)]">SPI NOR Flash（如 W25Q128）</span>
              <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-600 dark:text-amber-400 font-medium">
                10 万次擦写 · 只能 1 → 0
              </span>
            </div>
            <p className="text-[var(--text-75)] leading-relaxed">
              物理浮栅单元写入只能把 <code className="font-mono">1</code> 写为 <code className="font-mono">0</code>；修改旧数据必须先按 <strong>4 KB 扇区</strong>整块擦成 <code className="font-mono">0xFF</code>，再按 <strong>256 B 页</strong>编程。
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 font-mono pt-1">
            <span className="px-2 py-1 rounded border border-[var(--line-divider)] bg-[var(--btn-regular-bg)]/45">
              1. 写使能 0x06
            </span>
            <span className="text-[var(--text-50)]">→</span>
            <span className="px-2 py-1 rounded border border-amber-500/45 bg-amber-500/10 text-amber-600 dark:text-amber-400">
              2. 擦 4KB 成 0xFF
            </span>
            <span className="text-[var(--text-50)]">→</span>
            <span className="px-2 py-1 rounded border border-[var(--primary)]/50 bg-[var(--primary)]/10 text-[var(--primary)] font-bold">
              3. 逐页写 256B + 查 BUSY
            </span>
          </div>
        </div>
      </div>

      {/* 双副本防掉电 */}
      <div className="mt-3 rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3">
        <div className="font-semibold text-[var(--text-90)] mb-1.5">
          掉电安全核心策略：双扇区写时复制（Copy-on-Write）+ 递增序号 + CRC32
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono">
          <div className="rounded-lg border border-emerald-500/45 bg-emerald-500/8 px-3 py-2">
            <div className="text-emerald-600 dark:text-emerald-400 font-bold">Sector A（当前生效 · 永不原地擦除）</div>
            <div className="text-[var(--text-75)] mt-0.5">magic + seq=12 + payload + CRC32 ✅</div>
          </div>
          <div className="rounded-lg border border-dashed border-[var(--primary)]/55 bg-[var(--primary)]/8 px-3 py-2">
            <div className="text-[var(--primary)] font-bold">Sector B（写入新版本目标区）</div>
            <div className="text-[var(--text-75)] mt-0.5">擦除 → 写 seq=13 + CRC32（中途断电自动回退 A）</div>
          </div>
        </div>
      </div>
    </div>
  );
}
