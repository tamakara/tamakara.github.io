export default function TaskLifecycleDiagram() {
  const states = [
    {
      name: '运行态（Running）',
      badge: '正在使用 CPU',
      tone: 'border-[var(--primary)] bg-[var(--primary)]/10 text-[var(--primary)]',
      desc: '单核芯片同一时刻只有 1 个最高优先级就绪任务在执行代码。',
    },
    {
      name: '就绪态（Ready）',
      badge: '随时可跑',
      tone: 'border-emerald-500/45 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
      desc: '万事俱备，仅因 CPU 正被更高或同等优先级的任务占用而排队等待。',
    },
    {
      name: '阻塞态（Blocked）',
      badge: '主动休眠等事件',
      tone: 'border-amber-500/45 bg-amber-500/10 text-amber-600 dark:text-amber-400',
      desc: '调用延时或等待队列、信号量时进入此态，不消耗 CPU 算力。',
    },
    {
      name: '挂起态（Suspended）',
      badge: '手动暂停',
      tone: 'border-[var(--line-divider)] bg-[var(--btn-regular-bg)]/50 text-[var(--text-75)]',
      desc: '被显式暂停移出调度，只有再次调用恢复函数后才能重新回到就绪态。',
    },
  ];

  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5 text-xs">
      <div className="mb-4">
        <h4 className="text-sm font-bold text-[var(--text-90)]">
          状态图：RTOS 任务的四种基本状态与调度切换规则
        </h4>
        <p className="text-xs text-[var(--text-50)] mt-0.5">
          任务在无事件处理时主动进入<strong>阻塞态</strong>让出 CPU，是实现多任务并发流畅运行的关键。
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 mb-3">
        {states.map((s) => (
          <div key={s.name} className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3 space-y-1.5">
            <div className={`inline-block px-2 py-0.5 rounded-md border font-semibold ${s.tone}`}>{s.badge}</div>
            <div className="font-bold text-[var(--text-90)]">{s.name}</div>
            <p className="text-[var(--text-75)] leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[var(--text-75)]">
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] px-3 py-2">
          <strong className="text-[var(--text-90)]">抢占式调度：</strong>高优先级任务一旦从阻塞态进入就绪态，立即打断正在运行的低优先级任务接管 CPU。
        </div>
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] px-3 py-2">
          <strong className="text-[var(--text-90)]">时间片轮转：</strong>多个相同优先级的就绪任务按固定系统节拍（Tick，常为 1 ms）轮流分时执行，避免互相饿死。
        </div>
      </div>
    </div>
  );
}
