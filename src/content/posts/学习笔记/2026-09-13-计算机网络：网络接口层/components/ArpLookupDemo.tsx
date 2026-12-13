import { useState } from 'react';

const STEPS = [
  {
    title: '1. 查询本地 ARP 缓存',
    desc: '主机 A (192.168.1.10) 想给主机 B (192.168.1.20) 发数据，先查本地 ARP 表——没找到对应 MAC 地址。',
    packet: null,
    cacheA: '（空）',
    cacheB: '（空）',
  },
  {
    title: '2. 局域网广播 ARP Request',
    desc: '主机 A 构造广播帧（目的 MAC = FF:FF:FF:FF:FF:FF），向整个局域网大喊：“谁是 192.168.1.20？请告诉我你的 MAC！”',
    packet: { dir: 'broadcast', label: 'ARP Request: Who has 192.168.1.20?' },
    cacheA: '等待回复...',
    cacheB: '收到广播，顺手记录 A 的 MAC',
  },
  {
    title: '3. 主机 B 单播回复 ARP Reply',
    desc: '主机 C 发现不是找自己，直接丢弃；主机 B 认出自己的 IP，向主机 A 单播回复：“我就是，我的 MAC 是 BB:BB:BB:22:22:22”。',
    packet: { dir: 'reply', label: 'ARP Reply: 192.168.1.20 is at BB:BB:BB:22:22:22' },
    cacheA: '等待写入...',
    cacheB: '192.168.1.10 → AA:AA:AA:11:11:11',
  },
  {
    title: '4. 写入缓存，正式发送数据帧',
    desc: '主机 A 把映射写入 ARP 缓存（通常保留几分钟），之后封装以太网帧（DstMAC = BB:BB...）直接单播发送业务数据。',
    packet: { dir: 'data', label: 'Ethernet Frame → DstMAC: BB:BB:BB:22:22:22' },
    cacheA: '192.168.1.20 → BB:BB:BB:22:22:22',
    cacheB: '192.168.1.10 → AA:AA:AA:11:11:11',
  },
];

export default function ArpLookupDemo() {
  const [step, setStep] = useState(0);
  const current = STEPS[step];

  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h4 className="text-sm font-bold text-[var(--text-90)]">
            互动图解：ARP 如何把 IP 解析成 MAC
          </h4>
          <p className="text-xs text-[var(--text-50)] mt-0.5">
            点击下一步，观察局域网内的“广播问询 → 单播回复 → 缓存生效”全过程。
          </p>
        </div>
        <span className="rounded-lg bg-[var(--card-bg)] border border-[var(--line-divider)] px-2.5 py-1 font-mono text-xs text-[var(--primary)]">
          {step + 1} / {STEPS.length}
        </span>
      </div>

      {/* 局域网节点示意 */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
        <div className="rounded-xl border border-[var(--primary)]/50 bg-[var(--card-bg)] p-3">
          <div className="text-xs font-bold text-[var(--primary)]">主机 A（发送方）</div>
          <div className="mt-1 font-mono text-[11px] text-[var(--text-75)]">IP: 192.168.1.10</div>
          <div className="font-mono text-[11px] text-[var(--text-50)]">MAC: AA:AA:AA:11:11:11</div>
          <div className="mt-2 rounded-lg bg-[var(--btn-regular-bg)]/60 px-2 py-1 font-mono text-[10px] text-[var(--text-75)]">
            ARP表: {current.cacheA}
          </div>
        </div>

        <div
          className={`rounded-xl border p-3 transition-all ${
            step >= 1
              ? 'border-emerald-500/50 bg-[var(--card-bg)]'
              : 'border-[var(--line-divider)] bg-[var(--card-bg)]/70'
          }`}
        >
          <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400">主机 B（目标）</div>
          <div className="mt-1 font-mono text-[11px] text-[var(--text-75)]">IP: 192.168.1.20</div>
          <div className="font-mono text-[11px] text-[var(--text-50)]">MAC: BB:BB:BB:22:22:22</div>
          <div className="mt-2 rounded-lg bg-[var(--btn-regular-bg)]/60 px-2 py-1 font-mono text-[10px] text-[var(--text-75)]">
            ARP表: {current.cacheB}
          </div>
        </div>

        <div
          className={`rounded-xl border p-3 transition-all ${
            step === 1
              ? 'border-amber-500/50 bg-[var(--card-bg)]'
              : 'border-[var(--line-divider)] bg-[var(--card-bg)]/60 opacity-75'
          }`}
        >
          <div className="text-xs font-bold text-[var(--text-75)]">主机 C（旁观者）</div>
          <div className="mt-1 font-mono text-[11px] text-[var(--text-75)]">IP: 192.168.1.30</div>
          <div className="font-mono text-[11px] text-[var(--text-50)]">MAC: CC:CC:CC:33:33:33</div>
          <div className="mt-2 rounded-lg bg-[var(--btn-regular-bg)]/60 px-2 py-1 font-mono text-[10px] text-[var(--text-50)]">
            {step === 1 ? '收到广播：非本机 IP，丢弃' : '空闲'}
          </div>
        </div>
      </div>

      {/* 链路报文状态条 */}
      <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3.5 text-xs">
        <div className="font-bold text-[var(--text-90)]">{current.title}</div>
        <p className="mt-1 text-[var(--text-75)] leading-relaxed">{current.desc}</p>
        {current.packet && (
          <div className="mt-2.5 inline-flex items-center gap-2 rounded-lg bg-[var(--btn-regular-bg)] px-3 py-1.5 font-mono text-[11px] text-[var(--primary)]">
            <span>{current.packet.dir === 'reply' ? '←' : '→'}</span>
            <span>{current.packet.label}</span>
          </div>
        )}
      </div>

      <div className="mt-3 flex justify-between items-center">
        <button
          type="button"
          onClick={() => setStep(0)}
          className="text-xs text-[var(--text-50)] hover:text-[var(--primary)] cursor-pointer"
        >
          重置演示
        </button>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className="rounded-lg border border-[var(--line-divider)] bg-[var(--card-bg)] px-3 py-1 text-xs text-[var(--text-75)] disabled:opacity-40 cursor-pointer"
          >
            上一步
          </button>
          <button
            type="button"
            disabled={step === STEPS.length - 1}
            onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
            className="rounded-lg bg-[var(--primary)] px-3 py-1 text-xs font-medium text-white disabled:opacity-40 cursor-pointer"
          >
            下一步
          </button>
        </div>
      </div>
    </div>
  );
}
