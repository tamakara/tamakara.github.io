import { useState } from 'react';

interface EnumStep {
  phase: string;
  deviceState: string;
  dir: 'h2d' | 'd2h' | 'both' | 'bus';
  action: string;
  detail: string;
}

const ENUM_STEPS: EnumStep[] = [
  {
    phase: '1. 物理接入与速度识别',
    deviceState: 'Attached → Powered',
    dir: 'd2h',
    action: 'VBUS 上电，设备拉高 D+ 或 D-（1.5 kΩ）',
    detail:
      '插头插入后 VBUS 首先供电。设备内部把 1.5 kΩ 上拉电阻接到 D+ 表示全速（12 Mbps，或支持高速的设备），接到 D- 表示低速（1.5 Mbps）；Hub 检测到电平变化立即报告主机。',
  },
  {
    phase: '2. 总线复位（Reset）',
    deviceState: 'Default（默认地址 0）',
    dir: 'bus',
    action: 'Host 拉低 D+ 与 D-（SE0）持续 ≥ 10 ms',
    detail:
      '主机发复位信号清零设备内部状态；若设备支持 USB 2.0 高速（480 Mbps），会在复位期间与主机交换 Chirp K/J 握手脉冲切入高速模式。复位结束后，设备临时使用地址 0 与端点 EP0 响应主机。',
  },
  {
    phase: '3. 试探读取设备描述符',
    deviceState: 'Default (Addr 0)',
    dir: 'both',
    action: 'GET_DESCRIPTOR (Device) → 返回前 8 / 18 字节',
    detail:
      '主机通过控制传输向地址 0 的 EP0 查询设备描述符，最关键的是先拿到 EP0 最大包长（bMaxPacketSize0）以及厂商号 VID、产品号 PID 与设备类代码。',
  },
  {
    phase: '4. 分配唯一总线地址',
    deviceState: 'Address（已分配独立地址）',
    dir: 'h2d',
    action: 'SET_ADDRESS (如 Addr = 3)',
    detail:
      '主机为新设备分配一个 1 ~ 127 之间尚未占用的唯一地址。从下一条指令起，设备不再响应地址 0，腾出地址 0 给后续插入的新设备。',
  },
  {
    phase: '5. 拉取完整描述符树',
    deviceState: 'Address (Addr 3)',
    dir: 'both',
    action: '读取 Configuration / Interface / Endpoint / String 描述符',
    detail:
      '主机向新地址发起多轮 GET_DESCRIPTOR 请求，一次性摸清该设备的供电需求、包含哪些功能接口（如 HID 键鼠、MSC U 盘、CDC 虚拟串口）以及每个端点的方向、类型和最大包长。',
  },
  {
    phase: '6. 匹配驱动并激活配置',
    deviceState: 'Configured（就绪）',
    dir: 'h2d',
    action: '加载 OS 驱动 → SET_CONFIGURATION (1)',
    detail:
      '操作系统根据设备类或 VID/PID 加载对应驱动程序，随后发送 SET_CONFIGURATION 激活目标配置。至此枚举完成，状态栏弹出“设备已准备就绪”！',
  },
  {
    phase: '7. 正常业务数据通信',
    deviceState: 'Configured（运行中）',
    dir: 'both',
    action: '主机周期发起 IN / OUT 令牌事务',
    detail:
      'USB 是严格的主机轮询协议：之后所有数据交换（哪怕是鼠标移动或键盘按键）都必须由主机主动下发 IN/OUT Token 令牌包，设备在对应时隙回复数据与 ACK/NAK。',
  },
];

export default function UsbEnumerationVisualizer() {
  const [step, setStep] = useState(0);
  const cur = ENUM_STEPS[step];

  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <h4 className="text-sm font-bold text-[var(--text-90)]">
            互动流程：USB 设备插入后的枚举全过程（Enumeration）
          </h4>
          <p className="text-xs text-[var(--text-50)] mt-0.5">
            步进追踪插上设备到系统识别就绪的 7 个阶段，观察设备状态机如何从 Powered 迁移至 Configured。
          </p>
        </div>

        <span className="rounded-lg border border-[var(--primary)]/35 bg-[var(--primary)]/10 px-2.5 py-1 font-mono text-xs font-semibold text-[var(--primary)]">
          步骤 {step + 1} / {ENUM_STEPS.length}
        </span>
      </div>

      {/* 顶部进度条 */}
      <div className="grid grid-cols-7 gap-1.5 mb-4">
        {ENUM_STEPS.map((s, idx) => (
          <button
            key={s.phase}
            type="button"
            onClick={() => setStep(idx)}
            title={s.phase}
            className={`h-2 rounded-full transition-all cursor-pointer ${
              idx === step
                ? 'bg-[var(--primary)]'
                : idx < step
                  ? 'bg-emerald-500/70'
                  : 'bg-[var(--line-divider)]'
            }`}
          />
        ))}
      </div>

      {/* 交互视图 */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center mb-4">
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3 text-center">
          <div className="text-xs font-bold text-[var(--text-90)]">主机 (USB Host)</div>
          <div className="mt-1.5 text-[11px] text-[var(--text-50)]">
            发起控制传输 / 轮询调度
          </div>
        </div>

        <div className="rounded-xl border border-[var(--primary)]/40 bg-[var(--card-bg)] p-3 text-center">
          <div className="text-[11px] font-bold text-[var(--primary)]">{cur.phase}</div>
          <div className="mt-1 font-mono text-[11px] text-[var(--text-90)]">
            {cur.dir === 'h2d' && '──▶ '}
            {cur.dir === 'd2h' && '◀── '}
            {cur.dir === 'both' && '◀─▶ '}
            {cur.dir === 'bus' && '⚡ '}
            {cur.action}
          </div>
        </div>

        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3 text-center">
          <div className="text-xs font-bold text-[var(--text-90)]">外设状态机</div>
          <div className="mt-1.5 inline-block rounded-lg bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
            {cur.deviceState}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] px-4 py-3 text-xs text-[var(--text-75)] leading-relaxed">
        {cur.detail}
      </div>

      <div className="mt-3 flex justify-end gap-2">
        <button
          type="button"
          disabled={step === 0}
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          className="rounded-lg border border-[var(--line-divider)] bg-[var(--card-bg)] px-3 py-1 text-xs text-[var(--text-75)] disabled:opacity-40 cursor-pointer"
        >
          上一步
        </button>
        <button
          type="button"
          disabled={step === ENUM_STEPS.length - 1}
          onClick={() => setStep((s) => Math.min(ENUM_STEPS.length - 1, s + 1))}
          className="rounded-lg bg-[var(--primary)] px-3 py-1 text-xs font-medium text-white disabled:opacity-40 cursor-pointer"
        >
          下一步
        </button>
      </div>
    </div>
  );
}
