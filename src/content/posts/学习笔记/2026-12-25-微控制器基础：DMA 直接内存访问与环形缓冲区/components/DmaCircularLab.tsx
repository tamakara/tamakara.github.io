import { useState } from 'react';

export default function DmaCircularLab() {
  const [oldPos, setOldPos] = useState(0);
  const [lastStart, setLastStart] = useState(0);
  const [lastLen, setLastLen] = useState(0);
  const [totalCopied, setTotalCopied] = useState(0);
  const [note, setNote] = useState(
    '依次点击上方事件，观察 128 字节 Circular DMA 如何在不停机重启的前提下，通过维护旧指针增量搬运至环形缓冲区。'
  );

  const handleIdle = () => {
    const cap = oldPos < 64 ? 64 : 128;
    const target = Math.min(oldPos + 20, cap);
    const delta = target - oldPos;
    const nextOld = target === 128 ? 0 : target;
    setLastStart(oldPos);
    setLastLen(delta);
    setTotalCopied((t) => t + delta);
    setOldPos(nextOld);
    setNote(
      `触发 IDLE 空闲中断：通信帧发送完毕后总线静默 1 字节时间，回调增量提取 [${oldPos}..${target - 1}] 共 ${delta} B 写入环形缓冲区，DMA 全程持续运行无盲区。`
    );
  };

  const handleHt = () => {
    if (oldPos >= 64) {
      setNote('当前 DMA 写指针已进入后半区 [64..127]，请点击「填满后半区 (TC 回绕)」继续观察。');
      return;
    }
    const delta = 64 - oldPos;
    setLastStart(oldPos);
    setLastLen(delta);
    setTotalCopied((t) => t + delta);
    setOldPos(64);
    setNote(
      `触发 HT（半满中断，偏移 = 64）：CPU 搬运前半区剩余 [${oldPos}..63]（${delta} B），同时 DMA 硬件正在安全写入后半区 [64..127]，读写半区完全隔离。`
    );
  };

  const handleTc = () => {
    const delta = 128 - oldPos;
    setLastStart(oldPos);
    setLastLen(delta);
    setTotalCopied((t) => t + delta);
    setOldPos(0);
    setNote(
      `触发 TC（全满中断，偏移 = 128）：搬运 [${oldPos}..127]（${delta} B）后旧位置归零，Circular DMA 硬件自动回绕至 buf[0] 继续接收，连续大数据流不丢包。`
    );
  };

  const handleReset = () => {
    setOldPos(0);
    setLastStart(0);
    setLastLen(0);
    setTotalCopied(0);
    setNote('已重置。可依次点击「短包 (IDLE) → 填满前半区 (HT) → 填满后半区 (TC)」观察完整流水线。');
  };

  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5 text-xs">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <h4 className="text-sm font-bold text-[var(--text-90)]">
            互动演示：DMA 循环模式（HT / TC / IDLE）与增量搬运流水线
          </h4>
          <p className="text-xs text-[var(--text-50)] mt-0.5">
            模拟 128 字节循环接收缓冲区，展示短帧空闲中断与长流乒乓半满/全满中断的协同机制。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={handleIdle}
            className="px-2.5 py-1 rounded-lg border border-[var(--line-divider)] bg-[var(--card-bg)] text-[var(--text-90)] hover:border-[var(--primary)] cursor-pointer font-medium"
          >
            短包 +20B (IDLE)
          </button>
          <button
            type="button"
            onClick={handleHt}
            className="px-2.5 py-1 rounded-lg border border-[var(--line-divider)] bg-[var(--card-bg)] text-[var(--text-90)] hover:border-[var(--primary)] cursor-pointer font-medium"
          >
            填满前半区 (HT)
          </button>
          <button
            type="button"
            onClick={handleTc}
            className="px-2.5 py-1 rounded-lg bg-[var(--primary)] text-white hover:opacity-90 cursor-pointer font-medium"
          >
            填满后半区 (TC 回绕)
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-2 py-1 rounded-lg border border-[var(--line-divider)] text-[var(--text-50)] hover:text-[var(--text-90)] cursor-pointer"
          >
            重置
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3.5 space-y-2.5 mb-3">
        <div className="flex justify-between font-mono text-[11px] text-[var(--text-50)]">
          <span>前半区 buf[0..63] (64 B)</span>
          <span>后半区 buf[64..127] (64 B)</span>
        </div>

        <div className="relative h-9 rounded-lg border border-[var(--line-divider)] bg-[var(--btn-regular-bg)]/45 overflow-hidden flex font-mono text-[11px]">
          <div
            className="h-full transition-all flex items-center justify-center overflow-hidden bg-[var(--primary)]/20 text-[var(--primary)]"
            style={{ width: `${(lastStart / 128) * 100}%` }}
          >
            {lastStart >= 16 ? `已搬 0..${lastStart - 1}` : ''}
          </div>
          <div
            className="h-full transition-all flex items-center justify-center font-bold overflow-hidden bg-[var(--primary)] text-white"
            style={{ width: `${(lastLen / 128) * 100}%` }}
          >
            {lastLen >= 12 ? `+${lastLen} B` : ''}
          </div>
          <div className="absolute inset-y-0 left-1/2 border-l-2 border-dashed border-amber-500 pointer-events-none" />
        </div>

        <div className="grid grid-cols-3 gap-2 font-mono text-center pt-1">
          <div className="rounded-lg border border-[var(--line-divider)] bg-[var(--btn-regular-bg)]/35 py-1.5">
            <div className="text-[11px] text-[var(--text-50)]">上次读取位置 old_pos</div>
            <div className="font-bold text-[var(--text-90)]">{oldPos}</div>
          </div>
          <div className="rounded-lg border border-[var(--line-divider)] bg-[var(--btn-regular-bg)]/35 py-1.5">
            <div className="text-[11px] text-[var(--text-50)]">本次增量搬运</div>
            <div className="font-bold text-[var(--primary)]">{lastLen} B</div>
          </div>
          <div className="rounded-lg border border-[var(--line-divider)] bg-[var(--btn-regular-bg)]/35 py-1.5">
            <div className="text-[11px] text-[var(--text-50)]">累计送入环形缓冲</div>
            <div className="font-bold text-emerald-600 dark:text-emerald-400">{totalCopied} B</div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] px-3 py-2 text-[var(--text-75)] leading-relaxed">
        {note}
      </div>
    </div>
  );
}
