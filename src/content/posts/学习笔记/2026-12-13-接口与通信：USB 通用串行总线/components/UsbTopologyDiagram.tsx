export default function UsbTopologyDiagram() {
  return (
    <figure className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5">
      <div className="mb-3">
        <div className="text-sm font-bold text-[var(--text-90)]">
          架构示意图：USB 分层星型拓扑（左）与设备内部逻辑描述符树（右）
        </div>
        <div className="text-xs text-[var(--text-50)] mt-0.5">
          物理上呈以主机为根的树形星型连接（最多 127 个设备）；逻辑上通过“设备 → 配置 → 接口 → 端点”四层定位数据管道。
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3">
        <svg
          viewBox="0 0 760 288"
          className="w-full min-w-[640px] h-auto"
          role="img"
          aria-label="USB 分层星型物理拓扑与设备配置接口端点四层逻辑架构图"
        >
          {/* ====== 左侧：分层星型拓扑 ====== */}
          <text x="18" y="22" fontSize="11.5" fontWeight="700" fill="var(--text-90)">
            1. 物理层：分层星型拓扑（严格主从）
          </text>

          {/* Host / Root Hub */}
          <rect
            x="92"
            y="38"
            width="164"
            height="44"
            rx="10"
            fill="var(--primary)"
            fillOpacity="0.14"
            stroke="var(--primary)"
            strokeWidth="1.6"
          />
          <text x="174" y="57" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--primary)">
            Host + Root Hub
          </text>
          <text x="174" y="73" textAnchor="middle" fontSize="9.5" fill="var(--text-75)">
            唯一主机，统管全部调度
          </text>

          {/* 连线：Root Hub -> Function 1 & External Hub */}
          <line x1="138" y1="82" x2="82" y2="128" stroke="var(--text-50)" strokeWidth="1.6" />
          <line x1="210" y1="82" x2="254" y2="128" stroke="var(--text-50)" strokeWidth="1.6" />

          {/* 设备 1 */}
          <rect
            x="24"
            y="128"
            width="112"
            height="44"
            rx="9"
            fill="var(--btn-regular-bg)"
            fillOpacity="0.55"
            stroke="var(--line-divider)"
          />
          <text x="80" y="147" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text-90)">
            键盘 (HID)
          </text>
          <text x="80" y="162" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill="var(--text-50)">
            Addr: 1
          </text>

          {/* 外接 Hub */}
          <rect
            x="194"
            y="128"
            width="124"
            height="44"
            rx="9"
            fill="rgba(217, 119, 6, 0.1)"
            stroke="#d97706"
            strokeWidth="1.4"
          />
          <text x="256" y="147" textAnchor="middle" fontSize="11" fontWeight="700" fill="#d97706">
            USB Hub（集线器）
          </text>
          <text x="256" y="162" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill="var(--text-50)">
            Addr: 2（最多 7 层）
          </text>

          {/* Hub 下挂两个设备 */}
          <line x1="232" y1="172" x2="180" y2="216" stroke="var(--text-50)" strokeWidth="1.6" />
          <line x1="280" y1="172" x2="310" y2="216" stroke="var(--text-50)" strokeWidth="1.6" />

          <rect
            x="120"
            y="216"
            width="112"
            height="44"
            rx="9"
            fill="var(--btn-regular-bg)"
            fillOpacity="0.55"
            stroke="var(--line-divider)"
          />
          <text x="176" y="235" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text-90)">
            U 盘 (MSC)
          </text>
          <text x="176" y="250" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill="var(--text-50)">
            Addr: 3
          </text>

          <rect
            x="248"
            y="216"
            width="112"
            height="44"
            rx="9"
            fill="var(--btn-regular-bg)"
            fillOpacity="0.55"
            stroke="var(--line-divider)"
          />
          <text x="304" y="235" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text-90)">
            声卡 (Audio)
          </text>
          <text x="304" y="250" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill="var(--text-50)">
            Addr: 4
          </text>

          {/* 中间分隔虚线 */}
          <line x1="382" y1="16" x2="382" y2="274" stroke="var(--line-divider)" strokeDasharray="4 4" />

          {/* ====== 右侧：单个设备内部的四层逻辑结构 ====== */}
          <text x="402" y="22" fontSize="11.5" fontWeight="700" fill="var(--text-90)">
            2. 逻辑层：单个 USB 设备的描述符嵌套模型
          </text>

          {/* Device 外框 */}
          <rect
            x="402"
            y="38"
            width="340"
            height="228"
            rx="12"
            fill="var(--btn-regular-bg)"
            fillOpacity="0.35"
            stroke="var(--primary)"
            strokeWidth="1.5"
          />
          <text x="416" y="58" fontSize="11" fontWeight="700" fill="var(--primary)">
            Device（设备：VID / PID，必含控制端点 EP0）
          </text>

          {/* Configuration 框 */}
          <rect
            x="416"
            y="68"
            width="312"
            height="184"
            rx="10"
            fill="var(--card-bg)"
            stroke="var(--line-divider)"
            strokeWidth="1.3"
          />
          <text x="430" y="87" fontSize="10.5" fontWeight="700" fill="var(--text-90)">
            Configuration（配置：供电模式、最大电流，同时仅激活 1 个）
          </text>

          {/* Interface 0 */}
          <rect
            x="430"
            y="98"
            width="284"
            height="68"
            rx="8"
            fill="rgba(16, 185, 129, 0.08)"
            stroke="#10b981"
            strokeOpacity="0.5"
          />
          <text x="442" y="116" fontSize="10.5" fontWeight="700" fill="#059669">
            Interface 0（功能接口，如：大容量存储 / 虚拟串口）
          </text>
          <rect x="442" y="125" width="124" height="30" rx="6" fill="var(--card-bg)" stroke="#10b981" strokeOpacity="0.6" />
          <text x="504" y="144" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="600" fill="var(--text-90)">
            EP1 IN (设备→主)
          </text>
          <rect x="578" y="125" width="124" height="30" rx="6" fill="var(--card-bg)" stroke="#10b981" strokeOpacity="0.6" />
          <text x="640" y="144" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="600" fill="var(--text-90)">
            EP1 OUT (主→设备)
          </text>

          {/* Interface 1 */}
          <rect
            x="430"
            y="174"
            width="284"
            height="68"
            rx="8"
            fill="rgba(99, 102, 241, 0.08)"
            stroke="var(--primary)"
            strokeOpacity="0.45"
          />
          <text x="442" y="192" fontSize="10.5" fontWeight="700" fill="var(--primary)">
            Interface 1（复合设备可共存多个独立功能接口）
          </text>
          <rect x="442" y="201" width="144" height="30" rx="6" fill="var(--card-bg)" stroke="var(--primary)" strokeOpacity="0.55" />
          <text x="514" y="220" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="600" fill="var(--text-90)">
            EP2 IN (中断状态上报)
          </text>
          <rect x="598" y="201" width="104" height="30" rx="6" fill="var(--btn-regular-bg)" stroke="var(--line-divider)" />
          <text x="650" y="220" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="var(--text-75)">
            EP0 (双向控制)
          </text>
        </svg>
      </div>

      <figcaption className="mt-2.5 text-xs text-[var(--text-50)]">
        参考 USB-IF《Universal Serial Bus Specification Revision 2.0》第 4、9 章重绘：同一台物理设备可通过多个 Interface 同时向操作系统呈现多种功能（例如耳机附带按键控制）。
      </figcaption>
    </figure>
  );
}
