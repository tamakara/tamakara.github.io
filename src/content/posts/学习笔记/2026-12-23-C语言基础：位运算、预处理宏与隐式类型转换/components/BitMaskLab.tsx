import { useState } from 'react';

const toBin8 = (v: number) => {
  const s = (v & 0xff).toString(2).padStart(8, '0');
  return `0b${s.slice(0, 4)}_${s.slice(4)}`;
};

const toHex = (v: number) => `0x${(v & 0xff).toString(16).toUpperCase().padStart(2, '0')}`;

export default function BitMaskLab() {
  const [reg, setReg] = useState(0x25); // 0b0010_0101
  const [selBit, setSelBit] = useState(3);
  const [changedBits, setChangedBits] = useState<number[]>([]);
  const [expr, setExpr] = useState('选择目标位并点击上方操作按钮');
  const [maskText, setMaskText] = useState('--');
  const [note, setNote] = useState(
    '点击下方任意比特格选中目标位 n，再执行置 1、清 0、翻转或修改连续位段，观察位掩码如何在不影响无关比特的前提下修改目标位。'
  );

  const applyOp = (nextVal: number, nextExpr: string, nextMask: string, nextNote: string) => {
    const diff: number[] = [];
    for (let i = 0; i < 8; i++) {
      if (((reg >> i) & 1) !== ((nextVal >> i) & 1)) diff.push(i);
    }
    setReg(nextVal & 0xff);
    setChangedBits(diff);
    setExpr(nextExpr);
    setMaskText(nextMask);
    setNote(nextNote);
  };

  const handleSet = () => {
    const m = 1 << selBit;
    applyOp(
      reg | m,
      `reg |= (1U << ${selBit});`,
      `${toBin8(m)} (${toHex(m)})`,
      `按位或 1 将 bit${selBit} 置为 1，其余与 0 相或的位保持不变。`
    );
  };

  const handleClear = () => {
    const m = ~(1 << selBit) & 0xff;
    applyOp(
      reg & m,
      `reg &= ~(1U << ${selBit});`,
      `${toBin8(m)} (${toHex(m)})`,
      `对 (1U << ${selBit}) 按位取反生成仅 bit${selBit} 为 0 的掩码，再按位与精准清零目标位。`
    );
  };

  const handleToggle = () => {
    const m = 1 << selBit;
    applyOp(
      reg ^ m,
      `reg ^= (1U << ${selBit});`,
      `${toBin8(m)} (${toHex(m)})`,
      `与 1 异或会翻转该位，与 0 异或保持不变。`
    );
  };

  const handleField = () => {
    const next = (reg & ~0xf0) | (0x0a << 4);
    applyOp(
      next,
      'reg = (reg & ~(0x0FU << 4)) | (0xAU << 4);',
      '清掩码 0b0000_1111 → 写入 0b1010_0000',
      '修改 bit[7:4] 时，必须先左移低位起点（<< 4）并按位与取反掩码清零旧值，再按位或写入新值 0xA，低 4 位完全不受影响。'
    );
  };

  const handleReset = () => {
    setReg(0x25);
    setSelBit(3);
    setChangedBits([]);
    setExpr('已重置为初始值 0x25');
    setMaskText('--');
    setNote('已恢复初始状态 0x25 (0b0010_0101)。');
  };

  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5 text-xs">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <h4 className="text-sm font-bold text-[var(--text-90)]">
            互动实验室：8 位无符号寄存器位掩码操作
          </h4>
          <p className="text-xs text-[var(--text-50)] mt-0.5">
            点击任意位格选择 <code className="font-mono">n</code>，对比单比特操作与多比特位段“先清后写”的掩码变化。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 font-mono">
          <button
            type="button"
            onClick={handleSet}
            className="px-2.5 py-1 rounded-lg border border-[var(--line-divider)] bg-[var(--card-bg)] text-[var(--text-90)] hover:border-[var(--primary)] cursor-pointer transition-colors"
          >
            |= 置 1
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="px-2.5 py-1 rounded-lg border border-[var(--line-divider)] bg-[var(--card-bg)] text-[var(--text-90)] hover:border-[var(--primary)] cursor-pointer transition-colors"
          >
            &amp;=~ 清 0
          </button>
          <button
            type="button"
            onClick={handleToggle}
            className="px-2.5 py-1 rounded-lg border border-[var(--line-divider)] bg-[var(--card-bg)] text-[var(--text-90)] hover:border-[var(--primary)] cursor-pointer transition-colors"
          >
            ^= 翻转
          </button>
          <button
            type="button"
            onClick={handleField}
            className="px-2.5 py-1 rounded-lg bg-[var(--primary)] text-white hover:opacity-90 cursor-pointer transition-opacity"
          >
            bit[7:4] 写 0xA
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-2 py-1 rounded-lg border border-[var(--line-divider)] text-[var(--text-50)] hover:text-[var(--text-90)] cursor-pointer transition-colors"
          >
            重置
          </button>
        </div>
      </div>

      {/* 8-bit 格子 */}
      <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3.5 mb-3">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 font-mono">
          <span className="text-[var(--text-75)]">
            当前选中目标位：<strong className="text-[var(--primary)]">bit {selBit}</strong>
          </span>
          <span className="text-[var(--text-90)]">
            HEX: <strong className="text-[var(--primary)]">{toHex(reg)}</strong> &nbsp;|&nbsp; BIN:{' '}
            <strong>{toBin8(reg)}</strong>
          </span>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5 font-mono text-center">
          {[7, 6, 5, 4, 3, 2, 1, 0].map((bitIdx) => {
            const bitVal = (reg >> bitIdx) & 1;
            const isSel = bitIdx === selBit;
            const isChanged = changedBits.includes(bitIdx);
            return (
              <button
                key={bitIdx}
                type="button"
                onClick={() => {
                  setSelBit(bitIdx);
                  setChangedBits([]);
                }}
                className={`rounded-lg border-2 py-2 cursor-pointer transition-colors ${
                  isSel
                    ? 'border-[var(--primary)] bg-[var(--primary)]/12'
                    : isChanged
                      ? 'border-emerald-500 bg-emerald-500/10'
                      : bitVal
                        ? 'border-[var(--line-divider)] bg-[var(--btn-regular-bg)]/70'
                        : 'border-[var(--line-divider)] bg-transparent'
                }`}
              >
                <div className="text-[11px] text-[var(--text-50)]">bit{bitIdx}</div>
                <div
                  className={`text-base font-bold mt-0.5 ${
                    bitVal ? 'text-[var(--primary)]' : 'text-[var(--text-50)]'
                  }`}
                >
                  {bitVal}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 表达式与掩码 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 mb-3 font-mono">
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] px-3 py-2">
          <div className="font-sans text-[var(--text-50)]">执行的 C 语句</div>
          <div className="font-bold text-[var(--primary)] mt-0.5 break-all">{expr}</div>
        </div>
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] px-3 py-2">
          <div className="font-sans text-[var(--text-50)]">对应位掩码</div>
          <div className="font-bold text-[var(--text-90)] mt-0.5 break-all">{maskText}</div>
        </div>
      </div>

      <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] px-3 py-2 text-[var(--text-75)] leading-relaxed">
        {note}
      </div>
    </div>
  );
}
