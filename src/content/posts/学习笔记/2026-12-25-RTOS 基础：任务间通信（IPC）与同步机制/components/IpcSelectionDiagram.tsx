export default function IpcSelectionDiagram() {
  const items = [
    {
      name: 'Task Notification',
      cn: '轻量任务通知',
      mode: '1 对 1 唤醒 / 传 32 位值',
      cost: '0 额外 RAM（内嵌 TCB）',
      isr: '✅ 支持 FromISR',
      use: 'DMA/外设中断极速唤醒单一处理任务，性能最高。',
    },
    {
      name: 'Queue',
      cn: '消息队列',
      mode: '多对多 FIFO 数据传输',
      cost: '需分配队列存储区（值拷贝）',
      isr: '✅ 支持 FromISR',
      use: '跨任务传递结构体快照或报文，解耦快慢任务速度差。',
    },
    {
      name: 'Binary / Counting Sem',
      cn: '二值 / 计数信号量',
      mode: '事件同步 / 资源计数',
      cost: '轻量内核对象',
      isr: '✅ 支持 GiveFromISR',
      use: 'ISR 通知任务完成（如串口发送完成），或统计空闲缓冲槽数。',
    },
    {
      name: 'Mutex',
      cn: '互斥量',
      mode: '共享资源独占访问',
      cost: '含所有权 + 优先级继承',
      isr: '❌ 严禁在 ISR 中使用',
      use: '保护共享外设（串口/总线）或全局数据表，防并发冲突与优先级反转。',
    },
    {
      name: 'EventGroup',
      cn: '事件标志组',
      mode: '多对多按位逻辑汇合',
      cost: '24 位/16 位位图',
      isr: '✅ 支持 FromISR',
      use: '等待多个条件全部达成（AND）或任一达成（OR），如多任务联合考勤喂狗。',
    },
  ];

  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5 text-xs">
      <div className="mb-4">
        <h4 className="text-sm font-bold text-[var(--text-90)]">
          选型速览：RTOS 五大任务间通信（IPC）与同步原语对照
        </h4>
        <p className="text-xs text-[var(--text-50)] mt-0.5">
          不同原语解决的并发问题各不相同，工程选型的首要原则是按“同步通知 / 传数据 / 互斥保护 / 多条件汇合”四类场景精准匹配。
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
                <span className="font-mono font-bold text-[var(--primary)]">{it.name}</span>
                <span className="text-[11px] px-1.5 py-0.5 rounded bg-[var(--btn-regular-bg)] text-[var(--text-75)]">
                  {it.cn}
                </span>
              </div>
              <p className="text-[var(--text-75)] mt-1.5 leading-relaxed">{it.use}</p>
            </div>

            <div className="space-y-1 pt-2 border-t border-[var(--line-divider)] text-[11px]">
              <div className="text-[var(--text-50)]">
                形态：<strong className="text-[var(--text-90)]">{it.mode}</strong>
              </div>
              <div className="text-[var(--text-50)]">
                开销：<strong className="text-[var(--text-90)]">{it.cost}</strong>
              </div>
              <div
                className={`font-medium ${
                  it.isr.startsWith('❌')
                    ? 'text-rose-600 dark:text-rose-400'
                    : 'text-emerald-600 dark:text-emerald-400'
                }`}
              >
                中断调用：{it.isr}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
