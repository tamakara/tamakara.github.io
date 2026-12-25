export default function MemoryHierarchyDiagram() {
  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5 text-xs">
      <div className="mb-4">
        <h4 className="text-sm font-bold text-[var(--text-90)]">
          分类全景图：MCU 常用易失性与非易失性存储器体系
        </h4>
        <p className="text-xs text-[var(--text-50)] mt-0.5">
          按“断电后数据是否保留”分为 RAM 与非易失存储两大阵营，不同介质在速度、容量、成本与擦写方式上各有分工。
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
        {/* 易失性 RAM */}
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3.5 space-y-2.5">
          <div className="flex items-center justify-between border-b border-[var(--line-divider)] pb-1.5">
            <span className="font-bold text-[var(--text-90)]">易失性存储器（断电数据丢失）</span>
            <span className="px-2 py-0.5 rounded bg-sky-500/15 text-sky-600 dark:text-sky-400 font-medium">
              高速随机读写
            </span>
          </div>

          <div className="space-y-2">
            <div className="rounded-lg border border-sky-500/35 bg-sky-500/8 p-2.5">
              <div className="font-bold text-[var(--text-90)]">SRAM（静态随机存储器）</div>
              <p className="text-[var(--text-75)] mt-0.5 leading-relaxed">
                靠触发器电路保存数据，无需刷新、速度极快、功耗低但成本高；是 <strong>MCU 片内主内存</strong>（存放变量、堆、栈与缓冲）。
              </p>
            </div>
            <div className="rounded-lg border border-[var(--line-divider)] bg-[var(--btn-regular-bg)]/45 p-2.5">
              <div className="font-bold text-[var(--text-90)]">DRAM / SDRAM / DDR（动态随机存储器）</div>
              <p className="text-[var(--text-75)] mt-0.5 leading-relaxed">
                靠电容电荷保存数据，需定期刷新；容量大、便宜，多用于外挂内存条或跑 Linux 的 MPU/SoC。
              </p>
            </div>
          </div>
        </div>

        {/* 非易失性 NVM */}
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3.5 space-y-2.5">
          <div className="flex items-center justify-between border-b border-[var(--line-divider)] pb-1.5">
            <span className="font-bold text-[var(--text-90)]">非易失性存储器（断电数据保持）</span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-medium">
              固件与持久化
            </span>
          </div>

          <div className="space-y-2">
            <div className="rounded-lg border border-emerald-500/35 bg-emerald-500/8 p-2.5">
              <div className="font-bold text-[var(--text-90)]">EEPROM（电可擦除只读存储器）</div>
              <p className="text-[var(--text-75)] mt-0.5 leading-relaxed">
                <strong>按字节直接覆写</strong>、寿命极高（百万次级），但容量小（常为几百 B ~ 几十 KB）；适合高频修改的小配置。
              </p>
            </div>
            <div className="rounded-lg border border-amber-500/35 bg-amber-500/8 p-2.5">
              <div className="font-bold text-[var(--text-90)]">NOR Flash（代码与参数主力）</div>
              <p className="text-[var(--text-75)] mt-0.5 leading-relaxed">
                支持芯片内直接执行代码（XIP），<strong>写入前必须先按扇区（常为 4 KB）整块擦除</strong>，寿命约 10 万次。
              </p>
            </div>
            <div className="rounded-lg border border-[var(--line-divider)] bg-[var(--btn-regular-bg)]/45 p-2.5">
              <div className="font-bold text-[var(--text-90)]">NAND Flash / eMMC / SD 卡</div>
              <p className="text-[var(--text-75)] mt-0.5 leading-relaxed">
                GB 级大容量、单价最低，但不能直接运行代码且需要坏块管理；用于海量日志、音视频与文件系统。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
