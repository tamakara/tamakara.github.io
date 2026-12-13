export default function I2cBusTopologyDiagram() {
  return (
    <figure className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5">
      <div className="mb-3">
        <div className="text-sm font-bold text-[var(--text-90)]">
          结构示意图：I²C 双线多从机拓扑与开漏上拉（Wired-AND）
        </div>
        <div className="text-xs text-[var(--text-50)] mt-0.5">
          所有设备共享 SDA 与 SCL，引脚均为开漏输出（只能拉低或释放高阻），空闲高电平完全由外部上拉电阻 Rp 提供。
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3">
        <svg
          viewBox="0 0 760 276"
          className="w-full min-w-[620px] h-auto"
          role="img"
          aria-label="I2C 总线开漏输出与上拉电阻拓扑示意图"
        >
          {/* VCC 电源轨 */}
          <line x1="28" y1="26" x2="210" y2="26" stroke="#ef4444" strokeWidth="2.2" />
          <text x="34" y="20" fontSize="11" fontWeight="700" fontFamily="monospace" fill="#ef4444">
            VCC (3.3V / 5V)
          </text>

          {/* 上拉电阻 Rp1 (连到 SCL) */}
          <line x1="94" y1="26" x2="94" y2="42" stroke="#ef4444" strokeWidth="1.8" />
          <rect
            x="84"
            y="42"
            width="20"
            height="34"
            rx="4"
            fill="var(--card-bg)"
            stroke="#ef4444"
            strokeWidth="1.6"
          />
          <text x="64" y="63" fontSize="10.5" fontFamily="monospace" fontWeight="700" fill="#ef4444">
            Rp
          </text>
          <line x1="94" y1="76" x2="94" y2="96" stroke="var(--primary)" strokeWidth="1.8" />
          <circle cx="94" cy="96" r="3.5" fill="var(--primary)" />

          {/* 上拉电阻 Rp2 (连到 SDA) */}
          <line x1="164" y1="26" x2="164" y2="42" stroke="#ef4444" strokeWidth="1.8" />
          <rect
            x="154"
            y="42"
            width="20"
            height="34"
            rx="4"
            fill="var(--card-bg)"
            stroke="#ef4444"
            strokeWidth="1.6"
          />
          <text x="180" y="63" fontSize="10.5" fontFamily="monospace" fontWeight="700" fill="#ef4444">
            Rp
          </text>
          <line x1="164" y1="76" x2="164" y2="132" stroke="#10b981" strokeWidth="1.8" />
          <circle cx="164" cy="132" r="3.5" fill="#10b981" />

          {/* 上拉阻值提示 */}
          <rect
            x="224"
            y="34"
            width="255"
            height="42"
            rx="8"
            fill="var(--btn-regular-bg)"
            fillOpacity="0.6"
            stroke="var(--line-divider)"
            strokeDasharray="3 3"
          />
          <text x="236" y="52" fontSize="10.5" fontWeight="600" fill="var(--text-90)">
            典型上拉电阻 Rp：2.2 kΩ ~ 10 kΩ
          </text>
          <text x="236" y="68" fontSize="10" fill="var(--text-50)">
            阻值越小上升沿越陡（支持高速），但拉低功耗越大
          </text>

          {/* 总线主干：SCL & SDA */}
          <line x1="28" y1="96" x2="732" y2="96" stroke="var(--primary)" strokeWidth="2.4" />
          <text x="34" y="90" fontSize="11.5" fontWeight="700" fontFamily="monospace" fill="var(--primary)">
            SCL（串行时钟线）
          </text>

          <line x1="28" y1="132" x2="732" y2="132" stroke="#10b981" strokeWidth="2.4" />
          <text x="34" y="126" fontSize="11.5" fontWeight="700" fontFamily="monospace" fill="#10b981">
            SDA（双向数据线）
          </text>

          {/* 节点 1：主设备 */}
          <g>
            <line x1="120" y1="96" x2="120" y2="168" stroke="var(--primary)" strokeWidth="1.6" />
            <circle cx="120" cy="96" r="3.5" fill="var(--primary)" />
            <line x1="176" y1="132" x2="176" y2="168" stroke="#10b981" strokeWidth="1.6" />
            <circle cx="176" cy="132" r="3.5" fill="#10b981" />

            <rect
              x="72"
              y="168"
              width="148"
              height="86"
              rx="12"
              fill="var(--btn-regular-bg)"
              fillOpacity="0.55"
              stroke="var(--primary)"
              strokeWidth="1.6"
            />
            <text x="146" y="191" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-90)">
              主机 (Controller)
            </text>
            <text x="146" y="210" textAnchor="middle" fontSize="10" fill="var(--text-75)">
              发起 START / STOP
            </text>
            <text x="146" y="226" textAnchor="middle" fontSize="10" fill="var(--text-50)">
              输出 SCL 时钟与寻址
            </text>
            <text x="146" y="243" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill="var(--primary)">
              Open-Drain 输出级
            </text>
          </g>

          {/* 节点 2：从机 1 */}
          <g>
            <line x1="300" y1="96" x2="300" y2="168" stroke="var(--primary)" strokeWidth="1.6" />
            <circle cx="300" cy="96" r="3.5" fill="var(--primary)" />
            <line x1="354" y1="132" x2="354" y2="168" stroke="#10b981" strokeWidth="1.6" />
            <circle cx="354" cy="132" r="3.5" fill="#10b981" />

            <rect
              x="258"
              y="168"
              width="136"
              height="86"
              rx="12"
              fill="var(--card-bg)"
              stroke="var(--line-divider)"
              strokeWidth="1.5"
            />
            <text x="326" y="191" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-90)">
              从机 A
            </text>
            <text x="326" y="211" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fontWeight="600" fill="#10b981">
              Addr: 0x50
            </text>
            <text x="326" y="230" textAnchor="middle" fontSize="10" fill="var(--text-50)">
              例如：EEPROM 存储器
            </text>
            <text x="326" y="245" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill="var(--text-50)">
              Open-Drain
            </text>
          </g>

          {/* 节点 3：从机 2 */}
          <g>
            <line x1="472" y1="96" x2="472" y2="168" stroke="var(--primary)" strokeWidth="1.6" />
            <circle cx="472" cy="96" r="3.5" fill="var(--primary)" />
            <line x1="526" y1="132" x2="526" y2="168" stroke="#10b981" strokeWidth="1.6" />
            <circle cx="526" cy="132" r="3.5" fill="#10b981" />

            <rect
              x="430"
              y="168"
              width="136"
              height="86"
              rx="12"
              fill="var(--card-bg)"
              stroke="var(--line-divider)"
              strokeWidth="1.5"
            />
            <text x="498" y="191" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-90)">
              从机 B
            </text>
            <text x="498" y="211" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fontWeight="600" fill="#10b981">
              Addr: 0x68
            </text>
            <text x="498" y="230" textAnchor="middle" fontSize="10" fill="var(--text-50)">
              例如：姿态 / RTC 芯片
            </text>
            <text x="498" y="245" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill="var(--text-50)">
              Open-Drain
            </text>
          </g>

          {/* 节点 4：从机 3 */}
          <g>
            <line x1="634" y1="96" x2="634" y2="168" stroke="var(--primary)" strokeWidth="1.6" />
            <circle cx="634" cy="96" r="3.5" fill="var(--primary)" />
            <line x1="686" y1="132" x2="686" y2="168" stroke="#10b981" strokeWidth="1.6" />
            <circle cx="686" cy="132" r="3.5" fill="#10b981" />

            <rect
              x="596"
              y="168"
              width="136"
              height="86"
              rx="12"
              fill="var(--card-bg)"
              stroke="var(--line-divider)"
              strokeWidth="1.5"
            />
            <text x="664" y="191" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-90)">
              从机 C
            </text>
            <text x="664" y="211" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fontWeight="600" fill="#10b981">
              Addr: 0x3C
            </text>
            <text x="664" y="230" textAnchor="middle" fontSize="10" fill="var(--text-50)">
              例如：OLED 显示屏
            </text>
            <text x="664" y="245" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill="var(--text-50)">
              Open-Drain
            </text>
          </g>
        </svg>
      </div>

      <figcaption className="mt-2.5 text-xs text-[var(--text-50)]">
        参考 NXP UM10204 与 TI SLVA704 重绘：开漏结构使任意设备拉低即可把总线拉成低电平（线与），既杜绝了推挽短路风险，也是多主机仲裁与时钟延展的硬件基础。
      </figcaption>
    </figure>
  );
}
