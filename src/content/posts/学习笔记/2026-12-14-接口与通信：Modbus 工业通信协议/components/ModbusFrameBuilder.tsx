import { useMemo, useState } from 'react';

type TransportMode = 'rtu' | 'tcp';
type FuncCode = 0x03 | 0x04 | 0x01 | 0x06 | 0x10;

interface BytePart {
  label: string;
  hex: string;
  kind: 'header' | 'func' | 'payload' | 'crc';
}

const FUNC_OPTIONS: { code: FuncCode; label: string; desc: string }[] = [
  { code: 0x03, label: '0x03 读保持寄存器', desc: '读取从站可读写的 16 位保持寄存器（最常用）' },
  { code: 0x04, label: '0x04 读输入寄存器', desc: '读取从站只读的 16 位输入寄存器（如传感器采样）' },
  { code: 0x01, label: '0x01 读线圈', desc: '读取从站 1 位开关量输出状态（Coils）' },
  { code: 0x06, label: '0x06 写单寄存器', desc: '向单个保持寄存器写入一个 16 位值' },
  { code: 0x10, label: '0x10 写多寄存器', desc: '连续写入多个保持寄存器（本例写入 2 个寄存器）' },
];

// 标准 CRC-16/MODBUS 算法：初值 0xFFFF，反转多项式 0xA001
function calcModbusCrc16(bytes: number[]): [number, number] {
  let crc = 0xffff;
  for (const b of bytes) {
    crc ^= b & 0xff;
    for (let i = 0; i < 8; i++) {
      if ((crc & 0x0001) !== 0) {
        crc = (crc >>> 1) ^ 0xa001;
      } else {
        crc = crc >>> 1;
      }
    }
  }
  // Modbus RTU 传输顺序：低字节在前（Lo），高字节在后（Hi）
  return [crc & 0xff, (crc >>> 8) & 0xff];
}

function hex2(n: number): string {
  return (n & 0xff).toString(16).toUpperCase().padStart(2, '0');
}

function hex4(n: number): string {
  return (n & 0xffff).toString(16).toUpperCase().padStart(4, '0');
}

