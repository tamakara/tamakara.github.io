export default function SpiTopologyDiagram() {
  return (
    <figure className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5">
      <div className="mb-3">
        <div className="text-sm font-bold text-[var(--text-90)]">
          结构示意图：SPI 四线独立片选拓扑与全双工移位环路
        </div>
        <div className="text-xs text-[var(--text-50)] mt-0.5">
          所有从机共享 SCLK、MOSI 与 MISO，主机通过独立拉低对应的 CS（片选）引脚选中唯一目标从机进行数据交换。
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3">
        <svg
          viewBox="0 0 760 278"
          className="w-full min-w-[620px] h-auto"
          role="img"
          aria-label="SPI 主从四线独立片选拓扑与移位寄存器环路图"
        >
          <defs>
            <marker
              id="spi-arrow-primary"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--primary)" />
            </marker>
            <marker
              id="spi-arrow-emerald"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#10b981" />
            </marker>
            <marker
              id="spi-arrow-amber"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#d97706" />
            </marker>
            <marker
              id="spi-arrow-rose"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5.5"
              markerHeight="5.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#e11d48" />
            </marker>
          </defs>

          {/* 主机外框 */}
          <rect
            x="20"
            y="24"
            width="210"
            height="226"
            rx="14"
            fill="var(--btn-regular-bg)"
            fillOpacity="0.45"
            stroke="var(--primary)"
            strokeWidth="1.6"
          />
          <text x="125" y="48" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text-90)">
            SPI 主机 (Controller)
          </text>

          {/* 主机内部：时钟发生器 + 移位寄存器 */}
          <rect
            x="38"
            y="64"
            width="174"
            height="36"
            rx="8"
            fill="var(--card-bg)"
            stroke="#d97706"
            strokeOpacity="0.6"
          />
          <text x="125" y="86" textAnchor="middle" fontSize="11" fontWeight="600" fill="#d97706">
            时钟发生器 (SCLK)
          </text>

          <rect
            x="38"
            y="112"
            width="174"
            height="58"
            rx="8"
            fill="var(--card-bg)"
            stroke="var(--primary)"
            strokeOpacity="0.6"
          />
          <text x="125" y="133" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-90)">
            8-bit 移位寄存器
          </text>
          <text x="125" y="151" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="var(--text-50)">
            [b7 b6 b5 b4 b3 b2 b1 b0]
          </text>
          <text x="125" y="164" textAnchor="middle" fontSize="9.5" fill="var(--primary)">
            每 1 时钟：移出 1 bit，移入 1 bit
          </text>

          <rect
            x="38"
            y="184"
            width="174"
            height="48"
            rx="8"
            fill="var(--card-bg)"
            stroke="#e11d48"
            strokeOpacity="0.5"
          />
          <text x="125" y="204" textAnchor="middle" fontSize="11" fontWeight="600" fill="#e11d48">
            片选输出 (CS / SS)
          </text>
          <text x="125" y="221" textAnchor="middle" fontSize="9.5" fill="var(--text-50)">
            低电平有效，每次仅拉低 1 路
          </text>

          {/* 公共总线线条 */}
          {/* SCLK */}
          <line
            x1="230"
            y1="82"
            x2="516"
            y2="82"
            stroke="#d97706"
            strokeWidth="2.1"
            markerEnd="url(#spi-arrow-amber)"
          />
          <text x="355" y="75" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="monospace" fill="#d97706">
            SCLK（主机输出时钟）
          </text>
          <line x1="472" y1="82" x2="472" y2="178" stroke="#d97706" strokeWidth="1.6" />
          <circle cx="472" cy="82" r="3.5" fill="#d97706" />
          <line
            x1="472"
            y1="178"
            x2="516"
            y2="178"
            stroke="#d97706"
            strokeWidth="1.6"
            markerEnd="url(#spi-arrow-amber)"
          />

          {/* MOSI */}
          <line
            x1="230"
            y1="126"
            x2="516"
            y2="126"
            stroke="var(--primary)"
            strokeWidth="2.1"
            markerEnd="url(#spi-arrow-primary)"
          />
          <text x="355" y="119" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="monospace" fill="var(--primary)">
            MOSI / PICO（主出从入）
          </text>
          <line x1="456" y1="126" x2="456" y2="202" stroke="var(--primary)" strokeWidth="1.6" />
          <circle cx="456" cy="126" r="3.5" fill="var(--primary)" />
          <line
            x1="456"
            y1="202"
            x2="516"
            y2="202"
            stroke="var(--primary)"
            strokeWidth="1.6"
            markerEnd="url(#spi-arrow-primary)"
          />

          {/* MISO */}
          <line
            x1="518"
            y1="154"
            x2="232"
            y2="154"
            stroke="#10b981"
            strokeWidth="2.1"
            markerEnd="url(#spi-arrow-emerald)"
          />
          <text x="355" y="147" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="monospace" fill="#10b981">
            MISO / POCI（主入从出）
          </text>
          <line x1="518" y1="226" x2="440" y2="226" stroke="#10b981" strokeWidth="1.6" />
          <line x1="440" y1="226" x2="440" y2="154" stroke="#10b981" strokeWidth="1.6" />
          <circle cx="440" cy="154" r="3.5" fill="#10b981" />

          {/* CS1 -> 从机 1 */}
          <line x1="230" y1="196" x2="404" y2="196" stroke="#e11d48" strokeWidth="1.7" />
          <line x1="404" y1="196" x2="404" y2="104" stroke="#e11d48" strokeWidth="1.7" />
          <line
            x1="404"
            y1="104"
            x2="516"
            y2="104"
            stroke="#e11d48"
            strokeWidth="1.7"
            markerEnd="url(#spi-arrow-rose)"
          />
          <text x="308" y="191" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="monospace" fill="#e11d48">
            CS1 = 0（选中）
          </text>

          {/* CS2 -> 从机 2 */}
          <line
            x1="230"
            y1="246"
            x2="516"
            y2="246"
            stroke="#e11d48"
            strokeWidth="1.5"
            strokeDasharray="5 3"
            markerEnd="url(#spi-arrow-rose)"
          />
          <text x="342" y="240" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="var(--text-50)">
            CS2 = 1（未选中，MISO 呈高阻态）
          </text>

          {/* 从机 1（选中） */}
          <rect
            x="520"
            y="38"
            width="216"
            height="122"
            rx="14"
            fill="var(--btn-regular-bg)"
            fillOpacity="0.45"
            stroke="var(--primary)"
            strokeWidth="1.6"
          />
          <text x="628" y="61" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text-90)">
            从机 1（已选中：CS1 = 0）
          </text>
          <rect
            x="540"
            y="74"
            width="176"
            height="54"
            rx="8"
            fill="var(--card-bg)"
            stroke="var(--line-divider)"
          />
          <text x="628" y="96" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text-90)">
            8-bit 移位寄存器
          </text>
          <text x="628" y="114" textAnchor="middle" fontSize="9.5" fill="var(--text-50)">
            与主机寄存器首尾相连成 16-bit 环
          </text>
          <text x="628" y="146" textAnchor="middle" fontSize="9.5" fill="var(--primary)">
            例如：SPI NOR Flash / LCD 屏
          </text>

          {/* 从机 2（未选中） */}
          <rect
            x="520"
            y="172"
            width="216"
            height="86"
            rx="14"
            fill="var(--card-bg)"
            stroke="var(--line-divider)"
            strokeDasharray="4 3"
          />
          <text x="628" y="198" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-75)">
            从机 2（未选中：CS2 = 1）
          </text>
          <text x="628" y="220" textAnchor="middle" fontSize="10" fill="var(--text-50)">
            忽略 SCLK / MOSI，释放 MISO 高阻
          </text>
          <text x="628" y="241" textAnchor="middle" fontSize="9.5" fill="var(--text-50)">
            例如：高速 ADC / 无线收发模块
          </text>
        </svg>
      </div>

      <figcaption className="mt-2.5 text-xs text-[var(--text-50)]">
        参考 Analog Devices《Introduction to SPI Interface》与 TI SBOA621 重绘：SPI 采用推挽驱动，因此速率极高，但每新增一个从机通常需要多占一根独立片选线（或改用菊花链级联）。
      </figcaption>
    </figure>
  );
}
