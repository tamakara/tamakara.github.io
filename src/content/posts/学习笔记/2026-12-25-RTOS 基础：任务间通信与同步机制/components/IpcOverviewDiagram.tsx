export default function IpcOverviewDiagram() {
  const items = [
    {
      name: '消息队列（Queue）',
      tag: '传数据 · FIFO',
      desc: '像带缓冲区的传送带，安全地在多个任务或中断之间按先进先出顺序传递结构体或消息，解耦快慢任务。',
      rule: '适合：采集任务 → 通信/处理任务传数据包',
    },
    {
      name: '二值 / 计数信号量',
      tag: '事件同步 / 计数',
      desc: '二值信号量像“发令枪”（0 或 1），常用于中断通知任务事件完成；计数信号量则用于统计可用资源池数量。',
      rule: '适合：外设中断唤醒任务、统计空闲槽位',
    },
    {
      name: '互斥量（Mutex）',
      tag: '独占保护 · 防反转',
      desc: '像“卫生间门锁”：谁拿锁就必须由谁还锁，且自带优先级继承，专门防止多任务同时抢占同一外设或共享表。',
      rule: '注意：严禁在中断服务程序（ISR）中使用',
    },
    {
      name: '事件标志组（EventGroup）',
      tag: '多条件逻辑汇合',
      desc: '由多个独立比特位组成，支持任务等待“全部条件都满足（AND）”或“任意一个满足（OR）”后再唤醒。',
      rule: '适合：多模块就绪汇聚、多任务联合签到',
    },
    {
      name: '任务通知（Notification）',
      tag: '1 对 1 极速轻量',
      desc: '直接复用任务控制块内置字段，零额外内存开销、唤醒最快，但仅支持直接通知指定的单一目标任务。',
      rule: '适合：DMA/外设中断极速唤醒固定处理任务',
    },
  ];

  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5 text-xs">
      <div className="mb-4">
        <h4 className="text-sm font-bold text-[var(--text-90)]">
          全景速查：RTOS 五类常用任务间通信（IPC）与同步机制
        </h4>
        <p className="text-xs text-[var(--text-50)] mt-0.5">
          根据“传数据、发信号、保护共享资源、等组合条件”四种核心需求，快速对应到最合适的内核原语。
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {items.map((it) => (
          <div
            key={it.name}
            className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3.5 flex flex-col justify-between space-y-2"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-[var(--text-90)]">{it.name}</span>
                <span className="px-1.5 py-0.5 rounded bg-[var(--primary)]/12 text-[var(--primary)] font-medium text-[11px] shrink-0">
                  {it.tag}
                </span>
              </div>
              <p className="text-[var(--text-75)] mt-1.5 leading-relaxed">{it.desc}</p>
            </div>
            <div className="pt-2 border-t border-[var(--line-divider)] text-[11px] text-[var(--text-50)] font-medium">
              {it.rule}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