export default function ModbusFrameBuilder() {
  const [mode, setMode] = useState<TransportMode>('rtu');
  const [func, setFunc] = useState<FuncCode>(0x03);
  const [slaveId, setSlaveId] = useState<number>(1);
  const [startAddr, setStartAddr] = useState<number>(0);
  const [paramVal, setParamVal] = useState<number>(2); // 读数量 或 写值

  const safeSlave = Math.max(1, Math.min(247, Number.isFinite(slaveId) ? slaveId : 1));
  const safeAddr = Math.max(0, Math.min(65535, Number.isFinite(startAddr) ? startAddr : 0));
  const isWriteSingle = func === 0x06;
  const isWriteMulti = func === 0x10;
  const safeParam = isWriteSingle
    ? Math.max(0, Math.min(65535, Number.isFinite(paramVal) ? paramVal : 0))
    : isWriteMulti
      ? Math.max(0, Math.min(65535, Number.isFinite(paramVal) ? paramVal : 100))
      : Math.max(1, Math.min(125, Number.isFinite(paramVal) ? paramVal : 1));

  const { parts, fullHex, crcDisplay, pduLength, responseExample, exceptionExample } = useMemo(() => {
    const addrHi = (safeAddr >>> 8) & 0xff;
    const addrLo = safeAddr & 0xff;

    // 构造 PDU（与底层传输无关）
    const pduBytes: number[] = [func, addrHi, addrLo];
    const pduParts: BytePart[] = [
      { label: '功能码', hex: hex2(func), kind: 'func' },
      { label: '起始地址', hex: `${hex2(addrHi)} ${hex2(addrLo)}`, kind: 'payload' },
    ];

    if (isWriteSingle) {
      const vHi = (safeParam >>> 8) & 0xff;
      const vLo = safeParam & 0xff;
      pduBytes.push(vHi, vLo);
      pduParts.push({ label: '写入值', hex: `${hex2(vHi)} ${hex2(vLo)}`, kind: 'payload' });
    } else if (isWriteMulti) {
      const regCount = 2;
      const byteCount = regCount * 2;
      const v1 = safeParam;
      const v2 = (safeParam + 1) & 0xffff;
      pduBytes.push(
        0x00,
        regCount,
        byteCount,
        (v1 >>> 8) & 0xff,
        v1 & 0xff,
        (v2 >>> 8) & 0xff,
        v2 & 0xff
      );
      pduParts.push({ label: '寄存器数', hex: '00 02', kind: 'payload' });
      pduParts.push({ label: '字节数', hex: '04', kind: 'payload' });
      pduParts.push({
        label: '2 个寄存器值',
        hex: `${hex2(v1 >>> 8)} ${hex2(v1)} ${hex2(v2 >>> 8)} ${hex2(v2)}`,
        kind: 'payload',
      });
    } else {
      const qHi = (safeParam >>> 8) & 0xff;
      const qLo = safeParam & 0xff;
      pduBytes.push(qHi, qLo);
      pduParts.push({ label: '读取数量', hex: `${hex2(qHi)} ${hex2(qLo)}`, kind: 'payload' });
    }

    const resultParts: BytePart[] = [];
    let rawBytes: number[] = [];
    let crcText = 'TCP 模式无 CRC';

    if (mode === 'rtu') {
      const body = [safeSlave, ...pduBytes];
      const [crcLo, crcHi] = calcModbusCrc16(body);
      rawBytes = [...body, crcLo, crcHi];
      crcText = `${hex2(crcLo)} ${hex2(crcHi)}（小端：Lo=${hex2(crcLo)}, Hi=${hex2(crcHi)}）`;

      resultParts.push({ label: '从站地址', hex: hex2(safeSlave), kind: 'header' });
      resultParts.push(...pduParts);
      resultParts.push({ label: 'CRC-16 (Lo Hi)', hex: `${hex2(crcLo)} ${hex2(crcHi)}`, kind: 'crc' });
    } else {
      const mbapLen = 1 + pduBytes.length; // Unit ID + PDU
      const mbap = [0x00, 0x01, 0x00, 0x00, (mbapLen >>> 8) & 0xff, mbapLen & 0xff, safeSlave];
      rawBytes = [...mbap, ...pduBytes];

      resultParts.push({ label: '事务 ID', hex: '00 01', kind: 'header' });
      resultParts.push({ label: '协议 ID', hex: '00 00', kind: 'header' });
      resultParts.push({ label: '长度字段', hex: `${hex2(mbapLen >>> 8)} ${hex2(mbapLen)}`, kind: 'header' });
      resultParts.push({ label: '单元 ID', hex: hex2(safeSlave), kind: 'header' });
      resultParts.push(...pduParts);
    }

    // 构造异常应答示例（非法数据地址 0x02）
    const excFunc = func | 0x80;
    let excStr = '';
    if (mode === 'rtu') {
      const excBody = [safeSlave, excFunc, 0x02];
      const [eLo, eHi] = calcModbusCrc16(excBody);
      excStr = [...excBody, eLo, eHi].map(hex2).join(' ');
    } else {
      excStr = [0x00, 0x01, 0x00, 0x00, 0x00, 0x03, safeSlave, excFunc, 0x02].map(hex2).join(' ');
    }

    // 简明正常应答示例
    let respPdu: number[] = [];
    if (func === 0x03 || func === 0x04) {
      respPdu = [func, 0x04, 0x01, 0x2c, 0x00, 0x64]; // 示例返回 2 寄存器（300, 100）
    } else if (func === 0x01) {
      respPdu = [0x01, 0x01, 0x05]; // 线圈位图 0b00000101
    } else if (func === 0x06) {
      respPdu = [...pduBytes]; // 写单寄存器原样回显
    } else {
      respPdu = [0x10, addrHi, addrLo, 0x00, 0x02]; // 写多寄存器回显首地址与数量
    }

    let respStr = '';
    if (mode === 'rtu') {
      const respBody = [safeSlave, ...respPdu];
      const [rLo, rHi] = calcModbusCrc16(respBody);
      respStr = [...respBody, rLo, rHi].map(hex2).join(' ');
    } else {
      const rLen = 1 + respPdu.length;
      respStr = [0x00, 0x01, 0x00, 0x00, (rLen >>> 8) & 0xff, rLen & 0xff, safeSlave, ...respPdu]
        .map(hex2)
        .join(' ');
    }

    return {
      parts: resultParts,
      fullHex: rawBytes.map(hex2).join(' '),
      crcDisplay: crcText,
      pduLength: pduBytes.length,
      responseExample: respStr,
      exceptionExample: excStr,
    };
  }, [mode, func, safeSlave, safeAddr, safeParam, isWriteSingle, isWriteMulti]);

  const partStyle = (kind: BytePart['kind']) => {
    switch (kind) {
      case 'header':
        return 'border-amber-500/40 bg-amber-500/12 text-amber-700 dark:text-amber-300';
      case 'func':
        return 'border-[var(--primary)]/50 bg-[var(--primary)]/14 text-[var(--primary)]';
      case 'crc':
        return 'border-emerald-500/40 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300';
      default:
        return 'border-[var(--line-divider)] bg-[var(--card-bg)] text-[var(--text-90)]';
    }
  };

  const activeFuncInfo = FUNC_OPTIONS.find((f) => f.code === func)!;

  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <h4 className="text-sm font-bold text-[var(--text-90)]">
            互动报文实验室：Modbus RTU / TCP 帧构造与 CRC-16 实时校验
          </h4>
          <p className="text-xs text-[var(--text-50)] mt-0.5">
            切换传输模式与功能码，实时生成标准请求帧，对比数据载荷（大端）与 RTU CRC-16（小端）的字节排列。
          </p>
        </div>

        <div className="flex rounded-xl bg-[var(--card-bg)] p-1 border border-[var(--line-divider)] text-xs">
          <button
            type="button"
            onClick={() => setMode('rtu')}
            className={`px-3 py-1 rounded-lg font-medium cursor-pointer transition-colors ${
              mode === 'rtu' ? 'bg-[var(--primary)] text-white' : 'text-[var(--text-75)]'
            }`}
          >
            Modbus RTU
          </button>
          <button
            type="button"
            onClick={() => setMode('tcp')}
            className={`px-3 py-1 rounded-lg font-medium cursor-pointer transition-colors ${
              mode === 'tcp' ? 'bg-[var(--primary)] text-white' : 'text-[var(--text-75)]'
            }`}
          >
            Modbus TCP
          </button>
        </div>
      </div>

      {/* 功能码切换 */}
      <div className="flex flex-wrap gap-1.5 mb-3 text-xs">
        {FUNC_OPTIONS.map((opt) => (
          <button
            key={opt.code}
            type="button"
            onClick={() => {
              setFunc(opt.code);
              if (opt.code === 0x06) setParamVal(1000);
              else if (opt.code === 0x10) setParamVal(256);
              else setParamVal(2);
            }}
            className={`px-2.5 py-1 rounded-lg border font-mono cursor-pointer transition-colors ${
              func === opt.code
                ? 'border-[var(--primary)] bg-[var(--primary)] text-white'
                : 'border-[var(--line-divider)] bg-[var(--card-bg)] text-[var(--text-75)] hover:text-[var(--primary)]'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* 参数输入条 */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4 text-xs">
        <label className="flex items-center justify-between gap-2 rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] px-3 py-2">
          <span className="text-[var(--text-75)]">从站 / 单元 ID</span>
          <input
            type="number"
            min={1}
            max={247}
            value={slaveId}
            onChange={(e) => setSlaveId(Number(e.target.value))}
            className="w-20 rounded-md border border-[var(--line-divider)] bg-[var(--btn-regular-bg)]/50 px-2 py-0.5 text-right font-mono text-[var(--text-90)]"
          />
        </label>

        <label className="flex items-center justify-between gap-2 rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] px-3 py-2">
          <span className="text-[var(--text-75)]">起始地址 (0x{hex4(safeAddr)})</span>
          <input
            type="number"
            min={0}
            max={65535}
            value={startAddr}
            onChange={(e) => setStartAddr(Number(e.target.value))}
            className="w-20 rounded-md border border-[var(--line-divider)] bg-[var(--btn-regular-bg)]/50 px-2 py-0.5 text-right font-mono text-[var(--text-90)]"
          />
        </label>

        <label className="flex items-center justify-between gap-2 rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] px-3 py-2">
          <span className="text-[var(--text-75)]">
            {isWriteSingle ? '写入值 (uint16)' : isWriteMulti ? '首寄存器值' : '读取数量'}
          </span>
          <input
            type="number"
            min={isWriteSingle || isWriteMulti ? 0 : 1}
            max={isWriteSingle || isWriteMulti ? 65535 : 125}
            value={paramVal}
            onChange={(e) => setParamVal(Number(e.target.value))}
            className="w-20 rounded-md border border-[var(--line-divider)] bg-[var(--btn-regular-bg)]/50 px-2 py-0.5 text-right font-mono text-[var(--text-90)]"
          />
        </label>
      </div>

      {/* 彩色分段帧 */}
      <div className="flex flex-wrap gap-2 mb-3">
        {parts.map((p, idx) => (
          <div
            key={`${p.label}-${idx}`}
            className={`rounded-xl border px-3 py-2 text-center ${partStyle(p.kind)}`}
          >
            <div className="text-[10px] opacity-80">{p.label}</div>
            <div className="mt-0.5 font-mono text-xs font-bold tracking-wider">{p.hex}</div>
          </div>
        ))}
      </div>

      {/* 完整十六进制与应答对照 */}
      <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3.5 space-y-2 text-xs">
        <div className="text-[var(--text-50)]">{activeFuncInfo.desc}（PDU 长度 {pduLength} 字节）</div>
        <div className="font-mono">
          <span className="text-[var(--text-50)]">完整请求帧：</span>
          <span className="font-bold text-[var(--primary)]">{fullHex}</span>
        </div>
        <div className="font-mono">
          <span className="text-[var(--text-50)]">CRC 校验值：</span>
          <span className="text-[var(--text-90)]">{crcDisplay}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-[var(--line-divider)] font-mono text-[11px]">
          <div>
            <span className="text-emerald-600 dark:text-emerald-400 font-semibold">正常应答示例：</span>
            <div className="mt-0.5 text-[var(--text-75)] break-all">{responseExample}</div>
          </div>
          <div>
            <span className="text-rose-600 dark:text-rose-400 font-semibold">
              异常应答（地址非法 0x02，功能码 0x{hex2(func | 0x80)}）：
            </span>
            <div className="mt-0.5 text-[var(--text-75)] break-all">{exceptionExample}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
