export default function StorageScopeDiagram() {
  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5">
      <div className="mb-4">
        <h4 className="text-sm font-bold text-[var(--text-90)]">
          概念图：作用域（Scope）、链接属性（Linkage）与存储期（Storage Duration）
        </h4>
        <p className="text-xs text-[var(--text-50)] mt-0.5">
          理解 <code className="font-mono">static</code> 与 <code className="font-mono">extern</code> 的关键，是分清“谁能看见它”与“它能活多久”这两个正交维度。
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        {/* Translation Unit A */}
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3.5 space-y-2.5">
          <div className="flex items-center justify-between border-b border-[var(--line-divider)] pb-2">
            <span className="font-mono font-bold text-[var(--text-90)]">file_a.c（翻译单元 A）</span>
            <span className="px-2 py-0.5 rounded-md bg-[var(--btn-regular-bg)] text-[var(--text-75)] font-mono">定义方</span>
          </div>

          <div className="space-y-2">
            <div className="rounded-lg border border-emerald-500/35 bg-emerald-500/8 p-2.5">
              <div className="font-mono font-semibold text-[var(--text-90)]">int g_shared = 10;</div>
              <div className="text-[var(--text-75)] mt-1 flex flex-wrap gap-1.5">
                <span className="px-1.5 py-0.5 rounded bg-[var(--card-bg)] border border-[var(--line-divider)]">外部链接</span>
                <span className="px-1.5 py-0.5 rounded bg-[var(--card-bg)] border border-[var(--line-divider)]">静态存储期 (.data)</span>
                <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">跨文件可见 →</span>
              </div>
            </div>

            <div className="rounded-lg border border-amber-500/35 bg-amber-500/8 p-2.5">
              <div className="font-mono font-semibold text-[var(--text-90)]">static int s_private = 20;</div>
              <div className="text-[var(--text-75)] mt-1 flex flex-wrap gap-1.5">
                <span className="px-1.5 py-0.5 rounded bg-[var(--card-bg)] border border-[var(--line-divider)]">内部链接</span>
                <span className="px-1.5 py-0.5 rounded bg-[var(--card-bg)] border border-[var(--line-divider)]">静态存储期 (.data)</span>
                <span className="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-600 dark:text-amber-400">仅 file_a.c 可见</span>
              </div>
            </div>

            <div className="rounded-lg border border-[var(--line-divider)] bg-[var(--btn-regular-bg)]/45 p-2.5 space-y-1.5">
              <div className="font-mono text-[var(--text-50)]">void func(void) {'{'}</div>
              <div className="pl-3 flex flex-wrap items-center justify-between gap-1">
                <span className="font-mono text-[var(--text-90)]">int local_a = 1;</span>
                <span className="text-[var(--text-50)]">自动存储期（栈，出函数销毁）</span>
              </div>
              <div className="pl-3 flex flex-wrap items-center justify-between gap-1">
                <span className="font-mono text-[var(--primary)] font-semibold">static int local_s = 1;</span>
                <span className="text-[var(--primary)]">静态存储期（.data，只初始化1次）</span>
              </div>
              <div className="font-mono text-[var(--text-50)]">{'}'}</div>
            </div>
          </div>
        </div>

        {/* Translation Unit B */}
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3.5 flex flex-col justify-between space-y-2.5">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between border-b border-[var(--line-divider)] pb-2">
              <span className="font-mono font-bold text-[var(--text-90)]">file_b.c（翻译单元 B）</span>
              <span className="px-2 py-0.5 rounded-md bg-[var(--btn-regular-bg)] text-[var(--text-75)] font-mono">引用方</span>
            </div>

            <div className="rounded-lg border border-emerald-500/35 bg-emerald-500/8 p-2.5">
              <div className="font-mono font-semibold text-[var(--text-90)]">extern int g_shared;</div>
              <p className="text-[var(--text-75)] mt-1 leading-relaxed">
                仅做<strong className="text-[var(--text-90)]">声明（不分配内存）</strong>，链接器在链接阶段将其解析到 <code className="font-mono">file_a.c</code> 的 <code className="font-mono">g_shared</code>。
              </p>
            </div>

            <div className="rounded-lg border border-rose-500/35 bg-rose-500/8 p-2.5">
              <div className="font-mono font-semibold text-[var(--text-90)]">extern int s_private; // ❌ 链接失败</div>
              <p className="text-[var(--text-75)] mt-1 leading-relaxed">
                <code className="font-mono">s_private</code> 被 <code className="font-mono">static</code> 锁在 <code className="font-mono">file_a.c</code> 内部，不对外导出符号，跨文件访问将报 <code className="font-mono">undefined reference</code>。
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-[var(--line-divider)] bg-[var(--btn-regular-bg)]/50 p-2.5 text-[var(--text-75)] leading-relaxed">
            <strong className="text-[var(--text-90)]">一句话记忆：</strong>
            <code className="font-mono">static</code> 写在函数里，改变的是<strong>存储期（寿命）</strong>；写在函数外，改变的是<strong>链接属性（可见范围）</strong>。
          </div>
        </div>
      </div>
    </div>
  );
}
