import { useMemo, useState } from 'react';

const N = 80;
const RAW: number[] = Array.from({ length: N }, (_, i) => {
  const base = i < 25 ? 1.0 : 3.0;
  const noise = Math.sin(i * 2.7) * 0.16 + Math.cos(i * 5.1) * 0.11;
  return base + noise;
});

const toX = (i: number) => 38 + (i / (N - 1)) * 546;
const toY = (v: number) => 155 - ((v - 0.5) / 3.0) * 135;

export default function IirFilterLab() {
  const [alpha, setAlpha] = useState(0.15);

  const { rawPath, fltPath, settleTicks } = useMemo(() => {
    const flt: number[] = [];
    let y = RAW[0];
    let settle = N - 25;
    for (let i = 0; i < N; i++) {
      y = i === 0 ? RAW[0] : alpha * RAW[i] + (1 - alpha) * y;
      flt.push(y);
      if (i >= 25 && settle === N - 25 && y >= 2.8) {
        settle = i - 25;
      }
    }
    const rPath = RAW.map((v, i) => `${i === 0 ? 'M' : 'L'}${toX(i).toFixed(1)},${toY(v).toFixed(1)}`).join(' ');
    const fPath = flt.map((v, i) => `${i === 0 ? 'M' : 'L'}${toX(i).toFixed(1)},${toY(v).toFixed(1)}`).join(' ');
    return { rawPath: rPath, fltPath: fPath, settleTicks: settle };
  }, [alpha]);

  const stepX = toX(25);
  const y1 = toY(1.0);
  const y3 = toY(3.0);

  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-sm font-bold text-[var(--text-90)]">
            互动波形图：一阶 IIR 滤波系数 <code className="font-mono">α</code> 的平滑度与响应速度权衡
          </h4>
          <p className="text-xs text-[var(--text-50)] mt-0.5">
            拖动滑块改变 <code className="font-mono">α</code>，观察噪声抑制与阶跃响应延迟之间的取舍。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 font-mono">
          {[
            { a: 0.04, label: 'α=0.04 (慢)' },
            { a: 0.15, label: 'α=0.15 (均衡)' },
            { a: 0.6, label: 'α=0.60 (快)' },
          ].map((p) => (
            <button
              key={p.a}
              type="button"
              onClick={() => setAlpha(p.a)}
              className={`px-2.5 py-1 rounded-lg border cursor-pointer transition-colors ${
                Math.abs(alpha - p.a) < 0.005
                  ? 'border-[var(--primary)] bg-[var(--primary)] text-white'
                  : 'border-[var(--line-divider)] bg-[var(--card-bg)] text-[var(--text-75)] hover:text-[var(--primary)]'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] px-3.5 py-2.5 mb-3">
        <label className="flex items-center gap-2.5 flex-1 min-w-[200px]">
          <span className="font-medium text-[var(--text-75)]">滤波系数 α：</span>
          <input
            type="range"
            min={0.03}
            max={0.8}
            step={0.01}
            value={alpha}
            onChange={(e) => setAlpha(parseFloat(e.target.value))}
            className="flex-1 accent-[var(--primary)]"
          />
          <span className="font-mono font-bold text-[var(--primary)] w-10 text-right">{alpha.toFixed(2)}</span>
        </label>
        <div className="font-mono text-[var(--text-75)]">
          90% 阶跃建立时间：<strong className="text-[var(--primary)]">{settleTicks} 拍</strong>
        </div>
      </div>

      <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3 mb-3 overflow-x-auto">
        <div className="flex flex-wrap justify-between gap-2 mb-1.5 text-[11px] text-[var(--text-50)]">
          <span>输入信号：t = 25 拍时发生 1.0 V → 3.0 V 阶跃跳变并叠加高频噪声</span>
          <span className="font-mono">
            <span className="opacity-70">━ 原始采样</span> &nbsp;
            <span className="text-[var(--primary)] font-bold">━ IIR 滤波输出</span>
          </span>
        </div>
        <svg viewBox="0 0 600 175" className="w-full min-w-[460px] h-auto block">
          <line x1="38" y1={y3} x2="584" y2={y3} stroke="var(--line-divider)" strokeDasharray="4 4" />
          <line x1="38" y1={y1} x2="584" y2={y1} stroke="var(--line-divider)" strokeDasharray="4 4" />
          <line x1={stepX} y1="14" x2={stepX} y2="155" stroke="#d97706" strokeDasharray="3 3" />
          <text x="4" y={y3 + 4} fill="var(--text-50)" fontSize="11" fontFamily="monospace">
            3.0V
          </text>
          <text x="4" y={y1 + 4} fill="var(--text-50)" fontSize="11" fontFamily="monospace">
            1.0V
          </text>
          <text x={stepX + 5} y="24" fill="#d97706" fontSize="11">
            阶跃突变
          </text>
          <path d={rawPath} fill="none" stroke="var(--text-50)" strokeWidth="1.4" opacity="0.55" />
          <path d={fltPath} fill="none" stroke="var(--primary)" strokeWidth="2.6" />
        </svg>
      </div>

      <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] px-3 py-2 text-[var(--text-75)] leading-relaxed">
        {alpha <= 0.08
          ? `α = ${alpha.toFixed(2)} 过小：高频毛刺被充分平滑，但真实电压突变需要 ${settleTicks} 拍才能收敛，不适合过流或跌压等快变告警通道。`
          : alpha >= 0.45
            ? `α = ${alpha.toFixed(2)} 偏大：仅 ${settleTicks} 拍即响应突变，但滤波抑制能力很弱，输出仍保留明显噪声抖动。`
            : `α = ${alpha.toFixed(2)} 处于工程均衡区间：兼顾噪声平滑与约 ${settleTicks} 拍的快速阶跃跟踪。`}
      </div>
    </div>
  );
}
