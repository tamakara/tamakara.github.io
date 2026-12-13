import { useState } from 'react';

interface Scenario {
  name: string;
  nodeA: { label: string; id: number };
  nodeB: { label: string; id: number };
}

const SCENARIOS: Scenario[] = [
  {
    name: '刹车指令 (0x120) vs 空调状态 (0x125)',
    nodeA: { label: '节点 A（刹车）', id: 0x120 },
    nodeB: { label: '节点 B（空调）', id: 0x125 },
  },
  {
    name: '电机上报 (0x248) vs 电池告警 (0x0A1)',
    nodeA: { label: '节点 A（电机）', id: 0x248 },
    nodeB: { label: '节点 B（电池告警）', id: 0x0a1 },
  },
];

function to11Bits(num: number): (0 | 1)[] {
  const out: (0 | 1)[] = [];
  for (let i = 10; i >= 0; i--) {
    out.push(((num >> i) & 1) as 0 | 1);
  }
  return out;
}

export default function CanArbitrationDemo() {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [step, setStep] = useState(0); // 0..11 (0 = SOF, 1..11 = ID bits ID10..ID0)

  const sc = SCENARIOS[scenarioIdx];
  const bitsA = to11Bits(sc.nodeA.id);
  const bitsB = to11Bits(sc.nodeB.id);

  // 找到第一个分叉比特索引（0..10）
  const divergeIdx = bitsA.findIndex((b, i) => b !== bitsB[i]);
  const winner: 'A' | 'B' = bitsA[divergeIdx] === 0 ? 'A' : 'B';

  const switchScenario = (idx: number) => {
    setScenarioIdx(idx);
    setStep(0);
  };

  // 当前步对应的 ID 索引（step 1 -> idx 0）
  const curBitIdx = step - 1;
  const hasDiverged = curBitIdx >= divergeIdx && divergeIdx !== -1;

  const getStatusText = () => {
    if (step === 0) {
      return '两个节点在总线空闲时恰好同时发出 SOF（帧起始显性位 0），仲裁场比拼即将从最高位 ID10 开始。';
    }
    if (!hasDiverged) {
      return `第 ${step} 位（ID${10 - curBitIdx}）：两节点发送的电平相同（均为 ${bitsA[curBitIdx]}），总线回读一致，双方继续发送。`;
    }
    if (curBitIdx === divergeIdx) {
      const winNode = winner === 'A' ? sc.nodeA.label : sc.nodeB.label;
      const loseNode = winner === 'A' ? sc.nodeB.label : sc.nodeA.label;
      return `关键分叉点（ID${10 - divergeIdx}）！${winNode} 发送显性 0，${loseNode} 发送隐性 1。因显性覆盖隐性，总线实际为 0；${loseNode} 回读发现不符，立即主动退出发送转为接收监听，${winNode} 毫发无损继续发完！`;
    }
    const winNode = winner === 'A' ? sc.nodeA.label : sc.nodeB.label;
    return `仲裁已分出胜负：${winNode} 独享总线继续发送剩余 ID 位与数据场，全程零冲突重传延迟。`;
  };

  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <h4 className="text-sm font-bold text-[var(--text-90)]">
            互动仲裁演示：CAN 非破坏性逐位仲裁（ID 越小优先级越高）
          </h4>
          <p className="text-xs text-[var(--text-50)] mt-0.5">
            步进播放 11-bit 标准 ID 的逐位比对：显性 0 压倒隐性 1，败方自动静默退让，胜方零损毁通过。
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 text-xs">
          {SCENARIOS.map((item, idx) => (
            <button
              key={item.name}
              type="button"
              onClick={() => switchScenario(idx)}
              className={`px-2.5 py-1 rounded-lg border cursor-pointer transition-colors ${
                scenarioIdx === idx
                  ? 'border-[var(--primary)] bg-[var(--primary)] text-white'
                  : 'border-[var(--line-divider)] bg-[var(--card-bg)] text-[var(--text-75)]'
              }`}
            >
              场景 {idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* 逐位矩阵 */}
      <div className="overflow-x-auto rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3.5 mb-3">
        <div className="min-w-[560px] space-y-2 font-mono text-xs">
          {/* 表头 */}
          <div className="grid grid-cols-[150px_repeat(11,1fr)] gap-1 text-center text-[10px] text-[var(--text-50)]">
            <div className="text-left pl-1 font-sans">11-bit ID 位序</div>
            {bitsA.map((_, i) => (
              <div
                key={i}
                className={`py-0.5 rounded ${
                  i === curBitIdx ? 'bg-[var(--primary)]/15 text-[var(--primary)] font-bold' : ''
                }`}
              >
                {10 - i}
              </div>
            ))}
          </div>

          {/* 节点 A */}
          <div className="grid grid-cols-[150px_repeat(11,1fr)] gap-1 items-center text-center">
            <div className="text-left pl-1 font-sans text-[11px] font-semibold text-[var(--text-90)] truncate">
              {sc.nodeA.label}
              <span className="ml-1 font-mono text-[10px] text-[var(--primary)]">
                0x{sc.nodeA.id.toString(16).toUpperCase().padStart(3, '0')}
              </span>
            </div>
            {bitsA.map((b, i) => {
              const revealed = i <= curBitIdx;
              const lost = winner === 'B' && i > divergeIdx && revealed;
              const isLosePoint = winner === 'B' && i === divergeIdx && revealed;
              const isWinPoint = winner === 'A' && i === divergeIdx && revealed;
              return (
                <div
                  key={i}
                  className={`py-1.5 rounded-md border text-xs font-bold transition-all ${
                    !revealed
                      ? 'border-transparent bg-[var(--btn-regular-bg)]/35 text-[var(--text-50)]/40'
                      : lost
                        ? 'border-dashed border-[var(--line-divider)] text-[var(--text-50)]/50'
                        : isLosePoint
                          ? 'border-rose-500 bg-rose-500/15 text-rose-600 dark:text-rose-400'
                          : isWinPoint
                            ? 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                            : 'border-[var(--line-divider)] bg-[var(--btn-regular-bg)]/50 text-[var(--text-90)]'
                  }`}
                >
                  {!revealed ? '·' : lost ? '退' : b}
                </div>
              );
            })}
          </div>

          {/* 节点 B */}
          <div className="grid grid-cols-[150px_repeat(11,1fr)] gap-1 items-center text-center">
            <div className="text-left pl-1 font-sans text-[11px] font-semibold text-[var(--text-90)] truncate">
              {sc.nodeB.label}
              <span className="ml-1 font-mono text-[10px] text-[var(--primary)]">
                0x{sc.nodeB.id.toString(16).toUpperCase().padStart(3, '0')}
              </span>
            </div>
            {bitsB.map((b, i) => {
              const revealed = i <= curBitIdx;
              const lost = winner === 'A' && i > divergeIdx && revealed;
              const isLosePoint = winner === 'A' && i === divergeIdx && revealed;
              const isWinPoint = winner === 'B' && i === divergeIdx && revealed;
              return (
                <div
                  key={i}
                  className={`py-1.5 rounded-md border text-xs font-bold transition-all ${
                    !revealed
                      ? 'border-transparent bg-[var(--btn-regular-bg)]/35 text-[var(--text-50)]/40'
                      : lost
                        ? 'border-dashed border-[var(--line-divider)] text-[var(--text-50)]/50'
                        : isLosePoint
                          ? 'border-rose-500 bg-rose-500/15 text-rose-600 dark:text-rose-400'
                          : isWinPoint
                            ? 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                            : 'border-[var(--line-divider)] bg-[var(--btn-regular-bg)]/50 text-[var(--text-90)]'
                  }`}
                >
                  {!revealed ? '·' : lost ? '退' : b}
                </div>
              );
            })}
          </div>

          {/* 总线实际电平（线与） */}
          <div className="grid grid-cols-[150px_repeat(11,1fr)] gap-1 items-center text-center pt-1.5 border-t border-[var(--line-divider)]">
            <div className="text-left pl-1 font-sans text-[11px] font-bold text-[var(--primary)]">
              总线实测（线与）
            </div>
            {bitsA.map((bA, i) => {
              const revealed = i <= curBitIdx;
              const busBit =
                i <= divergeIdx ? (bA & bitsB[i]) : winner === 'A' ? bA : bitsB[i];
              return (
                <div
                  key={i}
                  className={`py-1.5 rounded-md text-xs font-bold ${
                    !revealed
                      ? 'text-[var(--text-50)]/30'
                      : busBit === 0
                        ? 'bg-[var(--primary)]/15 text-[var(--primary)]'
                        : 'bg-[var(--btn-regular-bg)]/60 text-[var(--text-75)]'
                  }`}
                >
                  {revealed ? busBit : '·'}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 说明与步进按钮 */}
      <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] px-4 py-2.5 text-xs text-[var(--text-75)] leading-relaxed">
        {getStatusText()}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs text-[var(--text-50)]">
          进度：{step === 0 ? '准备就绪 (SOF)' : `已比对至第 ${step} / 11 位`}
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setStep(0)}
            className="rounded-lg border border-[var(--line-divider)] bg-[var(--card-bg)] px-3 py-1 text-xs text-[var(--text-75)] cursor-pointer"
          >
            重置
          </button>
          <button
            type="button"
            onClick={() => setStep(divergeIdx + 1)}
            className="rounded-lg border border-[var(--primary)]/40 bg-[var(--card-bg)] px-3 py-1 text-xs font-medium text-[var(--primary)] cursor-pointer"
          >
            跳至决胜位
          </button>
          <button
            type="button"
            disabled={step >= 11}
            onClick={() => setStep((s) => Math.min(11, s + 1))}
            className="rounded-lg bg-[var(--primary)] px-3 py-1 text-xs font-medium text-white disabled:opacity-40 cursor-pointer"
          >
            下一位 →
          </button>
        </div>
      </div>
    </div>
  );
}
