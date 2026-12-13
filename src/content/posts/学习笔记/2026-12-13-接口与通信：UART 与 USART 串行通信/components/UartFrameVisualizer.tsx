import { useMemo, useState } from 'react';

type ParityMode = 'N' | 'E' | 'O';
type StopBits = 1 | 2;

interface BitSlot {
  kind: 'idle' | 'start' | 'data' | 'parity' | 'stop';
  label: string;
  sublabel?: string;
  level: 0 | 1;
}

const PRESETS: { label: string; byte: number; desc: string }[] = [
  { label: "'A' (0x41)", byte: 0x41, desc: '经典 ASCII 字符 A' },
  { label: "'U' (0x55)", byte: 0x55, desc: '01010101 交替方波，常用于测波特率' },
  { label: "'a' (0x61)", byte: 0x61, desc: '小写字母 a' },
  { label: '0x00', byte: 0x00, desc: '全 0 数据字节' },
];

export default function UartFrameVisualizer() {
  const [byteVal, setByteVal] = useState<number>(0x41);
  const [charInput, setCharInput] = useState<string>('A');
  const [parity, setParity] = useState<ParityMode>('N');
  const [stopBits, setStopBits] = useState<StopBits>(1);
  const [showSample, setShowSample] = useState<boolean>(true);

  const slots = useMemo<BitSlot[]>(() => {
    const res: BitSlot[] = [
      { kind: 'idle', label: 'IDLE', sublabel: '空闲', level: 1 },
      { kind: 'start', label: 'START', sublabel: '起始位', level: 0 },
    ];

    let ones = 0;
    for (let i = 0; i < 8; i++) {
      const bit = ((byteVal >> i) & 1) as 0 | 1;
      ones += bit;
      res.push({
        kind: 'data',
        label: `D${i}`,
        sublabel: i === 0 ? 'LSB' : i === 7 ? 'MSB' : undefined,
        level: bit,
      });
    }

    if (parity !== 'N') {
      // Even: total 1s (data + parity) is even; Odd: total 1s is odd
      const parityBit: 0 | 1 =
        parity === 'E' ? (ones % 2 === 0 ? 0 : 1) : ones % 2 === 0 ? 1 : 0;
      res.push({
        kind: 'parity',
        label: 'PAR',
        sublabel: parity === 'E' ? '偶校验' : '奇校验',
        level: parityBit,
      });
    }

    for (let s = 0; s < stopBits; s++) {
      res.push({
        kind: 'stop',
        label: stopBits === 1 ? 'STOP' : `S${s + 1}`,
        sublabel: '停止位',
        level: 1,
      });
    }

    res.push({ kind: 'idle', label: 'IDLE', sublabel: '空闲', level: 1 });
    return res;
  }, [byteVal, parity, stopBits]);

  const frameBitCount = slots.length - 2; // exclude leading/trailing IDLE
  const effectiveBytesAt115200 = Math.floor(115200 / frameBitCount);
  const binMSB = byteVal.toString(2).padStart(8, '0');
  const hexStr = `0x${byteVal.toString(16).toUpperCase().padStart(2, '0')}`;
  const configText = `8${parity}${stopBits}`;

  const handleCharChange = (val: string) => {
    setCharInput(val);
    if (val.length > 0) {
      const code = val.charCodeAt(val.length - 1) & 0xff;
      setByteVal(code);
      setCharInput(String.fromCharCode(code));
    }
  };

  const applyPreset = (byte: number) => {
    setByteVal(byte);
    setCharInput(byte >= 32 && byte <= 126 ? String.fromCharCode(byte) : '');
  };

  // SVG 坐标参数
  const slotW = 54;
  const padX = 28;
  const svgW = padX * 2 + slots.length * slotW;
  const yHigh = 46;
  const yLow = 112;
  const svgH = 166;

  // 构造阶梯折线路径
  const waveformPath = useMemo(() => {
    const pts: string[] = [];
    slots.forEach((slot, idx) => {
      const x1 = padX + idx * slotW;
      const x2 = x1 + slotW;
      const y = slot.level === 1 ? yHigh : yLow;
      if (idx === 0) {
        pts.push(`M ${x1} ${y}`);
      } else {
        pts.push(`L ${x1} ${y}`);
      }
      pts.push(`L ${x2} ${y}`);
    });
    return pts.join(' ');
  }, [slots]);

  const kindColor = (kind: BitSlot['kind']) => {
    switch (kind) {
      case 'start':
        return { bg: 'rgba(249, 115, 22, 0.14)', text: '#ea580c' };
      case 'data':
        return { bg: 'rgba(99, 102, 241, 0.12)', text: 'var(--primary)' };
      case 'parity':
        return { bg: 'rgba(168, 85, 247, 0.14)', text: '#9333ea' };
      case 'stop':
        return { bg: 'rgba(16, 185, 129, 0.14)', text: '#059669' };
      default:
        return { bg: 'transparent', text: 'var(--text-50)' };
    }
  };

  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <h4 className="text-sm font-bold text-[var(--text-90)]">
            互动波形图：UART 帧结构与 16× 中点采样（{configText}）
          </h4>
          <p className="text-xs text-[var(--text-50)] mt-0.5">
            修改发送字符或校验/停止位，观察 TX 线上真实的 LSB 先行电平变化与接收端采样点。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              title={p.desc}
              onClick={() => applyPreset(p.byte)}
              className={`px-2.5 py-1 rounded-lg border transition-colors cursor-pointer font-mono ${
                byteVal === p.byte
                  ? 'border-[var(--primary)] bg-[var(--primary)] text-white'
                  : 'border-[var(--line-divider)] bg-[var(--card-bg)] text-[var(--text-75)] hover:text-[var(--primary)]'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* 控制条 */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4 text-xs">
        <label className="flex items-center justify-between gap-2 rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] px-3 py-2">
          <span className="text-[var(--text-75)] font-medium">ASCII 字符</span>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={charInput}
              onChange={(e) => handleCharChange(e.target.value)}
              placeholder="A"
              className="w-12 rounded-md border border-[var(--line-divider)] bg-[var(--btn-regular-bg)]/50 px-2 py-0.5 text-center font-mono text-[var(--text-90)] focus:outline-none focus:border-[var(--primary)]"
            />
            <span className="font-mono text-[var(--primary)] font-semibold">{hexStr}</span>
          </div>
        </label>

        <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] px-3 py-2">
          <span className="text-[var(--text-75)] font-medium">校验位</span>
          <div className="flex gap-1">
            {(['N', 'E', 'O'] as ParityMode[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setParity(m)}
                className={`px-2 py-0.5 rounded-md font-mono cursor-pointer transition-colors ${
                  parity === m
                    ? 'bg-[var(--primary)] text-white'
                    : 'bg-[var(--btn-regular-bg)]/60 text-[var(--text-75)] hover:text-[var(--primary)]'
                }`}
              >
                {m === 'N' ? '无(N)' : m === 'E' ? '偶(E)' : '奇(O)'}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] px-3 py-2">
          <span className="text-[var(--text-75)] font-medium">停止位 / 采样</span>
          <div className="flex items-center gap-1.5">
            {([1, 2] as StopBits[]).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStopBits(s)}
                className={`px-2 py-0.5 rounded-md font-mono cursor-pointer transition-colors ${
                  stopBits === s
                    ? 'bg-[var(--primary)] text-white'
                    : 'bg-[var(--btn-regular-bg)]/60 text-[var(--text-75)] hover:text-[var(--primary)]'
                }`}
              >
                {s}b
              </button>
            ))}
            <button
              type="button"
              onClick={() => setShowSample((v) => !v)}
              className={`px-2 py-0.5 rounded-md cursor-pointer transition-colors ${
                showSample
                  ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400 font-semibold'
                  : 'bg-[var(--btn-regular-bg)]/60 text-[var(--text-50)]'
              }`}
            >
              采样点
            </button>
          </div>
        </div>
      </div>

      {/* 波形 SVG */}
      <div className="overflow-x-auto rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3">
        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="w-full min-w-[640px] h-auto"
          role="img"
          aria-label={`UART ${configText} 帧波形图`}
        >
          {/* 高低电平基准线 */}
          <line
            x1={padX}
            y1={yHigh}
            x2={svgW - padX}
            y2={yHigh}
            stroke="var(--line-divider)"
            strokeDasharray="3 3"
          />
          <line
            x1={padX}
            y1={yLow}
            x2={svgW - padX}
            y2={yLow}
            stroke="var(--line-divider)"
            strokeDasharray="3 3"
          />
          <text x={8} y={yHigh + 4} fontSize="10" fontFamily="monospace" fill="var(--text-50)">
            1
          </text>
          <text x={8} y={yLow + 4} fontSize="10" fontFamily="monospace" fill="var(--text-50)">
            0
          </text>

          {/* 比特槽背景与分隔 */}
          {slots.map((slot, idx) => {
            const x = padX + idx * slotW;
            const cx = x + slotW / 2;
            const c = kindColor(slot.kind);
            const yDot = slot.level === 1 ? yHigh : yLow;

            return (
              <g key={`${slot.label}-${idx}`}>
                <rect
                  x={x + 1}
                  y={24}
                  width={slotW - 2}
                  height={112}
                  rx="6"
                  fill={c.bg}
                />
                {idx > 0 && (
                  <line
                    x1={x}
                    y1={24}
                    x2={x}
                    y2={136}
                    stroke="var(--line-divider)"
                    strokeWidth="0.8"
                  />
                )}

                {/* 顶部比特名 */}
                <text
                  x={cx}
                  y={16}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="700"
                  fontFamily="monospace"
                  fill={c.text}
                >
                  {slot.label}
                </text>

                {/* 比特值 0 / 1 */}
                <text
                  x={cx}
                  y={131}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="monospace"
                  fill="var(--text-90)"
                >
                  {slot.level}
                </text>

                {/* 底部说明 */}
                {slot.sublabel && (
                  <text
                    x={cx}
                    y={154}
                    textAnchor="middle"
                    fontSize="9.5"
                    fill="var(--text-50)"
                  >
                    {slot.sublabel}
                  </text>
                )}

                {/* 16x 过采样中点（第 8 个 BCLK 周期） */}
                {showSample && slot.kind !== 'idle' && (
                  <>
                    <line
                      x1={cx}
                      y1={30}
                      x2={cx}
                      y2={120}
                      stroke="#f43f5e"
                      strokeOpacity="0.45"
                      strokeWidth="1"
                      strokeDasharray="2 2"
                    />
                    <circle cx={cx} cy={yDot} r="3.5" fill="#f43f5e" />
                  </>
                )}
              </g>
            );
          })}

          {/* 实际 TX 电平波形 */}
          <path
            d={waveformPath}
            fill="none"
            stroke="var(--primary)"
            strokeWidth="2.6"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* 底部实时指标 */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-75)]">
        <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono">
          <span>
            二进制 (MSB→LSB)：<strong className="text-[var(--text-90)]">0b{binMSB}</strong>
          </span>
          <span>
            帧长：<strong className="text-[var(--text-90)]">{frameBitCount} bit/帧</strong>
          </span>
        </div>
        <div className="text-[var(--text-50)]">
          115200 bps 下理论净吞吐 ≈{' '}
          <strong className="font-mono text-[var(--primary)]">
            {effectiveBytesAt115200.toLocaleString()} B/s
          </strong>
        </div>
      </div>
    </div>
  );
}
