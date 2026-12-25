export default function TaskStateDiagram() {
  const states = [
    {
      name: '运行态（Running）',
      badge: '独占 CPU',
      color: 'border-[var(--primary)] bg-[var(--primary)]/10 text-[var(--primary)]',
      desc: '单核 MCU 任意时刻仅有 1 个最高优先级就绪任务处于运行态。',
    },
    {
      name: '就绪态（Ready）',
      badge: '排队待命',
      color: 'border-emerald-500/45 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
      desc: '具备运行条件，因同级或更高优先级任务正在占用 CPU 而暂候调度。',
    },
    {
      name: '阻塞态（Blocked）',
      badge: '主动让出 CPU',
      color: 'border-amber-500/45 bg-amber-500/10 text-amber-600 dark:text-amber-400',
      desc: '等待延时到期（vTaskDelay）或等待队列/信号量/通知等事件，几乎不耗 CPU。',
    },
    {
      name: '挂起态（Suspended）',
      badge: '显式暂停',
      color: 'border-[var(--line-divider)] bg-[var(--btn-regular-bg)]/50 text-[var(--text-75)]',
      desc: '被 vTaskSuspend 强制移出调度，仅在调用 vTaskResume 后才重回就绪态。',
    },
  ];

  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5 text-xs">
      <div className="mb-4">
        <h4 className="text-sm font-bold text-[var(--text-90)]">
          状态模型：RTOS 任务四态流转与相对/绝对延时对比
        </h4>
        <p className="text-xs text-[var(--text-50)] mt-0.5">
          高实时性系统的核心原则：所有业务任务在无事可做时必须进入<strong>阻塞态</strong>让出 CPU，禁止空转死等。
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 mb-4">
        {states.map((s) => (
          <div key={s.name} className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3 space-y-1.5">
            <div className={`inline-block px-2 py-0.5 rounded-md border font-semibold ${s.color}`}>{s.badge}</div>
            <div className="font-bold text-[var(--text-90)]">{s.name}</div>
            <p className="text-[var(--text-75)] leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3 space-y-2">
        <div className="font-semibold text-[var(--text-90)]">典型状态迁移路径</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[var(--text-75)]">
          <div className="rounded-lg bg-[var(--btn-regular-bg)]/45 px-3 py-2">
            <strong className="text-[var(--text-90)]">运行 ↔ 就绪：</strong>被更高优先级任务抢占，或同优先级时间片耗尽（Tick 中断触发 PendSV 切换）。
          </div>
          <div className="rounded-lg bg-[var(--btn-regular-bg)]/45 px-3 py-2">
            <strong className="text-[var(--text-90)]">运行 → 阻塞 → 就绪：</strong>调用阻塞 API 等待事件/延时；事件到达或超时后先回到就绪态，按优先级重新竞争 CPU。
          </div>
        </div>
      </div>
    </div>
  );
}
