export default function CanBusTopologyDiagram() {
  return (
    <figure className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5">
      <div className="mb-3">
        <div className="text-sm font-bold text-[var(--text-90)]">
          结构示意图：高速 CAN 线性双绞总线与显性/隐性差分电平（ISO 11898-2）
        </div>
        <div className="text-xs text-[var(--text-50)] mt-0.5">
          主干线两端各接一颗 120 Ω 终端电阻抑制信号反射；依靠 CAN_H 与 CAN_L 的电压差区分显性（0）与隐性（1）。
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3">
        <svg
          viewBox="0 0 760 326"
          className="w-full min-w-[620px] h-auto"
          role="img"
          aria-label="CAN 总线线性拓扑终端电阻与显性隐性差分波形图"
        >
          {/* ====== 上半部分：线性总线拓扑 ====== */}
          <text x="18" y="22" fontSize="11.5" fontWeight="700" fill="var(--text-90)">
            1. 线性总线拓扑（断电测 CAN_H 与 CAN_L 间电阻 ≈ 120 Ω // 120 Ω = 60 Ω）
          </text>

          {/* 左端 120 Ω 终端电阻 */}
          <line x1="60" y1="48" x2="700" y2="48" stroke="#ef4444" strokeWidth="2.4" />
          <line x1="60" y1="84" x2="700" y2="84" stroke="#3b82f6" strokeWidth="2.4" />

          <rect x="44" y="54" width="32" height="24" rx="4" fill="var(--card-bg)" stroke="#d97706" strokeWidth="1.8" />
          <line x1="60" y1="48" x2="60" y2="54" stroke="#d97706" strokeWidth="1.8" />
          <line x1="60" y1="78" x2="60" y2="84" stroke="#d97706" strokeWidth="1.8" />
          <text x="60" y="70" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="monospace" fill="#d97706">
            120Ω
          </text>

          {/* 右端 120 Ω 终端电阻 */}
          <rect x="684" y="54" width="32" height="24" rx="4" fill="var(--card-bg)" stroke="#d97706" strokeWidth="1.8" />
          <line x1="700" y1="48" x2="700" y2="54" stroke="#d97706" strokeWidth="1.8" />
          <line x1="700" y1="78" x2="700" y2="84" stroke="#d97706" strokeWidth="1.8" />
          <text x="700" y="70" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="monospace" fill="#d97706">
            120Ω
          </text>

          <text x="86" y="42" fontSize="10.5" fontWeight="700" fontFamily="monospace" fill="#ef4444">
            CAN_H
          </text>
          <text x="86" y="99" fontSize="10.5" fontWeight="700" fontFamily="monospace" fill="#3b82f6">
            CAN_L
          </text>

          {/* 3 个 CAN 节点 */}
          {[
            { x: 165, name: '节点 A（如刹车控制）' },
            { x: 380, name: '节点 B（如仪表盘）' },
            { x: 595, name: '节点 C（如传感器）' },
          ].map((node, idx) => (
            <g key={idx}>
              <line x1={node.x - 16} y1="48" x2={node.x - 16} y2="112" stroke="#ef4444" strokeWidth="1.6" />
              <circle cx={node.x - 16} cy="48" r="3.5" fill="#ef4444" />
              <line x1={node.x + 16} y1="84" x2={node.x + 16} y2="112" stroke="#3b82f6" strokeWidth="1.6" />
              <circle cx={node.x + 16} cy="84" r="3.5" fill="#3b82f6" />

              <rect
                x={node.x - 74}
                y="112"
                width="148"
                height="48"
                rx="10"
                fill="var(--btn-regular-bg)"
                fillOpacity="0.55"
                stroke="var(--line-divider)"
                strokeWidth="1.4"
              />
              <text x={node.x} y="132" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-90)">
                {node.name}
              </text>
              <text x={node.x} y="149" textAnchor="middle" fontSize="9.5" fill="var(--text-50)">
                控制器 + CAN 收发器
              </text>
            </g>
          ))}

          {/* 分隔线 */}
          <line x1="18" y1="176" x2="742" y2="176" stroke="var(--line-divider)" strokeDasharray="4 4" />

          {/* ====== 下半部分：差分电压电平 ====== */}
          <text x="18" y="198" fontSize="11.5" fontWeight="700" fill="var(--text-90)">
            2. 差分逻辑电平（显性 Dominant = 0，隐性 Recessive = 1）
          </text>

          {/* 电压标尺 */}
          <text x="20" y="226" fontSize="10" fontFamily="monospace" fill="var(--text-50)">
            3.5V
          </text>
          <text x="20" y="256" fontSize="10" fontFamily="monospace" fill="var(--text-50)">
            2.5V
          </text>
          <text x="20" y="286" fontSize="10" fontFamily="monospace" fill="var(--text-50)">
            1.5V
          </text>

          <line x1="58" y1="222" x2="720" y2="222" stroke="var(--line-divider)" strokeDasharray="2 3" />
          <line x1="58" y1="252" x2="720" y2="252" stroke="var(--line-divider)" strokeDasharray="2 3" />
          <line x1="58" y1="282" x2="720" y2="282" stroke="var(--line-divider)" strokeDasharray="2 3" />

          {/* 背景区域标明隐性 / 显性 / 隐性 */}
          <rect x="64" y="210" width="190" height="84" rx="6" fill="var(--btn-regular-bg)" fillOpacity="0.4" />
          <rect x="262" y="210" width="236" height="84" rx="6" fill="rgba(239, 68, 68, 0.08)" />
          <rect x="506" y="210" width="210" height="84" rx="6" fill="var(--btn-regular-bg)" fillOpacity="0.4" />

          {/* CAN_H 折线 */}
          <path
            d="M 64 252 L 260 252 L 272 222 L 488 222 L 500 252 L 716 252"
            fill="none"
            stroke="#ef4444"
            strokeWidth="2.4"
          />
          {/* CAN_L 折线 */}
          <path
            d="M 64 252 L 260 252 L 272 282 L 488 282 L 500 252 L 716 252"
            fill="none"
            stroke="#3b82f6"
            strokeWidth="2.4"
          />

          {/* 区间说明 */}
          <text x="159" y="312" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text-75)">
            隐性 Recessive（逻辑 1，Vdiff ≈ 0V）
          </text>
          <text x="380" y="312" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ef4444">
            显性 Dominant（逻辑 0，Vdiff ≈ 2.0V）
          </text>
          <text x="611" y="312" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text-75)">
            隐性 Recessive（逻辑 1，空闲）
          </text>

          {/* 压差箭头标注 */}
          <line x1="380" y1="226" x2="380" y2="278" stroke="var(--text-75)" strokeWidth="1.3" strokeDasharray="2 2" />
          <rect x="334" y="242" width="92" height="20" rx="5" fill="var(--card-bg)" />
          <text x="380" y="256" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="monospace" fill="var(--text-90)">
            ΔV ≈ 2.0V
          </text>
        </svg>
      </div>

      <figcaption className="mt-2.5 text-xs text-[var(--text-50)]">
        参考 TI SLLA270《Controller Area Network Physical Layer Requirements》重绘：任意节点拉出显性压差（0）即可覆盖隐性空闲态（1），这也是 CAN 逐位仲裁的物理基石。
      </figcaption>
    </figure>
  );
}
