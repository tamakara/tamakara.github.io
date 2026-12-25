import { useMemo, useState } from 'react';

const SAMPLES = 48;
const VREF = 3.3;

export default function AdcSamplingLab() {
  const [bits, setBits] = useState<3 | 4 | 12>(4);
  const [showSmooth, setShowSmooth] = useState(false);

  const levels = Math.pow(2, bits) - 1;
  const lsbMv = ((VREF / levels) * 1000).toFixed(bits === 12 ? 2 : 0);

  const { analogPath, quantPath, smoothPath } = useMemo(() => {
    const toX = (i: number) => 38 + (i / (SAMPLES - 1)) * 546;
    const toY = (v: number) => 154 - (v / VREF) * 134;

    const analog: number[] = [];
    const quant: number[] = [];
    for (let i = 0; i < SAMPLES; i++) {
      const t = i / (SAMPLES - 1);
      const clean = 1.65 + 1.25 * Math.sin(t * Math.PI * 2);
      const noisy = Math.max(0, Math.min(VREF, clean + Math.sin(i * 3.1) * 0.12));
      analog.push(noisy);
      const code = Math.round((noisy / VREF) * levels);
      quant.push((code / levels) * VREF);
    }

    const smooth: number[] = [];
    let y = quant[0];
    for (let i = 0; i < SAMPLES; i++) {
      y = i === 0 ? quant[0] : 0.25 * quant[i] + 0.75 * y;
      smooth.push(y);
    }

    const aPath = analog.map((v, i) => `${i === 0 ? 'M' : 'L'}${toX(i).toFixed(1)},${toY(v).toFixed(1)}`).join(' ');
    const qPath = quant
      .map((v, i) => {
        const x = toX(i).toFixed(1);
        const yVal = toY(v).toFixed(1);
        if (i === 0) return `M${x},${yVal}`;
        const prevY = toY(quant[i - 1]).toFixed(1);
        return `L${x},${prevY} L${x},${yVal}`;
      })
      .join(' ');
    const sPath = smooth.map((v, i) => `${i === 0 ? 'M' : 'L'}${toX(i).toFixed(1)},${toY(v).toFixed(1)}`).join(' ');

    return { analogPath: aPath, quantPath: qPath, smoothPath: sPath };
  }, [levels]);

  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5 text-xs">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <h4 className="text-sm font-bold text-[var(--text-90)]">
            互动波形图：ADC 分辨率量化阶梯与基础滤波平滑效果
          </h4>
          <p className="text-xs text-[var(--text-50)] mt-0.5">
            切换不同 ADC 位数，观察连续模拟电压如何被离散化为数字阶梯（<code className="font-mono">V_REF = 3.3 V</code>）。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 font-mono">
          {([3, 4, 12] as const).map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setBits(b)}
              className={`px-2.5 py-1 rounded-lg border cursor-pointer transition-colors ${
                bits === b
                  ? 'border-[var(--primary)] bg-[var(--primary)] text-white'
                  : 'border-[var(--line-divider)] bg-[var(--card-bg)] text-[var(--text-75)]'
              }`}
            >
              {b} 位 ({Math.pow(2, b)} 级)
            </button>
          ))}
          <button
            type="button"
            onClick={() => setShowSmooth((v) => !v)}
            className={`px-2.5 py-1 rounded-lg border cursor-pointer transition-colors ${
              showSmooth
                ? 'border-emerald-600 bg-emerald-600 text-white'
                : 'border-[var(--line-divider)] bg-[var(--card-bg)] text-[var(--text-75)]'
            }`}
          >
            {showSmooth ? '已叠加软件滤波' : '叠加一阶滤波'}
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3 mb-3 overflow-x-auto">
        <div className="flex flex-wrap justify-between gap-2 mb-1.5 text-[11px] text-[var(--text-50)] font-mono">
          <span>
            分辨率：<strong>{bits}-bit</strong> ｜ 码值范围：<strong>0 ~ {levels}</strong> ｜ 1 LSB ≈{' '}
            <strong className="text-[var(--primary)]">{lsbMv} mV</strong>
          </span>
          <span>
            <span className="opacity-65">━ 模拟原波</span> &nbsp;
            <span className="text-[var(--primary)] font-bold">━ 量化数字值</span>
            {showSmooth && <span className="text-emerald-600 dark:text-emerald-400 font-bold"> &nbsp;━ 滤波平滑</span>}
          </span>
        </div>
        <svg viewBox="0 0 600 168" className="w-full min-w-[460px] h-auto block">
          <line x1="38" y1="20" x2="584" y2="20" stroke="var(--line-divider)" strokeDasharray="3 3" />
          <line x1="38" y1="87" x2="584" y2="87" stroke="var(--line-divider)" strokeDasharray="3 3" />
          <line x1="38" y1="154" x2="584" y2="154" stroke="var(--line-divider)" />
          <text x="4" y="24" fill="var(--text-50)" fontSize="11" fontFamily="monospace">
            3.3V
          </text>
          <text x="4" y="91" fill="var(--text-50)" fontSize="11" fontFamily="monospace">
            1.65
          </text>
          <text x="12" y="158" fill="var(--text-50)" fontSize="11" fontFamily="monospace">
            0V
          </text>
          <path d={analogPath} fill="none" stroke="var(--text-50)" strokeWidth="1.5" opacity="0.55" />
          <path d={quantPath} fill="none" stroke="var(--primary)" strokeWidth="2.1" />
          {showSmooth && <path d={smoothPath} fill="none" stroke="#10b981" strokeWidth="2.4" />}
        </svg>
      </div>

      <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] px-3 py-2 text-[var(--text-75)] leading-relaxed">
        {bits === 12
          ? '12 位 ADC 将 0~3.3 V 细分为 4096 级（步长仅约 0.81 mV），量化阶梯几乎与原模拟曲线重合；叠加简单数字滤波后还能进一步滤除环境高频噪声。'
          : `${bits} 位 ADC 仅有 ${Math.pow(2, bits)} 个离散台阶（步长 ${lsbMv} mV），可以清晰看到模拟连续信号变成离散数字编码时的“量化误差”阶梯。`}
      </div>
    </div>
  );
}
