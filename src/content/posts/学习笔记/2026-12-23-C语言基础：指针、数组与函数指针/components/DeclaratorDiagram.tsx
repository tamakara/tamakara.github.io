export default function DeclaratorDiagram() {
  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5 text-xs">
      <div className="mb-4">
        <h4 className="text-sm font-bold text-[var(--text-90)]">
          结构对比：指针数组、数组指针与函数指针的内存形态
        </h4>
        <p className="text-xs text-[var(--text-50)] mt-0.5">
          牢记运算符优先级：<code className="font-mono">[]</code> 与 <code className="font-mono">()</code> 高于 <code className="font-mono">*</code>，括号决定标识符先与谁结合。
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* 指针数组 */}
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3.5 flex flex-col justify-between space-y-2.5">
          <div>
            <div className="font-mono font-bold text-sm text-[var(--text-90)]">int *p[3];</div>
            <div className="inline-block mt-1 px-2 py-0.5 rounded bg-sky-500/15 text-sky-600 dark:text-sky-400 font-medium">
              指针数组（本质是数组）
            </div>
            <p className="text-[var(--text-75)] mt-2 leading-relaxed">
              <code className="font-mono">p</code> 先与 <code className="font-mono">[3]</code> 结合，说明它是一个含 3 个元素的数组，每个元素都是 <code className="font-mono">int *</code>。
            </p>
          </div>
          <div className="grid grid-cols-3 gap-1.5 font-mono text-center pt-2 border-t border-[var(--line-divider)]">
            <div className="rounded border border-sky-500/40 bg-sky-500/8 py-1 text-[var(--text-90)]">p[0]*</div>
            <div className="rounded border border-sky-500/40 bg-sky-500/8 py-1 text-[var(--text-90)]">p[1]*</div>
            <div className="rounded border border-sky-500/40 bg-sky-500/8 py-1 text-[var(--text-90)]">p[2]*</div>
          </div>
        </div>

        {/* 数组指针 */}
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3.5 flex flex-col justify-between space-y-2.5">
          <div>
            <div className="font-mono font-bold text-sm text-[var(--text-90)]">int (*p)[3];</div>
            <div className="inline-block mt-1 px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-medium">
              数组指针（本质是单个指针）
            </div>
            <p className="text-[var(--text-75)] mt-2 leading-relaxed">
              括号强制 <code className="font-mono">p</code> 先与 <code className="font-mono">*</code> 结合，它本身只占 1 个指针宽度，指向一整行 <code className="font-mono">int[3]</code>。
            </p>
          </div>
          <div className="flex items-center gap-1.5 font-mono pt-2 border-t border-[var(--line-divider)]">
            <div className="rounded border border-emerald-500/50 bg-emerald-500/12 px-2 py-1 font-bold text-[var(--text-90)]">p</div>
            <span className="text-[var(--text-50)]">→</span>
            <div className="flex-1 rounded border border-[var(--line-divider)] bg-[var(--btn-regular-bg)]/50 px-2 py-1 text-center text-[var(--text-75)]">
              [ int | int | int ]
            </div>
          </div>
        </div>

        {/* 函数指针 */}
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3.5 flex flex-col justify-between space-y-2.5">
          <div>
            <div className="font-mono font-bold text-sm text-[var(--text-90)]">int (*fn)(int, int);</div>
            <div className="inline-block mt-1 px-2 py-0.5 rounded bg-violet-500/15 text-violet-600 dark:text-violet-400 font-medium">
              函数指针（指向代码入口）
            </div>
            <p className="text-[var(--text-75)] mt-2 leading-relaxed">
              <code className="font-mono">fn</code> 是指向函数的指针，接收两个 <code className="font-mono">int</code> 并返回 <code className="font-mono">int</code>，用于回调与表驱动分发。
            </p>
          </div>
          <div className="flex items-center gap-1.5 font-mono pt-2 border-t border-[var(--line-divider)]">
            <div className="rounded border border-violet-500/50 bg-violet-500/12 px-2 py-1 font-bold text-[var(--text-90)]">fn</div>
            <span className="text-[var(--text-50)]">→</span>
            <div className="flex-1 rounded border border-[var(--line-divider)] bg-[var(--btn-regular-bg)]/50 px-2 py-1 text-center text-[var(--text-75)]">
              .text 函数入口
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
