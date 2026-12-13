import { useState } from 'react';

type Direction = 'write' | 'read';

interface FrameSegment {
  id: string;
  label: string;
  bits: string;
  owner: 'master' | 'slave';
  kind: 'ctrl' | 'addr' | 'rw' | 'ack' | 'data';
  explain: string;
}

const SLAVE_ADDRS = [
  { hex: '0x50', bin: '1010000', name: 'EEPROM (0x50)' },
  { hex: '0x68', bin: '1101000', name: '传感器 (0x68)' },
  { hex: '0x3C', bin: '0111100', name: '显示屏 (0x3C)' },
];

export default function I2cTransactionVisualizer() {
  const [dir, setDir] = useState<Direction>('write');
  const [addrIdx, setAddrIdx] = useState<number>(0);
  const [addrAck, setAddrAck] = useState<boolean>(true);
  const [selectedId, setSelectedId] = useState<string>('start');

  const target = SLAVE_ADDRS[addrIdx];
  const rwBit = dir === 'write' ? '0' : '1';
  const addrByteHex = `0x${(((parseInt(target.hex, 16) << 1) | (dir === 'write' ? 0 : 1)) & 0xff)
    .toString(16)
    .toUpperCase()
    .padStart(2, '0')}`;

  const segments: FrameSegment[] = addrAck
    ? [
        {
          id: 'start',
          label: 'S',
          bits: 'START',
          owner: 'master',
          kind: 'ctrl',
          explain: '起始条件（START）：SCL 为高电平时，主机将 SDA 由高拉低，宣告占用总线。',
        },
        {
          id: 'addr',
          label: `Addr ${target.hex}`,
          bits: target.bin,
          owner: 'master',
          kind: 'addr',
          explain: `7 位从机地址（MSB 先行）：主机广播 ${target.hex}（0b${target.bin}），总线上所有从机同步比对地址。`,
        },
        {
          id: 'rw',
          label: dir === 'write' ? 'W (0)' : 'R (1)',
          bits: rwBit,
          owner: 'master',
          kind: 'rw',
          explain:
            dir === 'write'
              ? `读写方向位 R/W = 0（写）：与 7 位地址合并成首字节 ${addrByteHex}，告知从机接下来主机要写数据。`
              : `读写方向位 R/W = 1（读）：与 7 位地址合并成首字节 ${addrByteHex}，告知从机接下来由从机发数据。`,
        },
        {
          id: 'ack1',
          label: 'ACK (0)',
          bits: '0',
          owner: 'slave',
          kind: 'ack',
          explain: `地址应答：地址匹配的从机 ${target.hex} 在第 9 个时钟周期主动拉低 SDA（逻辑 0），回复“我在，准备好了”。`,
        },
        {
          id: 'data',
          label: 'Data 0xA5',
          bits: '10100101',
          owner: dir === 'write' ? 'master' : 'slave',
          kind: 'data',
          explain:
            dir === 'write'
              ? '数据字节（MSB 先行）：主机逐位把 0xA5 放到 SDA 上，从机在每个 SCL 高电平期间采样锁存。'
              : '数据字节（MSB 先行）：从机接管 SDA 发送 0xA5，主机持续提供 SCL 时钟并在高电平期间读取。',
        },
        {
          id: 'ack2',
          label: dir === 'write' ? 'ACK (0)' : 'NACK (1)',
          bits: dir === 'write' ? '0' : '1',
          owner: dir === 'write' ? 'slave' : 'master',
          kind: 'ack',
          explain:
            dir === 'write'
              ? '数据应答：从机成功收到字节后拉低 SDA 回复 ACK，主机可继续发下一字节或结束通信。'
              : '主机读完最后一个字节时，故意保持 SDA 高电平发送 NACK（1），通知从机“别再发了，准备结束”。',
        },
        {
          id: 'stop',
          label: 'P',
          bits: 'STOP',
          owner: 'master',
          kind: 'ctrl',
          explain: '停止条件（STOP）：SCL 为高电平时，主机释放 SDA 使其由低跳高，释放总线恢复空闲。',
        },
      ]
    : [
        {
          id: 'start',
          label: 'S',
          bits: 'START',
          owner: 'master',
          kind: 'ctrl',
          explain: '起始条件（START）：SCL 为高电平时，主机将 SDA 由高拉低。',
        },
        {
          id: 'addr',
          label: `Addr ${target.hex}`,
          bits: target.bin,
          owner: 'master',
          kind: 'addr',
          explain: `7 位从机地址（MSB 先行）：主机呼叫 ${target.hex}，但总线上没有对应设备应答。`,
        },
        {
          id: 'rw',
          label: dir === 'write' ? 'W (0)' : 'R (1)',
          bits: rwBit,
          owner: 'master',
          kind: 'rw',
          explain: `读写位 R/W = ${rwBit}，地址帧字节为 ${addrByteHex}。`,
        },
        {
          id: 'ack1',
          label: 'NACK (1)',
          bits: '1',
          owner: 'slave',
          kind: 'ack',
          explain: '无应答（NACK）：第 9 个时钟周期无人拉低 SDA，上拉电阻将其维持在高电平（1），说明从机掉线、地址错误或正忙。',
        },
        {
          id: 'stop',
          label: 'P',
          bits: 'STOP',
          owner: 'master',
          kind: 'ctrl',
          explain: '主机检测到地址 NACK 后，立即发出 STOP 条件终止本次事务（也可发 Repeated START 重试）。',
        },
      ];

  const active = segments.find((s) => s.id === selectedId) ?? segments[0];

  const badgeStyle = (seg: FrameSegment, isSelected: boolean) => {
    const base = isSelected ? 'ring-2 ring-[var(--primary)] scale-[1.02]' : 'opacity-90 hover:opacity-100';
    switch (seg.kind) {
      case 'ctrl':
        return `${base} border-amber-500/40 bg-amber-500/12 text-amber-700 dark:text-amber-300`;
      case 'addr':
        return `${base} border-indigo-500/40 bg-indigo-500/12 text-indigo-700 dark:text-indigo-300`;
      case 'rw':
        return `${base} border-sky-500/40 bg-sky-500/12 text-sky-700 dark:text-sky-300`;
      case 'ack':
        return `${base} ${
          seg.bits === '0'
            ? 'border-emerald-500/40 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
            : 'border-rose-500/40 bg-rose-500/12 text-rose-700 dark:text-rose-300'
        }`;
      case 'data':
        return `${base} border-violet-500/40 bg-violet-500/12 text-violet-700 dark:text-violet-300`;
    }
  };

  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <h4 className="text-sm font-bold text-[var(--text-90)]">
            互动帧拆解：I²C 单字节读写事务与 SDA 控制权切换
          </h4>
          <p className="text-xs text-[var(--text-50)] mt-0.5">
            点击下方任意字段块，查看该阶段由主机还是从机驱动 SDA，以及为何读末字节需主机回 NACK。
          </p>
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          <div className="flex rounded-xl bg-[var(--card-bg)] p-1 border border-[var(--line-divider)]">
            <button
              type="button"
              onClick={() => setDir('write')}
              className={`px-2.5 py-1 rounded-lg font-medium cursor-pointer transition-colors ${
                dir === 'write' ? 'bg-[var(--primary)] text-white' : 'text-[var(--text-75)]'
              }`}
            >
              主机写 (W=0)
            </button>
            <button
              type="button"
              onClick={() => setDir('read')}
              className={`px-2.5 py-1 rounded-lg font-medium cursor-pointer transition-colors ${
                dir === 'read' ? 'bg-[var(--primary)] text-white' : 'text-[var(--text-75)]'
              }`}
            >
              主机读 (R=1)
            </button>
          </div>

          <button
            type="button"
            onClick={() => setAddrAck((v) => !v)}
            className={`px-3 py-1 rounded-xl border font-medium cursor-pointer transition-colors ${
              addrAck
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                : 'border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300'
            }`}
          >
            从机响应：{addrAck ? '正常 ACK' : '模拟掉线 NACK'}
          </button>
        </div>
      </div>

      {/* 目标地址选择 */}
      <div className="flex flex-wrap items-center gap-2 mb-4 text-xs">
        <span className="text-[var(--text-50)]">目标 7-bit 地址：</span>
        {SLAVE_ADDRS.map((item, idx) => (
          <button
            key={item.hex}
            type="button"
            onClick={() => setAddrIdx(idx)}
            className={`px-2.5 py-1 rounded-lg border font-mono cursor-pointer transition-colors ${
              addrIdx === idx
                ? 'border-[var(--primary)] bg-[var(--primary)] text-white'
                : 'border-[var(--line-divider)] bg-[var(--card-bg)] text-[var(--text-75)]'
            }`}
          >
            {item.name}
          </button>
        ))}
        <span className="ml-auto font-mono text-[var(--text-50)]">
          首字节 (Addr&lt;&lt;1|R/W) = <strong className="text-[var(--text-90)]">{addrByteHex}</strong>
        </span>
      </div>

      {/* 帧字段序列 */}
      <div className="flex flex-wrap gap-2 mb-4">
        {segments.map((seg) => (
          <button
            key={seg.id}
            type="button"
            onClick={() => setSelectedId(seg.id)}
            className={`flex-1 min-w-[78px] rounded-xl border px-2.5 py-2.5 text-center transition-all cursor-pointer ${badgeStyle(
              seg,
              active.id === seg.id
            )}`}
          >
            <div className="font-mono text-xs font-bold">{seg.label}</div>
            <div className="mt-1 font-mono text-[10px] opacity-80">{seg.bits}</div>
            <div className="mt-1.5 inline-block rounded px-1.5 py-0.5 text-[10px] bg-black/5 dark:bg-white/10">
              {seg.owner === 'master' ? '主机驱动' : '从机驱动'}
            </div>
          </button>
        ))}
      </div>

      {/* 选中段详细说明 */}
      <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] px-4 py-3 text-xs text-[var(--text-75)] leading-relaxed">
        <span className="font-semibold text-[var(--primary)] mr-2">
          [{active.owner === 'master' ? '主机控制 SDA' : '从机控制 SDA'}]
        </span>
        {active.explain}
      </div>
    </div>
  );
}
