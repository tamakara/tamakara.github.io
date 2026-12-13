import { useState } from 'react';

type Role = 'owner' | 'group' | 'other';
type Perm = 'r' | 'w' | 'x';

const ROLE_LABELS: { key: Role; name: string; hint: string }[] = [
  { key: 'owner', name: '所有者 (User)', hint: '文件归属用户' },
  { key: 'group', name: '所属组 (Group)', hint: '同用户组成员' },
  { key: 'other', name: '其他人 (Other)', hint: '其余所有用户' },
];

const PERM_WEIGHTS: { key: Perm; label: string; weight: number }[] = [
  { key: 'r', label: '读 (r)', weight: 4 },
  { key: 'w', label: '写 (w)', weight: 2 },
  { key: 'x', label: '执行 (x)', weight: 1 },
];

export default function ChmodCalculatorDemo() {
  const [perms, setPerms] = useState<Record<Role, Record<Perm, boolean>>>({
    owner: { r: true, w: true, x: true },
    group: { r: true, w: false, x: true },
    other: { r: true, w: false, x: true },
  });

  const toggle = (role: Role, perm: Perm) => {
    setPerms((prev) => ({
      ...prev,
      [role]: { ...prev[role], [perm]: !prev[role][perm] },
    }));
  };

  const getOctal = (role: Role) =>
    (perms[role].r ? 4 : 0) + (perms[role].w ? 2 : 0) + (perms[role].x ? 1 : 0);

  const getSym = (role: Role) =>
    `${perms[role].r ? 'r' : '-'}${perms[role].w ? 'w' : '-'}${perms[role].x ? 'x' : '-'}`;

  const octalStr = `${getOctal('owner')}${getOctal('group')}${getOctal('other')}`;
  const symStr = `-${getSym('owner')}${getSym('group')}${getSym('other')}`;

  const applyPreset = (o: number, g: number, t: number) => {
    const parse = (n: number) => ({ r: Boolean(n & 4), w: Boolean(n & 2), x: Boolean(n & 1) });
    setPerms({ owner: parse(o), group: parse(g), other: parse(t) });
  };

  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h4 className="text-sm font-bold text-[var(--text-90)]">
            互动实验室：Linux 权限位与 chmod 计算器
          </h4>
          <p className="text-xs text-[var(--text-50)] mt-0.5">
            勾选 r/w/x 权限位，实时查看 4-2-1 八进制计算结果与符号表示。
          </p>
        </div>
        <div className="flex gap-1.5 text-[11px]">
          {[
            { label: '755 脚本/目录', vals: [7, 5, 5] as const },
            { label: '644 普通文件', vals: [6, 4, 4] as const },
            { label: '600 私钥', vals: [6, 0, 0] as const },
          ].map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => applyPreset(p.vals[0], p.vals[1], p.vals[2])}
              className="rounded-lg border border-[var(--line-divider)] bg-[var(--card-bg)] px-2 py-1 text-[var(--text-75)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors cursor-pointer"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
        {ROLE_LABELS.map((r) => (
          <div key={r.key} className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3.5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-[var(--text-90)]">{r.name}</span>
              <span className="font-mono text-xs font-bold text-[var(--primary)]">{getOctal(r.key)}</span>
            </div>
            <div className="space-y-1.5">
              {PERM_WEIGHTS.map((p) => (
                <label
                  key={p.key}
                  className="flex items-center justify-between rounded-lg bg-[var(--btn-regular-bg)]/45 px-2.5 py-1.5 text-xs text-[var(--text-75)] cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={perms[r.key][p.key]}
                      onChange={() => toggle(r.key, p.key)}
                      className="accent-[var(--primary)] cursor-pointer"
                    />
                    <span>{p.label}</span>
                  </span>
                  <span className="font-mono text-[11px] text-[var(--text-50)]">+{p.weight}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] px-4 py-3 font-mono text-xs">
        <div>
          <span className="text-[var(--text-50)]">ls -l 显示：</span>
          <strong className="text-emerald-600 dark:text-emerald-400 ml-1">{symStr}</strong>
        </div>
        <div>
          <span className="text-[var(--text-50)]">命令：</span>
          <strong className="text-[var(--primary)] ml-1">chmod {octalStr} build.sh</strong>
        </div>
      </div>
    </div>
  );
}
