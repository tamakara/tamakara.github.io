import { useState } from 'react';

export default function TimerPwmLab() {
  const [duty, setDuty] = useState(40);
  const [arr, setArr] = useState(100);
  const ccr = Math.round((arr * duty) / 100);

  // Build 3 sawtooth cycles + PWM wave in SVG
  const cycles = 3;
  const W = 540;
  const x0 = 36;
  const cycleW = W / cycles;

  const sawPoints: string[] = [];
  const pwmPoints: string[] = [];
  const ccrY = 78 - (duty / 100) * 62; // top=16, bottom=78

  for (let i = 0; i < cycles; i++) {
    const startX = x0 + i * cycleW;
    const endX = startX + cycleW;
    const highEndX = startX + (cycleW * duty) / 100;

    sawPoints.push(`${i === 0 ? 'M' : 'L'}${startX.toFixed(1)},78`);
    sawPoints.push(`L${endX.toFixed(1)},16`);
    if (i < cycles - 1) sawPoints.push(`L${endX.toFixed(1)},78`);

    if (duty === 0) {
      pwmPoints.push(`${i === 0 ? 'M' : 'L'}${startX.toFixed(1)},142`);
      pwmPoints.push(`L${endX.toFixed(1)},142`);
    } else if (duty === 100) {
      pwmPoints.push(`${i === 0 ? 'M' : 'L'}${startX.toFixed(1)},104`);
      pwmPoints.push(`L${endX.toFixed(1)},104`);
    } else {
      pwmPoints.push(`${i === 0 ? 'M' : 'L'}${startX.toFixed(1)},104`);
      pwmPoints.push(`L${highEndX.toFixed(1)},104`);
      pwmPoints.push(`L${highEndX.toFixed(1)},142`);
      pwmPoints.push(`L${endX.toFixed(1)},142`);
    }
  }

  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5 text-xs">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <h4 className="text-sm font-bold text-[var(--text-90)]">
            互动波形图：硬件定时器计数器（<code className="font-mono">CNT / ARR / CCR</code>）与 PWM 生成原理
          </h4>
          <p className="text-xs text-[var(--text-50)] mt-0.5">
            拖动占空比滑块改变比较阈值 <code className="font-mono">CCR</code>，观察当 <code className="font-mono">CNT &lt; CCR</code> 时输出高电平的方波变化。
          </p>
        </div>

        <div className="flex items-center gap-1.5 font-mono">
          {[100, 1000].map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setArr(v)}
              className={`px-2.5 py-1 rounded-lg border cursor-pointer transition-colors ${
                arr === v
                  ? 'border-[var(--primary)] bg-[var(--primary)] text-white'
                  : 'border-[var(--line-divider)] bg-[var(--card-bg)] text-[var(--text-75)]'
              }`}
            >
              ARR = {v}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] px-3.5 py-2.5 mb-3">
        <label className="flex items-center gap-2.5 flex-1 min-w-[200px]">
          <span className="font-medium text-[var(--text-75)]">占空比（Duty）：</span>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={duty}
            onChange={(e) => setDuty(Number(e.target.value))}
            className="flex-1 accent-[var(--primary)]"
          />
          <span className="font-mono font-bold text-[var(--primary)] w-10 text-right">{duty}%</span>
        </label>
        <div className="font-mono text-[var(--text-75)]">
          比较值 <strong className="text-[var(--primary)]">CCR = {ccr}</strong> / ARR = {arr}
        </div>
      </div>

      <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3 overflow-x-auto">
        <svg viewBox="0 0 600 158" className="w-full min-w-[460px] h-auto block">
          {/* ARR & 0 lines */}
          <line x1="36" y1="16" x2="576" y2="16" stroke="var(--line-divider)" strokeDasharray="3 3" />
          <line x1="36" y1="78" x2="576" y2="78" stroke="var(--line-divider)" />
          {/* CCR threshold line */}
          <line x1="36" y1={ccrY} x2="576" y2={ccrY} stroke="#d97706" strokeWidth="1.5" strokeDasharray="5 3" />

          <text x="4" y="20" fill="var(--text-50)" fontSize="11" fontFamily="monospace">
            ARR
          </text>
          <text x="4" y={ccrY + 4} fill="#d97706" fontSize="11" fontFamily="monospace" fontWeight="bold">
            CCR
          </text>
          <text x="16" y="82" fill="var(--text-50)" fontSize="11" fontFamily="monospace">
            0
          </text>

          {/* Sawtooth CNT */}
          <path d={sawPoints.join(' ')} fill="none" stroke="var(--text-75)" strokeWidth="2" />

          {/* PWM output */}
          <text x="4" y="108" fill="var(--primary)" fontSize="11" fontFamily="monospace" fontWeight="bold">
            HIGH
          </text>
          <text x="8" y="146" fill="var(--text-50)" fontSize="11" fontFamily="monospace">
            LOW
          </text>
          <path d={pwmPoints.join(' ')} fill="none" stroke="var(--primary)" strokeWidth="2.8" />
        </svg>
      </div>
    </div>
  );
}
