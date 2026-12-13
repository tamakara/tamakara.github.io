import { useState } from 'react';

interface SpiModeInfo {
  mode: 0 | 1 | 2 | 3;
  cpol: 0 | 1;
  cpha: 0 | 1;
  idle: string;
  sampleEdge: string;
  shiftEdge: string;
  summary: string;
}

const MODES: SpiModeInfo[] = [
  {
    mode: 0,
    cpol: 0,
    cpha: 0,
    idle: '低电平 (0)',
    sampleEdge: '上升沿（第 1 沿）采样',
    shiftEdge: '下降沿（第 2 沿）切换数据',
    summary: '最常用的 SPI 模式：SCLK 空闲为低，片选拉低前首比特就位，接收端在每个上升沿锁存数据。',
  },
  {
    mode: 1,
    cpol: 0,
    cpha: 1,
    idle: '低电平 (0)',
    sampleEdge: '下降沿（第 2 沿）采样',
    shiftEdge: '上升沿（第 1 沿）切换数据',
    summary: 'SCLK 空闲为低，发送端在第 1 个边沿（上升沿）输出新数据，接收端在第 2 个边沿（下降沿）采样。',
  },
  {
    mode: 2,
    cpol: 1,
    cpha: 0,
    idle: '高电平 (1)',
    sampleEdge: '下降沿（第 1 沿）采样',
    shiftEdge: '上升沿（第 2 沿）切换数据',
    summary: 'SCLK 空闲为高，第 1 个边沿是下降沿并直接采样，上升沿时切换下一位数据。',
  },
  {
    mode: 3,
    cpol: 1,
    cpha: 1,
    idle: '高电平 (1)',
    sampleEdge: '上升沿（第 2 沿）采样',
    shiftEdge: '下降沿（第 1 沿）切换数据',
    summary: '另一常用模式（如部分 Flash/传感器）：SCLK 空闲为高，下降沿推出数据，上升沿采样锁存。',
  },
];

// 演示 4 bit 数据：1, 0, 1, 0（MSB 先行，方便看清每个边沿）
const SAMPLE_BITS: (0 | 1)[] = [1, 0, 1, 0];

