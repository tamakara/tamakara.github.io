import { useState } from 'react';

const DNS_STEPS = [
  {
    node: 0,
    title: '1. 查询本地缓存（浏览器 / 操作系统 / hosts）',
    desc: '设备先查本机缓存和 hosts 表。如果命中直接拿到 IP，0ms 网络开销；未命中则向配置的递归 DNS 服务器发起查询。',
    query: '本机 → 缓存未命中',
  },
  {
    node: 1,
    title: '2. 询问递归解析器（如路由器 / 114.114.114.114 / 8.8.8.8）',
    desc: '递归 DNS 负责替你跑腿。如果它的公共缓存里有记录就直接返回；否则由它开启自顶向下的迭代查询。',
    query: 'UDP 53: api.example.com 的 A 记录是多少？',
  },
  {
    node: 2,
    title: '3. 询问根域名服务器 (Root DNS)',
    desc: '根服务器不直接存具体网站的 IP，它看一眼后缀 `.com`，指路：“去问 `.com` 顶级域名服务器吧！”',
    query: 'Root → 推荐 .com TLD 服务器地址',
  },
  {
    node: 3,
    title: '4. 询问顶级域名服务器 (.com TLD)',
    desc: '`.com` 服务器查看 `example.com` 的托管信息，继续指路：“去问它的权威域名服务器（NS）！”',
    query: '.com TLD → 推荐 ns1.example.com',
  },
  {
    node: 4,
    title: '5. 询问权威域名服务器 → 拿到最终 IP 并缓存',
    desc: '权威服务器给出最终答案（例如 `93.184.216.34`，附带 TTL 过期时间），递归 DNS 缓存后返回给你的设备，随后即可建立 TCP 连接！',
    query: '返回 A 记录：93.184.216.34 (TTL=300s)',
  },
];

const NODES = ['本机设备', '递归 DNS', '根服务器 (.)', '顶级域 (.com)', '权威服务器'];

export default function DnsResolutionDemo() {
  const [step, setStep] = useState(0);
  const cur = DNS_STEPS[step];

  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h4 className="text-sm font-bold text-[var(--text-90)]">
            互动图解：DNS 域名解析完整链路
          </h4>
          <p className="text-xs text-[var(--text-50)] mt-0.5">
            模拟解析 <code className="font-mono text-[var(--primary)]">api.example.com</code>，观察递归查询与层级委派。
          </p>
        </div>
        <span className="rounded-lg bg-[var(--card-bg)] border border-[var(--line-divider)] px-2.5 py-1 font-mono text-xs text-[var(--primary)]">
          Step {step + 1} / {DNS_STEPS.length}
        </span>
      </div>

      {/* 链路节点 */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-4">
        {NODES.map((name, idx) => {
          const active = idx === cur.node;
          const passed = idx < cur.node;
          return (
            <button
              key={name}
              type="button"
              onClick={() => setStep(idx)}
              className={`rounded-xl border px-2.5 py-2.5 text-center text-xs transition-all cursor-pointer ${
                active
                  ? 'border-[var(--primary)] bg-[var(--primary)] text-white font-bold shadow-xs'
                  : passed
                    ? 'border-[var(--primary)]/40 bg-[var(--card-bg)] text-[var(--primary)] font-medium'
                    : 'border-[var(--line-divider)] bg-[var(--card-bg)]/60 text-[var(--text-50)]'
              }`}
            >
              <div className="text-[10px] font-mono opacity-75">0{idx + 1}</div>
              <div className="mt-0.5">{name}</div>
            </button>
          );
        })}
      </div>

      {/* 说明卡片 */}
      <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-4 text-xs">
        <div className="font-bold text-[var(--text-90)]">{cur.title}</div>
        <p className="mt-1 text-[var(--text-75)] leading-relaxed">{cur.desc}</p>
        <div className="mt-2.5 inline-block rounded-lg bg-[var(--btn-regular-bg)] px-3 py-1.5 font-mono text-[11px] text-[var(--primary)]">
          {cur.query}
        </div>
      </div>

      <div className="mt-3 flex justify-between items-center">
        <button
          type="button"
          onClick={() => setStep(0)}
          className="text-xs text-[var(--text-50)] hover:text-[var(--primary)] cursor-pointer"
        >
          重置
        </button>
        <div className="flex gap-2">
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
            disabled={step === DNS_STEPS.length - 1}
            onClick={() => setStep((s) => Math.min(DNS_STEPS.length - 1, s + 1))}
            className="rounded-lg bg-[var(--primary)] px-3 py-1 text-xs font-medium text-white disabled:opacity-40 cursor-pointer"
          >
            下一步
          </button>
        </div>
      </div>
    </div>
  );
}
