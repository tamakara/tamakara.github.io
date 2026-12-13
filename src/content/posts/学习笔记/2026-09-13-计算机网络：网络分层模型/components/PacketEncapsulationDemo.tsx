import { useState } from 'react';

interface LayerInfo {
  id: number;
  name: string;
  en: string;
  pdu: string;
  header: string;
  color: string;
  role: string;
  example: string;
}

const LAYERS: LayerInfo[] = [
  {
    id: 0,
    name: '应用层',
    en: 'Application',
    pdu: '报文 (Message)',
    header: 'HTTP / MQTT 载荷',
    color: 'bg-sky-500/20 border-sky-500/50 text-sky-600 dark:text-sky-300',
    role: '定义业务数据格式，比如一条传感器上报 JSON 或一个网页请求。',
    example: 'GET /temp HTTP/1.1 或 {"temp": 25.4}',
  },
  {
    id: 1,
    name: '传输层',
    en: 'Transport',
    pdu: '报文段 (Segment)',
    header: 'TCP 头 (源/目的端口, seq/ack)',
    color: 'bg-indigo-500/20 border-indigo-500/50 text-indigo-600 dark:text-indigo-300',
    role: '负责端到端的进程通信（靠端口号区分进程），决定是否需要可靠重传。',
    example: 'SrcPort: 51234 → DstPort: 1883 (MQTT)',
  },
  {
    id: 2,
    name: '网际层',
    en: 'Internet',
    pdu: '数据包 (Packet)',
    header: 'IP 头 (源/目的 IP, TTL)',
    color: 'bg-violet-500/20 border-violet-500/50 text-violet-600 dark:text-violet-300',
    role: '负责跨网络寻址与路由转发，决定数据包下一跳该发往哪个路由器。',
    example: 'SrcIP: 192.168.1.50 → DstIP: 114.114.114.114',
  },
  {
    id: 3,
    name: '网络接口层',
    en: 'Link',
    pdu: '数据帧 (Frame)',
    header: '以太网头 (MAC) + 尾 (FCS)',
    color: 'bg-emerald-500/20 border-emerald-500/50 text-emerald-600 dark:text-emerald-300',
    role: '负责同一局域网内的物理传输、MAC 寻址与 CRC 差错校验，最后变成电/光信号。',
    example: 'DstMAC: AA:BB:CC:11:22:33 | FCS: 0x9F2A',
  },
];

export default function PacketEncapsulationDemo() {
  const [step, setStep] = useState(0);
  const [mode, setMode] = useState<'encap' | 'decap'>('encap');

  const activeDepth = mode === 'encap' ? step : 3 - step;
  const currentLayer = LAYERS[activeDepth];

  const switchMode = (next: 'encap' | 'decap') => {
    setMode(next);
    setStep(0);
  };

  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-sm font-bold text-[var(--text-90)]">
            互动图解：数据包的逐层封装与解封装
          </h4>
          <p className="text-xs text-[var(--text-50)] mt-0.5">
            点击步骤观察数据如何在发送端“套娃加头”，又在接收端“逐层剥壳”。
          </p>
        </div>

        <div className="flex rounded-xl bg-[var(--card-bg)] p-1 border border-[var(--line-divider)] text-xs">
          <button
            type="button"
            onClick={() => switchMode('encap')}
            className={`px-3 py-1 rounded-lg font-medium transition-colors cursor-pointer ${
              mode === 'encap'
                ? 'bg-[var(--primary)] text-white'
                : 'text-[var(--text-75)] hover:text-[var(--primary)]'
            }`}
          >
            发送端 · 封装
          </button>
          <button
            type="button"
            onClick={() => switchMode('decap')}
            className={`px-3 py-1 rounded-lg font-medium transition-colors cursor-pointer ${
              mode === 'decap'
                ? 'bg-[var(--primary)] text-white'
                : 'text-[var(--text-75)] hover:text-[var(--primary)]'
            }`}
          >
            接收端 · 解封装
          </button>
        </div>
      </div>

      {/* 层级选择条 */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
        {[0, 1, 2, 3].map((idx) => {
          const layerIdx = mode === 'encap' ? idx : 3 - idx;
          const l = LAYERS[layerIdx];
          const isCurrent = step === idx;
          return (
            <button
              key={l.id}
              type="button"
              onClick={() => setStep(idx)}
              className={`rounded-xl border px-3 py-2 text-left transition-all cursor-pointer ${
                isCurrent
                  ? 'border-[var(--primary)] bg-[var(--card-bg)] shadow-xs'
                  : 'border-[var(--line-divider)] bg-[var(--card-bg)]/50 opacity-75 hover:opacity-100'
              }`}
            >
              <div className="text-[11px] font-mono text-[var(--text-50)]">Step {idx + 1}</div>
              <div className="text-xs font-bold text-[var(--text-90)] mt-0.5">{l.name}</div>
              <div className="text-[11px] text-[var(--text-50)] truncate">{l.pdu}</div>
            </button>
          );
        })}
      </div>

      {/* 封装嵌套可视化 */}
      <div className="rounded-xl bg-[var(--card-bg)] border border-[var(--line-divider)] p-4">
        <div className="text-[11px] font-mono text-[var(--text-50)] mb-2.5">
          当前形态：{currentLayer.pdu}
        </div>
        <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
          {activeDepth >= 3 && (
            <span className={`rounded-lg border px-2.5 py-1.5 font-semibold ${LAYERS[3].color}`}>
              ETH 头
            </span>
          )}
          {activeDepth >= 2 && (
            <span className={`rounded-lg border px-2.5 py-1.5 font-semibold ${LAYERS[2].color}`}>
              IP 头
            </span>
          )}
          {activeDepth >= 1 && (
            <span className={`rounded-lg border px-2.5 py-1.5 font-semibold ${LAYERS[1].color}`}>
              TCP 头
            </span>
          )}
          <span className={`rounded-lg border px-3 py-1.5 font-semibold ${LAYERS[0].color}`}>
            应用数据 Payload
          </span>
          {activeDepth >= 3 && (
            <span className={`rounded-lg border px-2.5 py-1.5 font-semibold ${LAYERS[3].color}`}>
              FCS 校验尾
            </span>
          )}
        </div>

        <div className="mt-3.5 pt-3 border-t border-[var(--line-divider)] text-xs space-y-1">
          <div className="text-[var(--text-90)]">
            <strong>{currentLayer.name}（{currentLayer.en}）职责：</strong>
            {currentLayer.role}
          </div>
          <div className="font-mono text-[11px] text-[var(--text-50)]">
            典型字段：{currentLayer.example}
          </div>
        </div>
      </div>

      <div className="mt-3 flex justify-end gap-2">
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
          disabled={step === 3}
          onClick={() => setStep((s) => Math.min(3, s + 1))}
          className="rounded-lg bg-[var(--primary)] px-3 py-1 text-xs font-medium text-white disabled:opacity-40 cursor-pointer"
        >
          下一步
        </button>
      </div>
    </div>
  );
}