export default function SpiModeVisualizer() {
  const [modeIdx, setModeIdx] = useState<0 | 1 | 2 | 3>(0);
  const info = MODES[modeIdx];

  // SVG 布局
  const svgW = 680;
  const svgH = 228;
  const startX = 96;
  const halfBit = 64; // 半个时钟周期宽度
  const bitW = halfBit * 2;
  const endX = startX + SAMPLE_BITS.length * bitW + 44;

  // CS 波形坐标
  const csHigh = 24;
  const csLow = 48;
  const csPath = `M 56 ${csHigh} L ${startX - 24} ${csHigh} L ${startX - 24} ${csLow} L ${endX - 18} ${csLow} L ${endX - 18} ${csHigh} L ${svgW - 14} ${csHigh}`;

  // SCLK 波形坐标
  const clkHigh = 78;
  const clkLow = 114;
  const idleY = info.cpol === 0 ? clkLow : clkHigh;
  const activeY = info.cpol === 0 ? clkHigh : clkLow;

  const clkPts: string[] = [`M 56 ${idleY}`, `L ${startX} ${idleY}`];
  const sampleXs: number[] = [];
  const shiftXs: number[] = [];

  for (let i = 0; i < SAMPLE_BITS.length; i++) {
    const x1 = startX + i * bitW; // 第 1 个边沿（leading edge）
    const x2 = x1 + halfBit; // 第 2 个边沿（trailing edge）
    const xNext = x1 + bitW;

    clkPts.push(`L ${x1} ${activeY}`);
    clkPts.push(`L ${x2} ${activeY}`);
    clkPts.push(`L ${x2} ${idleY}`);
    clkPts.push(`L ${xNext} ${idleY}`);

    if (info.cpha === 0) {
      sampleXs.push(x1);
      shiftXs.push(x2);
    } else {
      shiftXs.push(x1);
      sampleXs.push(x2);
    }
  }
  clkPts.push(`L ${svgW - 14} ${idleY}`);

  // 数据波形坐标（CPHA=0 时数据在 CS 拉低后立即就绪并在第2沿切换；CPHA=1 时数据在第1沿切换）
  const dataHigh = 148;
  const dataLow = 186;
  const dataOffset = info.cpha === 0 ? -halfBit : 0;

  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <h4 className="text-sm font-bold text-[var(--text-90)]">
            互动时序图：SPI 四种工作模式（CPOL / CPHA）
          </h4>
          <p className="text-xs text-[var(--text-50)] mt-0.5">
            切换 Mode 0 ~ Mode 3，对比 SCLK 空闲电平与红/绿边沿标记（展示 4 位数据 1-0-1-0）。
          </p>
        </div>

        <div className="flex flex-wrap rounded-xl bg-[var(--card-bg)] p-1 border border-[var(--line-divider)] text-xs gap-1">
          {MODES.map((m) => (
            <button
              key={m.mode}
              type="button"
              onClick={() => setModeIdx(m.mode)}
              className={`px-2.5 py-1 rounded-lg font-mono font-semibold cursor-pointer transition-colors ${
                modeIdx === m.mode
                  ? 'bg-[var(--primary)] text-white'
                  : 'text-[var(--text-75)] hover:text-[var(--primary)]'
              }`}
            >
              Mode {m.mode}
            </button>
          ))}
        </div>
      </div>

      {/* 当前模式关键参数卡片 */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4 text-xs">
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] px-3 py-2">
          <div className="text-[10px] text-[var(--text-50)]">CPOL / CPHA</div>
          <div className="font-mono font-bold text-[var(--text-90)] mt-0.5">
            CPOL={info.cpol}, CPHA={info.cpha}
          </div>
        </div>
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] px-3 py-2">
          <div className="text-[10px] text-[var(--text-50)]">SCLK 空闲电平</div>
          <div className="font-semibold text-[var(--text-90)] mt-0.5">{info.idle}</div>
        </div>
        <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/8 px-3 py-2">
          <div className="text-[10px] text-emerald-700 dark:text-emerald-300">采样锁存沿（读）</div>
          <div className="font-semibold text-emerald-700 dark:text-emerald-300 mt-0.5">{info.sampleEdge}</div>
        </div>
        <div className="rounded-xl border border-amber-500/35 bg-amber-500/8 px-3 py-2">
          <div className="text-[10px] text-amber-700 dark:text-amber-300">数据切换沿（写）</div>
          <div className="font-semibold text-amber-700 dark:text-amber-300 mt-0.5">{info.shiftEdge}</div>
        </div>
      </div>

      {/* 波形 SVG */}
      <div className="overflow-x-auto rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3">
        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="w-full min-w-[580px] h-auto"
          role="img"
          aria-label={`SPI Mode ${info.mode} 时序波形图`}
        >
          {/* 左侧轨道标签 */}
          <text x="12" y="40" fontSize="11" fontWeight="700" fontFamily="monospace" fill="#e11d48">
            CS#
          </text>
          <text x="12" y="100" fontSize="11" fontWeight="700" fontFamily="monospace" fill="#d97706">
            SCLK
          </text>
          <text x="12" y="170" fontSize="11" fontWeight="700" fontFamily="monospace" fill="var(--primary)">
            MOSI
          </text>

          {/* 采样垂直虚线（绿色） */}
          {sampleXs.map((sx, i) => (
            <g key={`sample-${i}`}>
              <line
                x1={sx}
                y1={64}
                x2={sx}
                y2={204}
                stroke="#10b981"
                strokeWidth="1.4"
                strokeDasharray="3 3"
              />
              <circle cx={sx} cy={(clkHigh + clkLow) / 2} r="4" fill="#10b981" />
              <text
                x={sx}
                y={218}
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fill="#10b981"
              >
                采样 D{3 - i}
              </text>
            </g>
          ))}

          {/* CS 波形 */}
          <path d={csPath} fill="none" stroke="#e11d48" strokeWidth="2" />

          {/* SCLK 波形 */}
          <path d={clkPts.join(' ')} fill="none" stroke="#d97706" strokeWidth="2.2" />

          {/* 数据比特区间块 */}
          {SAMPLE_BITS.map((bit, i) => {
            const x1 = Math.max(startX - 24, startX + i * bitW + dataOffset);
            const x2 = Math.min(endX - 18, x1 + bitW);
            const midX = (x1 + x2) / 2;
            const y = bit === 1 ? dataHigh : dataLow;
            return (
              <g key={`bit-${i}`}>
                <rect
                  x={x1 + 1}
                  y={dataHigh}
                  width={Math.max(20, x2 - x1 - 2)}
                  height={dataLow - dataHigh}
                  rx="6"
                  fill="var(--primary)"
                  fillOpacity={bit === 1 ? 0.16 : 0.06}
                  stroke="var(--primary)"
                  strokeWidth="1.8"
                />
                <text
                  x={midX}
                  y={(dataHigh + dataLow) / 2 + 4}
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="700"
                  fontFamily="monospace"
                  fill="var(--text-90)"
                >
                  D{3 - i} = {bit}
                </text>
                {/* 采样点圆点落在数据块对应采样线处 */}
                <circle cx={sampleXs[i]} cy={y} r="3.5" fill="#10b981" />
              </g>
            );
          })}

          {/* 空闲虚线 */}
          <line x1="56" y1={(dataHigh + dataLow) / 2} x2={startX - 24} y2={(dataHigh + dataLow) / 2} stroke="var(--line-divider)" strokeDasharray="3 3" strokeWidth="1.5" />
          <line x1={endX - 18} y1={(dataHigh + dataLow) / 2} x2={svgW - 14} y2={(dataHigh + dataLow) / 2} stroke="var(--line-divider)" strokeDasharray="3 3" strokeWidth="1.5" />
        </svg>
      </div>

      <div className="mt-3 rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] px-4 py-2.5 text-xs text-[var(--text-75)] leading-relaxed">
        {info.summary}
      </div>
    </div>
  );
}
