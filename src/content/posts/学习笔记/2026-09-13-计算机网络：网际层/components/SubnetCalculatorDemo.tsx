import { useState } from 'react';

function ipToInt(parts: number[]): number {
  return (((parts[0] << 24) >>> 0) + (parts[1] << 16) + (parts[2] << 8) + parts[3]) >>> 0;
}

function intToIp(num: number): string {
  return [(num >>> 24) & 255, (num >>> 16) & 255, (num >>> 8) & 255, num & 255].join('.');
}

function intToBinary32(num: number): string {
  return num.toString(2).padStart(32, '0');
}

export default function SubnetCalculatorDemo() {
  const [prefix, setPrefix] = useState(24);
  const ipParts = [192, 168, 1, 50];
  const ipNum = ipToInt(ipParts);
  const maskNum = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
  const networkNum = (ipNum & maskNum) >>> 0;
  const broadcastNum = (networkNum | (~maskNum >>> 0)) >>> 0;
  const hostBits = 32 - prefix;
  const usableHosts = hostBits >= 2 ? Math.pow(2, hostBits) - 2 : 0;

  const binIp = intToBinary32(ipNum);

  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h4 className="text-sm font-bold text-[var(--text-90)]">
            互动实验室：CIDR 子网掩码可视化
          </h4>
          <p className="text-xs text-[var(--text-50)] mt-0.5">
            拖动前缀长度，直观观察 32 位 IPv4 地址如何切分网络位（蓝）与主机位（绿）。
          </p>
        </div>
        <span className="rounded-lg bg-[var(--card-bg)] border border-[var(--line-divider)] px-3 py-1 font-mono text-xs font-bold text-[var(--primary)]">
          192.168.1.50/{prefix}
        </span>
      </div>

      {/* 滑块控制 */}
      <div className="mb-4">
        <div className="flex justify-between text-[11px] font-mono text-[var(--text-50)] mb-1">
          <span>/8 (大网段)</span>
          <span>当前前缀：/{prefix}</span>
          <span>/30 (点对点)</span>
        </div>
        <input
          type="range"
          min={8}
          max={30}
          value={prefix}
          onChange={(e) => setPrefix(Number(e.target.value))}
          className="w-full accent-[var(--primary)] cursor-pointer"
        />
      </div>

      {/* 32 位二进制切分可视化 */}
      <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3.5 mb-3">
        <div className="text-[11px] text-[var(--text-50)] mb-2">
          32 位二进制视图（前 <strong className="text-indigo-500">{prefix}</strong> 位为网络位，后{' '}
          <strong className="text-emerald-500">{hostBits}</strong> 位为主机位）：
        </div>
        <div className="flex flex-wrap gap-2 font-mono text-xs sm:text-sm">
          {[0, 1, 2, 3].map((octet) => {
            const start = octet * 8;
            const bits = binIp.slice(start, start + 8).split('');
            return (
              <div
                key={octet}
                className="flex items-center rounded-lg border border-[var(--line-divider)] bg-[var(--btn-regular-bg)]/40 px-2 py-1"
              >
                {bits.map((b, i) => {
                  const bitIndex = start + i;
                  const isNet = bitIndex < prefix;
                  return (
                    <span
                      key={i}
                      className={
                        isNet
                          ? 'text-indigo-600 dark:text-indigo-300 font-semibold'
                          : 'text-emerald-600 dark:text-emerald-300'
                      }
                    >
                      {b}
                    </span>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>

      {/* 计算结果卡片 */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3">
          <div className="text-[11px] text-[var(--text-50)]">子网掩码</div>
          <div className="mt-1 font-mono font-semibold text-[var(--text-90)]">{intToIp(maskNum)}</div>
        </div>
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3">
          <div className="text-[11px] text-[var(--text-50)]">网络地址</div>
          <div className="mt-1 font-mono font-semibold text-[var(--primary)]">{intToIp(networkNum)}</div>
        </div>
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3">
          <div className="text-[11px] text-[var(--text-50)]">广播地址</div>
          <div className="mt-1 font-mono font-semibold text-[var(--text-90)]">{intToIp(broadcastNum)}</div>
        </div>
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3">
          <div className="text-[11px] text-[var(--text-50)]">可用主机数</div>
          <div className="mt-1 font-mono font-semibold text-emerald-600 dark:text-emerald-400">
            {usableHosts.toLocaleString()}
          </div>
        </div>
      </div>
    </div>
  );
}
