export default function UartArchitectureDiagram() {
  return (
    <figure className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5">
      <div className="mb-3">
        <div className="text-sm font-bold text-[var(--text-90)]">
          结构示意图：UART / USART 双端连接与并/串转换路径
        </div>
        <div className="text-xs text-[var(--text-50)] mt-0.5">
          异步模式（UART）仅需 TX / RX / GND；若使用 USART 同步模式，则额外增加一根共享时钟线 SCLK（CK）。
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3">
        <svg
          viewBox="0 0 760 282"
          className="w-full min-w-[620px] h-auto"
          role="img"
          aria-label="UART 与 USART 双端交叉连接及可选同步时钟线示意图"
        >
          <defs>
            <marker
              id="uart-arrow-primary"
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
              id="uart-arrow-emerald"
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
              id="uart-arrow-amber"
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
              id="uart-arrow-muted"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5.5"
              markerHeight="5.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--text-50)" />
            </marker>
          </defs>

          {/* 设备 A 外框 */}
          <rect
            x="16"
            y="20"
            width="210"
            height="208"
            rx="14"
            fill="var(--btn-regular-bg)"
            fillOpacity="0.4"
            stroke="var(--line-divider)"
            strokeWidth="1.5"
          />
          <text x="32" y="44" fontSize="13" fontWeight="700" fill="var(--text-90)">
            设备 A（UART / USART）
          </text>

          {/* 设备 A 内部模块 */}
          <rect
            x="30"
            y="60"
            width="76"
            height="46"
            rx="8"
            fill="var(--card-bg)"
            stroke="var(--line-divider)"
          />
          <text x="68" y="80" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text-90)">
            并行数据
          </text>
          <text x="68" y="96" textAnchor="middle" fontSize="10" fill="var(--text-50)">
            8-bit 总线
          </text>

          <line
            x1="106"
            y1="83"
            x2="128"
            y2="83"
            stroke="var(--text-50)"
            strokeWidth="1.5"
            markerEnd="url(#uart-arrow-muted)"
          />

          <rect
            x="130"
            y="60"
            width="82"
            height="46"
            rx="8"
            fill="var(--card-bg)"
            stroke="var(--primary)"
            strokeOpacity="0.6"
          />
          <text x="171" y="80" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--primary)">
            发送移位器
          </text>
          <text x="171" y="96" textAnchor="middle" fontSize="10" fill="var(--text-50)">
            并 → 串 (TX)
          </text>

          <rect
            x="30"
            y="122"
            width="76"
            height="46"
            rx="8"
            fill="var(--card-bg)"
            stroke="var(--line-divider)"
          />
          <text x="68" y="142" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text-90)">
            并行数据
          </text>
          <text x="68" y="158" textAnchor="middle" fontSize="10" fill="var(--text-50)">
            接收缓冲
          </text>

          <line
            x1="130"
            y1="145"
            x2="108"
            y2="145"
            stroke="var(--text-50)"
            strokeWidth="1.5"
            markerEnd="url(#uart-arrow-muted)"
          />

          <rect
            x="130"
            y="122"
            width="82"
            height="46"
            rx="8"
            fill="var(--card-bg)"
            stroke="#10b981"
            strokeOpacity="0.6"
          />
          <text x="171" y="142" textAnchor="middle" fontSize="11" fontWeight="600" fill="#10b981">
            接收移位器
          </text>
          <text x="171" y="158" textAnchor="middle" fontSize="10" fill="var(--text-50)">
            串 → 并 (RX)
          </text>

          <rect
            x="30"
            y="182"
            width="182"
            height="32"
            rx="7"
            fill="var(--card-bg)"
            stroke="#d97706"
            strokeOpacity="0.45"
            strokeDasharray="3 2"
          />
          <text x="121" y="202" textAnchor="middle" fontSize="10.5" fill="var(--text-75)">
            波特率发生器 / 时钟源 A
          </text>

          {/* 设备 B 外框 */}
          <rect
            x="534"
            y="20"
            width="210"
            height="208"
            rx="14"
            fill="var(--btn-regular-bg)"
            fillOpacity="0.4"
            stroke="var(--line-divider)"
            strokeWidth="1.5"
          />
          <text x="550" y="44" fontSize="13" fontWeight="700" fill="var(--text-90)">
            设备 B（UART / USART）
          </text>

          {/* 设备 B 内部模块 */}
          <rect
            x="548"
            y="60"
            width="82"
            height="46"
            rx="8"
            fill="var(--card-bg)"
            stroke="var(--primary)"
            strokeOpacity="0.6"
          />
          <text x="589" y="80" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--primary)">
            接收移位器
          </text>
          <text x="589" y="96" textAnchor="middle" fontSize="10" fill="var(--text-50)">
            串 → 并 (RX)
          </text>

          <line
            x1="630"
            y1="83"
            x2="652"
            y2="83"
            stroke="var(--text-50)"
            strokeWidth="1.5"
            markerEnd="url(#uart-arrow-muted)"
          />

          <rect
            x="654"
            y="60"
            width="76"
            height="46"
            rx="8"
            fill="var(--card-bg)"
            stroke="var(--line-divider)"
          />
          <text x="692" y="80" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text-90)">
            并行数据
          </text>
          <text x="692" y="96" textAnchor="middle" fontSize="10" fill="var(--text-50)">
            接收缓冲
          </text>

          <rect
            x="548"
            y="122"
            width="82"
            height="46"
            rx="8"
            fill="var(--card-bg)"
            stroke="#10b981"
            strokeOpacity="0.6"
          />
          <text x="589" y="142" textAnchor="middle" fontSize="11" fontWeight="600" fill="#10b981">
            发送移位器
          </text>
          <text x="589" y="158" textAnchor="middle" fontSize="10" fill="var(--text-50)">
            并 → 串 (TX)
          </text>

          <line
            x1="654"
            y1="145"
            x2="632"
            y2="145"
            stroke="var(--text-50)"
            strokeWidth="1.5"
            markerEnd="url(#uart-arrow-muted)"
          />

          <rect
            x="654"
            y="122"
            width="76"
            height="46"
            rx="8"
            fill="var(--card-bg)"
            stroke="var(--line-divider)"
          />
          <text x="692" y="142" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text-90)">
            并行数据
          </text>
          <text x="692" y="158" textAnchor="middle" fontSize="10" fill="var(--text-50)">
            8-bit 总线
          </text>

          <rect
            x="548"
            y="182"
            width="182"
            height="32"
            rx="7"
            fill="var(--card-bg)"
            stroke="#d97706"
            strokeOpacity="0.45"
            strokeDasharray="3 2"
          />
          <text x="639" y="202" textAnchor="middle" fontSize="10.5" fill="var(--text-75)">
            波特率发生器 / 时钟输入 B
          </text>

          {/* 中间连线：TX -> RX (A to B) */}
          <line
            x1="226"
            y1="83"
            x2="532"
            y2="83"
            stroke="var(--primary)"
            strokeWidth="2.2"
            markerEnd="url(#uart-arrow-primary)"
          />
          <rect x="306" y="64" width="148" height="20" rx="6" fill="var(--card-bg)" />
          <text x="380" y="78" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--primary)">
            TX (A) ──▶ RX (B)
          </text>

          {/* 中间物理层标注虚线框 */}
          <rect
            x="284"
            y="94"
            width="192"
            height="26"
            rx="7"
            fill="var(--btn-regular-bg)"
            fillOpacity="0.65"
            stroke="var(--line-divider)"
            strokeDasharray="3 3"
          />
          <text x="380" y="111" textAnchor="middle" fontSize="10.5" fill="var(--text-75)">
            物理层可选：TTL / RS-232 / RS-485
          </text>

          {/* 中间连线：RX <- TX (B to A) */}
          <line
            x1="534"
            y1="145"
            x2="228"
            y2="145"
            stroke="#10b981"
            strokeWidth="2.2"
            markerEnd="url(#uart-arrow-emerald)"
          />
          <rect x="306" y="126" width="148" height="20" rx="6" fill="var(--card-bg)" />
          <text x="380" y="140" textAnchor="middle" fontSize="11" fontWeight="600" fill="#10b981">
            RX (A) ◀── TX (B)
          </text>

          {/* 可选时钟线：SCLK / CK (仅 USART 同步模式) */}
          <line
            x1="226"
            y1="198"
            x2="532"
            y2="198"
            stroke="#d97706"
            strokeWidth="2"
            strokeDasharray="6 4"
            markerEnd="url(#uart-arrow-amber)"
          />
          <rect x="268" y="179" width="224" height="20" rx="6" fill="var(--card-bg)" />
          <text x="380" y="193" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#d97706">
            SCLK / CK（可选，仅 USART 同步模式）
          </text>

          {/* 共地线 GND */}
          <line
            x1="120"
            y1="228"
            x2="120"
            y2="256"
            stroke="var(--text-50)"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <line
            x1="640"
            y1="228"
            x2="640"
            y2="256"
            stroke="var(--text-50)"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <line
            x1="120"
            y1="256"
            x2="640"
            y2="256"
            stroke="var(--text-50)"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <rect x="275" y="245" width="210" height="22" rx="6" fill="var(--card-bg)" />
          <text x="380" y="260" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text-75)">
            GND 公共参考地（必连，否则电平漂移）
          </text>
        </svg>
      </div>

      <figcaption className="mt-2.5 text-xs text-[var(--text-50)]">
        参考 Analog Devices《UART: A Hardware Communication Protocol》与 STMicroelectronics RM0351 USART 框图重绘：UART 仅工作在无时钟异步模式，而 USART 可额外引出 SCLK（CK）进入同步模式。
      </figcaption>
    </figure>
  );
}
