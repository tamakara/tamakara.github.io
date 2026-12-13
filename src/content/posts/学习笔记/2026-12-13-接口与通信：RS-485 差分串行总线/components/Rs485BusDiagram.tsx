export default function Rs485BusDiagram() {
  return (
    <figure className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5">
      <div className="mb-3">
        <div className="text-sm font-bold text-[var(--text-90)]">
          原理示意图：RS-485 半双工手拉手拓扑与差分抗共模噪声机制
        </div>
        <div className="text-xs text-[var(--text-50)] mt-0.5">
          上半部分展示终端匹配与偏置网络；下半部分直观演示外界干扰同时侵入 A/B 双绞线时如何被差分减法抵消。
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3">
        <svg
          viewBox="0 0 760 340"
          className="w-full min-w-[620px] h-auto"
          role="img"
          aria-label="RS-485 半双工手拉手总线拓扑与差分抗干扰原理图"
        >
          {/* ====== 上半部分：半双工总线拓扑 ====== */}
          <text x="18" y="20" fontSize="11.5" fontWeight="700" fill="var(--text-90)">
            1. 两线制半双工手拉手拓扑（DE/RE# 切换收发方向）
          </text>

          {/* A / B 差分总线主干 */}
          <line x1="88" y1="62" x2="672" y2="62" stroke="#ef4444" strokeWidth="2.4" />
          <line x1="88" y1="98" x2="672" y2="98" stroke="#3b82f6" strokeWidth="2.4" />

          <text x="108" y="55" fontSize="10.5" fontWeight="700" fontFamily="monospace" fill="#ef4444">
            A (D+)
          </text>
          <text x="108" y="113" fontSize="10.5" fontWeight="700" fontFamily="monospace" fill="#3b82f6">
            B (D-)
          </text>

          {/* 左端：失效保护上拉 + 120 Ω 终端 + 下拉 */}
          <text x="58" y="34" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill="#ef4444">
            VCC
          </text>
          <line x1="58" y1="38" x2="58" y2="62" stroke="#ef4444" strokeWidth="1.4" strokeDasharray="2 2" />
          <line x1="58" y1="62" x2="88" y2="62" stroke="#ef4444" strokeWidth="1.4" />
          <rect x="46" y="42" width="24" height="14" rx="3" fill="var(--card-bg)" stroke="#ef4444" strokeWidth="1.3" />
          <text x="58" y="52" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="#ef4444">
            Rb
          </text>

          <rect x="72" y="68" width="32" height="24" rx="4" fill="var(--card-bg)" stroke="#d97706" strokeWidth="1.8" />
          <line x1="88" y1="62" x2="88" y2="68" stroke="#d97706" strokeWidth="1.8" />
          <line x1="88" y1="92" x2="88" y2="98" stroke="#d97706" strokeWidth="1.8" />
          <text x="88" y="84" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="monospace" fill="#d97706">
            120Ω
          </text>

          <line x1="58" y1="98" x2="88" y2="98" stroke="#3b82f6" strokeWidth="1.4" />
          <line x1="58" y1="98" x2="58" y2="124" stroke="#3b82f6" strokeWidth="1.4" strokeDasharray="2 2" />
          <rect x="46" y="104" width="24" height="14" rx="3" fill="var(--card-bg)" stroke="#3b82f6" strokeWidth="1.3" />
          <text x="58" y="114" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="#3b82f6">
            Rb
          </text>
          <text x="58" y="135" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill="var(--text-50)">
            GND
          </text>

          {/* 右端 120 Ω 终端电阻 */}
          <rect x="656" y="68" width="32" height="24" rx="4" fill="var(--card-bg)" stroke="#d97706" strokeWidth="1.8" />
          <line x1="672" y1="62" x2="672" y2="68" stroke="#d97706" strokeWidth="1.8" />
          <line x1="672" y1="92" x2="672" y2="98" stroke="#d97706" strokeWidth="1.8" />
          <text x="672" y="84" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="monospace" fill="#d97706">
            120Ω
          </text>
          <text x="716" y="83" textAnchor="middle" fontSize="9.5" fill="var(--text-50)">
            末端匹配
          </text>

          {/* 3 个 RS-485 节点 */}
          {[
            { x: 205, title: '主节点（Master）', sub: 'TX / RX / DE → 收发器' },
            { x: 395, title: '从节点 1（Addr 01）', sub: 'TX / RX / DE → 收发器' },
            { x: 565, title: '从节点 N（最多 256）', sub: '1/8 单位负载收发器' },
          ].map((node, idx) => (
            <g key={idx}>
              <line x1={node.x - 16} y1="62" x2={node.x - 16} y2="122" stroke="#ef4444" strokeWidth="1.6" />
              <circle cx={node.x - 16} cy="62" r="3.5" fill="#ef4444" />
              <line x1={node.x + 16} y1="98" x2={node.x + 16} y2="122" stroke="#3b82f6" strokeWidth="1.6" />
              <circle cx={node.x + 16} cy="98" r="3.5" fill="#3b82f6" />

              <rect
                x={node.x - 74}
                y="122"
                width="148"
                height="48"
                rx="10"
                fill="var(--btn-regular-bg)"
                fillOpacity="0.55"
                stroke="var(--line-divider)"
                strokeWidth="1.4"
              />
              <text x={node.x} y="142" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-90)">
                {node.title}
              </text>
              <text x={node.x} y="159" textAnchor="middle" fontSize="9.5" fill="var(--text-50)">
                {node.sub}
              </text>
            </g>
          ))}

          {/* 分隔线 */}
          <line x1="18" y1="186" x2="742" y2="186" stroke="var(--line-divider)" strokeDasharray="4 4" />

          {/* ====== 下半部分：差分抗共模噪声原理 ====== */}
          <text x="18" y="208" fontSize="11.5" fontWeight="700" fill="var(--text-90)">
            2. 为什么双绞线差分传输不怕干扰？（同向噪声在相减时相互抵消）
          </text>

          {/* 左侧：叠加噪声的 A 与 B 波形 */}
          <rect
            x="24"
            y="222"
            width="310"
            height="102"
            rx="10"
            fill="var(--btn-regular-bg)"
            fillOpacity="0.35"
            stroke="var(--line-divider)"
          />
          <text x="38" y="240" fontSize="10.5" fontWeight="700" fill="var(--text-90)">
            线上信号（A、B 同时被外界电磁脉冲抬高 +Vnoise）
          </text>
          {/* V(A) 带同向尖峰 */}
          <path
            d="M 42 260 L 122 260 L 130 245 L 138 260 L 176 260 L 176 296 L 238 296 L 246 281 L 254 296 L 314 296"
            fill="none"
            stroke="#ef4444"
            strokeWidth="2.1"
          />
          {/* V(B) 反相但带同样向上尖峰 */}
          <path
            d="M 42 296 L 122 296 L 130 281 L 138 296 L 176 296 L 176 260 L 238 260 L 246 245 L 254 260 L 314 260"
            fill="none"
            stroke="#3b82f6"
            strokeWidth="2.1"
          />
          <text x="130" y="314" textAnchor="middle" fontSize="9.5" fill="#d97706" fontWeight="600">
            ↑ 共模噪声 +Vn 同时加在两根线上
          </text>

          {/* 中间差分减法器 */}
          <rect
            x="352"
            y="246"
            width="106"
            height="54"
            rx="10"
            fill="var(--primary)"
            fillOpacity="0.12"
            stroke="var(--primary)"
            strokeWidth="1.6"
          />
          <text x="405" y="269" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--primary)">
            差分接收器
          </text>
          <text x="405" y="287" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fontWeight="700" fill="var(--text-90)">
            V(A) − V(B)
          </text>

          {/* 右侧：干净还原信号 */}
          <rect
            x="476"
            y="222"
            width="260"
            height="102"
            rx="10"
            fill="rgba(16, 185, 129, 0.07)"
            stroke="#10b981"
            strokeOpacity="0.45"
          />
          <text x="492" y="240" fontSize="10.5" fontWeight="700" fill="#059669">
            接收端还原结果（+Vn − Vn = 0，噪声完全抵消）
          </text>
          <path
            d="M 498 262 L 606 262 L 606 298 L 714 298"
            fill="none"
            stroke="#10b981"
            strokeWidth="2.5"
          />
          <text x="552" y="256" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="700" fill="#059669">
            Vab &gt; +200mV → 逻辑 1
          </text>
          <text x="660" y="314" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="700" fill="#059669">
            Vab &lt; -200mV → 逻辑 0
          </text>
        </svg>
      </div>

      <figcaption className="mt-2.5 text-xs text-[var(--text-50)]">
        参考 TI SLLA272《The RS-485 Design Guide》与 SLLA545《RS-485 Basics Series》重绘：Rb 为失效保护偏置电阻，用于在总线空闲时维持确定的正压差。
      </figcaption>
    </figure>
  );
}
