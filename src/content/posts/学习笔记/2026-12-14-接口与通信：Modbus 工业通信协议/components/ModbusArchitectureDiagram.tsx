export default function ModbusArchitectureDiagram() {
  return (
    <figure className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5">
      <div className="mb-3">
        <div className="text-sm font-bold text-[var(--text-90)]">
          架构示意图：Modbus 通用 PDU 封装（RTU / ASCII / TCP）与四大数据区模型
        </div>
        <div className="text-xs text-[var(--text-50)] mt-0.5">
          核心 PDU（功能码 + 数据）完全与底层物理媒介无关，只需根据传输介质套上不同的 ADU 封装壳即可。
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3">
        <svg
          viewBox="0 0 760 338"
          className="w-full min-w-[640px] h-auto"
          role="img"
          aria-label="Modbus PDU 与 RTU ASCII TCP 封装关系及四大数据模型示意图"
        >
          {/* ====== 上半部分：PDU 与三种 ADU 封装 ====== */}
          <text x="18" y="22" fontSize="11.5" fontWeight="700" fill="var(--text-90)">
            1. 同一套核心 PDU，适配不同物理/传输层封装（ADU）
          </text>

          {/* 公共核心 PDU 高亮框 */}
          <rect
            x="248"
            y="34"
            width="308"
            height="148"
            rx="10"
            fill="var(--primary)"
            fillOpacity="0.06"
            stroke="var(--primary)"
            strokeOpacity="0.4"
            strokeDasharray="4 3"
          />
          <text x="402" y="51" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--primary)">
            协议数据单元 PDU（应用层完全一致，≤ 253 字节）
          </text>

          {/* 行 1：Modbus RTU */}
          <text x="18" y="84" fontSize="11" fontWeight="700" fill="var(--text-90)">
            Modbus RTU
          </text>
          <text x="18" y="98" fontSize="9.5" fill="var(--text-50)">
            串口 / 二进制
          </text>

          <rect x="132" y="64" width="108" height="34" rx="7" fill="rgba(245, 158, 11, 0.14)" stroke="#d97706" />
          <text x="186" y="85" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="monospace" fill="#b45309">
            Addr (1B)
          </text>

          <rect x="256" y="64" width="110" height="34" rx="7" fill="var(--primary)" fillOpacity="0.16" stroke="var(--primary)" />
          <text x="311" y="85" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="monospace" fill="var(--primary)">
            Func (1B)
          </text>

          <rect x="372" y="64" width="176" height="34" rx="7" fill="var(--btn-regular-bg)" stroke="var(--primary)" strokeOpacity="0.55" />
          <text x="460" y="85" textAnchor="middle" fontSize="10.5" fontWeight="600" fontFamily="monospace" fill="var(--text-90)">
            Data (0 ~ 252B)
          </text>

          <rect x="564" y="64" width="116" height="34" rx="7" fill="rgba(16, 185, 129, 0.14)" stroke="#10b981" />
          <text x="622" y="85" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="monospace" fill="#059669">
            CRC-16 (2B)
          </text>
          <text x="716" y="85" textAnchor="middle" fontSize="9.5" fill="var(--text-50)">
            T3.5 分帧
          </text>

          {/* 行 2：Modbus ASCII */}
          <text x="18" y="128" fontSize="11" fontWeight="700" fill="var(--text-90)">
            Modbus ASCII
          </text>
          <text x="18" y="142" fontSize="9.5" fill="var(--text-50)">
            串口 / 文本十六进制
          </text>

          <rect x="132" y="108" width="108" height="30" rx="7" fill="rgba(245, 158, 11, 0.1)" stroke="#d97706" strokeOpacity="0.7" />
          <text x="186" y="127" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#b45309">
            &apos;:&apos; + Addr(2c)
          </text>

          <rect x="256" y="108" width="292" height="30" rx="7" fill="var(--btn-regular-bg)" fillOpacity="0.6" stroke="var(--line-divider)" />
          <text x="402" y="127" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="var(--text-75)">
            Func + Data（每字节拆成 2 个 ASCII 字符）
          </text>

          <rect x="564" y="108" width="116" height="30" rx="7" fill="rgba(16, 185, 129, 0.1)" stroke="#10b981" strokeOpacity="0.7" />
          <text x="622" y="127" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#059669">
            LRC + CR/LF
          </text>

          {/* 行 3：Modbus TCP */}
          <text x="18" y="168" fontSize="11" fontWeight="700" fill="var(--text-90)">
            Modbus TCP
          </text>
          <text x="18" y="182" fontSize="9.5" fill="var(--text-50)">
            以太网 / 端口 502
          </text>

          <rect x="108" y="148" width="132" height="30" rx="7" fill="rgba(99, 102, 241, 0.16)" stroke="#6366f1" />
          <text x="174" y="167" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="monospace" fill="#4f46e5">
            MBAP Header (7B)
          </text>

          <rect x="256" y="148" width="110" height="30" rx="7" fill="var(--primary)" fillOpacity="0.16" stroke="var(--primary)" />
          <text x="311" y="167" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="monospace" fill="var(--primary)">
            Func (1B)
          </text>

          <rect x="372" y="148" width="176" height="30" rx="7" fill="var(--btn-regular-bg)" stroke="var(--primary)" strokeOpacity="0.55" />
          <text x="460" y="167" textAnchor="middle" fontSize="10.5" fontWeight="600" fontFamily="monospace" fill="var(--text-90)">
            Data (0 ~ 252B)
          </text>

          <rect x="564" y="148" width="176" height="30" rx="7" fill="transparent" stroke="var(--line-divider)" strokeDasharray="3 3" />
          <text x="652" y="167" textAnchor="middle" fontSize="9.5" fill="var(--text-50)">
            无 CRC（底层 TCP/以太网已校验）
          </text>

          {/* 分隔线 */}
          <line x1="18" y1="200" x2="742" y2="200" stroke="var(--line-divider)" strokeDasharray="4 4" />

          {/* ====== 下半部分：四大数据区模型 ====== */}
          <text x="18" y="222" fontSize="11.5" fontWeight="700" fill="var(--text-90)">
            2. 从站内部四大抽象数据区（按位宽与读写权限划分）
          </text>

          {[
            {
              x: 18,
              title: '线圈 (Coils)',
              bits: '1-bit · 可读可写',
              ref: '传统编号 0xxxx',
              fc: '读 0x01 / 写 0x05, 0x0F',
              ex: '继电器、开关输出',
              accent: '#10b981',
            },
            {
              x: 202,
              title: '离散输入 (DI)',
              bits: '1-bit · 只读',
              ref: '传统编号 1xxxx',
              fc: '读 0x02',
              ex: '按键、限位开关状态',
              accent: '#6366f1',
            },
            {
              x: 386,
              title: '输入寄存器 (IR)',
              bits: '16-bit · 只读',
              ref: '传统编号 3xxxx',
              fc: '读 0x04',
              ex: '温度、电压采样值',
              accent: '#0ea5e9',
            },
            {
              x: 570,
              title: '保持寄存器 (HR)',
              bits: '16-bit · 可读可写',
              ref: '传统编号 4xxxx',
              fc: '读 0x03 / 写 0x06, 0x10',
              ex: '配置参数、目标设定值',
              accent: '#d97706',
            },
          ].map((box) => (
            <g key={box.title}>
              <rect
                x={box.x}
                y="234"
                width="172"
                height="92"
                rx="10"
                fill="var(--btn-regular-bg)"
                fillOpacity="0.45"
                stroke={box.accent}
                strokeOpacity="0.55"
                strokeWidth="1.4"
              />
              <text x={box.x + 86} y="254" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-90)">
                {box.title}
              </text>
              <text x={box.x + 86} y="272" textAnchor="middle" fontSize="10" fontWeight="600" fill={box.accent}>
                {box.bits}
              </text>
              <text x={box.x + 86} y="289" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill="var(--text-75)">
                {box.fc}
              </text>
              <text x={box.x + 86} y="305" textAnchor="middle" fontSize="9.5" fill="var(--text-50)">
                {box.ref} · {box.ex}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <figcaption className="mt-2.5 text-xs text-[var(--text-50)]">
        参考 Modbus Organization《MODBUS Application Protocol Specification V1.1b3》重绘：Modbus 将物理设备抽象为 4 张独立的数据表，主站通过功能码直接按地址读写。
      </figcaption>
    </figure>
  );
}
