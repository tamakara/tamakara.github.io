import { useState } from 'react';

interface HandshakeStep {
  label: string;
  dir: 'c2s' | 's2c' | 'none';
  packet: string;
  clientState: string;
  serverState: string;
  explain: string;
}

const HANDSHAKE_3: HandshakeStep[] = [
  {
    label: '初始状态',
    dir: 'none',
    packet: '等待建立连接',
    clientState: 'CLOSED',
    serverState: 'LISTEN',
    explain: '服务端先调用 listen() 进入 LISTEN 状态，等待客户端连接。',
  },
  {
    label: '第 1 次握手 (SYN)',
    dir: 'c2s',
    packet: 'SYN=1, seq=100',
    clientState: 'SYN_SENT',
    serverState: 'LISTEN',
    explain: '客户端发起连接，带上随机初始序号 seq=100，询问：“你能听到我吗？”',
  },
  {
    label: '第 2 次握手 (SYN+ACK)',
    dir: 's2c',
    packet: 'SYN=1, ACK=1, seq=300, ack=101',
    clientState: 'SYN_SENT',
    serverState: 'SYN_RCVD',
    explain: '服务端确认收到 (ack=100+1)，同时带上自己的初始序号 seq=300：“能听到，你能听到我吗？”',
  },
  {
    label: '第 3 次握手 (ACK)',
    dir: 'c2s',
    packet: 'ACK=1, seq=101, ack=301',
    clientState: 'ESTABLISHED',
    serverState: 'ESTABLISHED',
    explain: '客户端确认收到服务端序号 (ack=300+1)，双方确认收发能力均正常，正式进入 ESTABLISHED！',
  },
];

const WAVE_4: HandshakeStep[] = [
  {
    label: '连接通信中',
    dir: 'none',
    packet: '全双工数据传输中',
    clientState: 'ESTABLISHED',
    serverState: 'ESTABLISHED',
    explain: 'TCP 是全双工的，两个方向的数据流需要分别独立关闭。',
  },
  {
    label: '第 1 次挥手 (FIN)',
    dir: 'c2s',
    packet: 'FIN=1, seq=500',
    clientState: 'FIN_WAIT_1',
    serverState: 'ESTABLISHED',
    explain: '主动关闭方（客户端）发 FIN：“我这边没数据要发了，但还能接收你的数据。”',
  },
  {
    label: '第 2 次挥手 (ACK)',
    dir: 's2c',
    packet: 'ACK=1, ack=501',
    clientState: 'FIN_WAIT_2',
    serverState: 'CLOSE_WAIT',
    explain: '服务端先回复 ACK 确认收到关闭请求，此时服务端可能还有剩余数据没发完（半关闭状态）。',
  },
  {
    label: '第 3 次挥手 (FIN)',
    dir: 's2c',
    packet: 'FIN=1, seq=800, ack=501',
    clientState: 'FIN_WAIT_2',
    serverState: 'LAST_ACK',
    explain: '服务端把剩下的数据发完并调用 close()，发送自己的 FIN：“我也发完了，可以关了。”',
  },
  {
    label: '第 4 次挥手 (ACK)',
    dir: 'c2s',
    packet: 'ACK=1, seq=501, ack=801',
    clientState: 'TIME_WAIT (2MSL) → CLOSED',
    serverState: 'CLOSED',
    explain: '客户端回最后一次 ACK 并等待 2MSL（防最后一个 ACK 丢失重传），随后彻底释放连接。',
  },
];

export default function TcpHandshakeDemo() {
  const [mode, setMode] = useState<'connect' | 'close'>('connect');
  const [step, setStep] = useState(0);

  const list = mode === 'connect' ? HANDSHAKE_3 : WAVE_4;
  const cur = list[step];

  const switchMode = (next: 'connect' | 'close') => {
    setMode(next);
    setStep(0);
  };

  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-sm font-bold text-[var(--text-90)]">
            互动状态机：TCP 三次握手与四次挥手
          </h4>
          <p className="text-xs text-[var(--text-50)] mt-0.5">
            步进播放报文交互，观察 seq/ack 递增与两端状态机迁移。
          </p>
        </div>

        <div className="flex rounded-xl bg-[var(--card-bg)] p-1 border border-[var(--line-divider)] text-xs">
          <button
            type="button"
            onClick={() => switchMode('connect')}
            className={`px-3 py-1 rounded-lg font-medium transition-colors cursor-pointer ${
              mode === 'connect'
                ? 'bg-[var(--primary)] text-white'
                : 'text-[var(--text-75)] hover:text-[var(--primary)]'
            }`}
          >
            三次握手（建连）
          </button>
          <button
            type="button"
            onClick={() => switchMode('close')}
            className={`px-3 py-1 rounded-lg font-medium transition-colors cursor-pointer ${
              mode === 'close'
                ? 'bg-[var(--primary)] text-white'
                : 'text-[var(--text-75)] hover:text-[var(--primary)]'
            }`}
          >
            四次挥手（断连）
          </button>
        </div>
      </div>

      {/* 两端状态卡片 */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center mb-4">
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3.5 text-center">
          <div className="text-xs font-bold text-[var(--text-90)]">客户端 (Client)</div>
          <div className="mt-2 inline-block rounded-lg bg-indigo-500/15 px-2.5 py-1 font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-300">
            {cur.clientState}
          </div>
        </div>

        <div className="rounded-xl border border-[var(--primary)]/40 bg-[var(--card-bg)] p-3 text-center">
          <div className="text-[11px] font-semibold text-[var(--primary)]">{cur.label}</div>
          <div className="mt-1.5 font-mono text-xs text-[var(--text-90)]">
            {cur.dir === 'c2s' && '──▶ '}
            {cur.dir === 's2c' && '◀── '}
            <span>{cur.packet}</span>
          </div>
        </div>

        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3.5 text-center">
          <div className="text-xs font-bold text-[var(--text-90)]">服务端 (Server)</div>
          <div className="mt-2 inline-block rounded-lg bg-emerald-500/15 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-300">
            {cur.serverState}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] px-4 py-3 text-xs text-[var(--text-75)] leading-relaxed">
        {cur.explain}
      </div>

      <div className="mt-3 flex items-center justify-between">
        <div className="flex gap-1">
          {list.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setStep(i)}
              aria-label={`跳到第 ${i + 1} 步`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                i === step ? 'w-6 bg-[var(--primary)]' : 'w-2 bg-[var(--line-divider)]'
              }`}
            />
          ))}
        </div>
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
            disabled={step === list.length - 1}
            onClick={() => setStep((s) => Math.min(list.length - 1, s + 1))}
            className="rounded-lg bg-[var(--primary)] px-3 py-1 text-xs font-medium text-white disabled:opacity-40 cursor-pointer"
          >
            下一步
          </button>
        </div>
      </div>
    </div>
  );
}
