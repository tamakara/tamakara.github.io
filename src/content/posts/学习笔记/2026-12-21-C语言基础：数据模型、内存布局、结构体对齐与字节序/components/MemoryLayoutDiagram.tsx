export default function MemoryLayoutDiagram() {
  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5 text-xs">
      <div className="mb-4">
        <h4 className="text-sm font-bold text-[var(--text-90)]">
          结构图：非易失存储器（Flash / ROM）与易失存储器（RAM）的程序段映射
        </h4>
        <p className="text-xs text-[var(--text-50)] mt-0.5">
          程序上电或加载后，启动代码将 <code className="font-mono">.data</code> 初始值复制到 RAM，并将 <code className="font-mono">.bss</code> 整段清零。
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
        {/* Flash / ROM */}
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3.5 flex flex-col justify-between space-y-2.5">
          <div>
            <div className="flex items-center justify-between border-b border-[var(--line-divider)] pb-2 mb-2.5">
              <span className="font-bold text-[var(--text-90)]">Flash / ROM（非易失 · 掉电保持）</span>
              <span className="font-mono text-[var(--text-50)]">可执行镜像</span>
            </div>

            <div className="space-y-2">
              <div className="rounded-lg border border-sky-500/35 bg-sky-500/8 p-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-[var(--text-90)]">.text</span>
                  <span className="text-sky-600 dark:text-sky-400 font-medium">只读 · 可执行</span>
                </div>
                <p className="text-[var(--text-75)] mt-1">编译后的机器指令与函数代码。</p>
              </div>

              <div className="rounded-lg border border-indigo-500/35 bg-indigo-500/8 p-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-[var(--text-90)]">.rodata</span>
                  <span className="text-indigo-600 dark:text-indigo-400 font-medium">只读数据</span>
                </div>
                <p className="text-[var(--text-75)] mt-1">
                  字符串字面量（如 <code className="font-mono">"hello"</code>）、全局 <code className="font-mono">const</code> 查找表。
                </p>
              </div>

              <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-[var(--text-90)]">.data 初始值副本（LMA）</span>
                  <span className="text-amber-600 dark:text-amber-400 font-medium">启动时搬运 →</span>
                </div>
                <p className="text-[var(--text-75)] mt-1">
                  保存非零初值（如 <code className="font-mono">int g = 3;</code> 中的 <code className="font-mono">3</code>），避免掉电丢失。
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-dashed border-[var(--line-divider)] px-2.5 py-2 text-[var(--text-50)]">
            注：<code className="font-mono text-[var(--text-75)]">.bss</code> 段全为 0，<strong>不占用</strong> Flash / 可执行镜像体积，仅记录起止地址。
          </div>
        </div>

        {/* RAM */}
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3.5 flex flex-col justify-between space-y-2.5">
          <div>
            <div className="flex items-center justify-between border-b border-[var(--line-divider)] pb-2 mb-2.5">
              <span className="font-bold text-[var(--text-90)]">RAM（易失 · 高速随机读写）</span>
              <span className="font-mono text-[var(--text-50)]">低地址 → 高地址</span>
            </div>

            <div className="space-y-2">
              <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-[var(--text-90)]">.data（运行态 VMA）</span>
                  <span className="text-amber-600 dark:text-amber-400 font-medium">← 从 Flash 复制</span>
                </div>
                <p className="text-[var(--text-75)] mt-1">已初始化且初值非零的全局 / <code className="font-mono">static</code> 变量。</p>
              </div>

              <div className="rounded-lg border border-emerald-500/35 bg-emerald-500/8 p-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-[var(--text-90)]">.bss</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-medium">启动时统一清零</span>
                </div>
                <p className="text-[var(--text-75)] mt-1">未初始化或初值为 <code className="font-mono">0</code> 的全局 / <code className="font-mono">static</code> 变量。</p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg border border-violet-500/35 bg-violet-500/8 p-2.5">
                  <div className="font-mono font-bold text-[var(--text-90)]">Heap（堆）↑</div>
                  <p className="text-[var(--text-75)] mt-1">
                    <code className="font-mono">malloc/free</code> 动态分配，向<strong>高地址</strong>增长。
                  </p>
                </div>
                <div className="rounded-lg border border-rose-500/35 bg-rose-500/8 p-2.5">
                  <div className="font-mono font-bold text-[var(--text-90)]">Stack（栈）↓</div>
                  <p className="text-[var(--text-75)] mt-1">
                    非 <code className="font-mono">static</code> 局部变量、参数与返回地址，向<strong>低地址</strong>增长。
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-[var(--line-divider)] bg-[var(--btn-regular-bg)]/45 px-2.5 py-2 text-[var(--text-75)]">
            堆与栈相向生长；若递归过深或局部数组过大导致栈越界，即发生<strong className="text-[var(--text-90)]">栈溢出</strong>。
          </div>
        </div>
      </div>
    </div>
  );
}
