import { useState } from 'react';

export default function VolatileOptimizerLab() {
  const [useVolatile, setUseVolatile] = useState(false);
  const [memValue, setMemValue] = useState<0 | 1>(0);
  const [regR0, setRegR0] = useState<number | null>(null);
  const [steps, setSteps] = useState(0);
  const [memReads, setMemReads] = useState(0);
  const [exited, setExited] = useState(false);
  const [activeLine, setActiveLine] = useState(0);
  const [message, setMessage] = useState(
    '点击「执行下一步」观察循环，再点击「外部置 1」模拟中断或硬件改写内存。'
  );

  const asmLines = useVolatile
    ? [
        'loop: LDR  R0, [0x20000100] ; 每轮强制从内存重读',
        '      CMP  R0, #0           ; 与 0 比较',
        '      BEQ  loop             ; 为 0 则继续等待',
        'exit: ; 跳出循环，执行后续代码',
      ]
    : [
        '      LDR  R0, [0x20000100] ; -O2 优化：仅循环前读 1 次',
        'loop: CMP  R0, #0           ; 只检查寄存器缓存 R0',
        '      BEQ  loop             ; 不再访问内存！',
        'exit: ; 跳出循环，执行后续代码',
      ];

  const reset = (nextVolatile = useVolatile) => {
    setUseVolatile(nextVolatile);
    setMemValue(0);
    setRegR0(null);
    setSteps(0);
    setMemReads(0);
    setExited(false);
    setActiveLine(0);
    setMessage('点击「执行下一步」观察循环，再点击「外部置 1」模拟中断或硬件改写内存。');
  };

  const handleStep = () => {
    if (exited) return;
    setSteps((s) => s + 1);

    if (!useVolatile) {
      if (regR0 === null) {
        setRegR0(memValue);
        setMemReads((r) => r + 1);
        setActiveLine(0);
        setMessage(
          `第 1 步：进入 while 前执行 LDR，从内存读取 ready = ${memValue} 缓存到 CPU 寄存器 R0。`
        );
      } else if (regR0 === 0) {
        setActiveLine(1);
        if (memValue === 1) {
          setMessage(
            '陷入死循环！真实内存中的 ready 已经变为 1，但 -O2 将 LDR 提到了循环外，CPU 一直只看旧缓存 R0 = 0。'
          );
        } else {
          setMessage('循环仅检查寄存器 R0（当前为 0），不再读取内存。现在点击「外部置 1」试试！');
        }
      } else {
        setExited(true);
        setActiveLine(3);
        setMessage('进入循环前内存已为 1，直接跳出循环。');
      }
    } else {
      setRegR0(memValue);
      setMemReads((r) => r + 1);
      if (memValue === 0) {
        setActiveLine(0);
        setMessage(
          '因为有 volatile 修饰，每轮循环都会老老实实执行 LDR 重新读取内存（当前为 0）。现在点击「外部置 1」再单步执行。'
        );
      } else {
        setExited(true);
        setActiveLine(3);
        setMessage('成功跳出循环！CPU 本轮从内存重新加载到了最新值 1，立刻感知到外部状态变化。');
      }
    }
  };

  const handleExternalWrite = () => {
    setMemValue(1);
    setMessage(
      useVolatile
        ? '外部事件（如中断/信号/硬件）已将内存 0x20000100 写为 1，再点「执行下一步」看 CPU 如何重读。'
        : '外部事件已将内存 0x20000100 写为 1！现在再点「执行下一步」，看看没有 volatile 的循环能否察觉。'
    );
  };

  const isStuck = !useVolatile && memValue === 1 && regR0 === 0;

  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5 text-xs">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <h4 className="text-sm font-bold text-[var(--text-90)]">
            互动仿真器：<code className="font-mono">volatile</code> 如何阻止编译器 <code className="font-mono">-O2</code> 寄存器缓存优化
          </h4>
          <p className="text-xs text-[var(--text-50)] mt-0.5">
            模拟 <code className="font-mono">while (ready == 0) {'{}'}</code> 在开启优化时的执行差异。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => reset(false)}
            className={`px-2.5 py-1 rounded-lg border transition-colors cursor-pointer font-medium ${
              !useVolatile
                ? 'border-[var(--primary)] bg-[var(--primary)] text-white'
                : 'border-[var(--line-divider)] bg-[var(--card-bg)] text-[var(--text-75)] hover:text-[var(--primary)]'
            }`}
          >
            无 volatile (-O2)
          </button>
          <button
            type="button"
            onClick={() => reset(true)}
            className={`px-2.5 py-1 rounded-lg border transition-colors cursor-pointer font-medium ${
              useVolatile
                ? 'border-[var(--primary)] bg-[var(--primary)] text-white'
                : 'border-[var(--line-divider)] bg-[var(--card-bg)] text-[var(--text-75)] hover:text-[var(--primary)]'
            }`}
          >
            加 volatile (-O2)
          </button>
        </div>
      </div>

      {/* 操作按钮条 */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <button
          type="button"
          onClick={handleStep}
          disabled={exited}
          className="px-3 py-1.5 rounded-lg border border-[var(--line-divider)] bg-[var(--card-bg)] text-[var(--text-90)] font-medium hover:border-[var(--primary)] disabled:opacity-45 cursor-pointer transition-colors"
        >
          ▶ 执行下一步
        </button>
        <button
          type="button"
          onClick={handleExternalWrite}
          className="px-3 py-1.5 rounded-lg bg-[var(--primary)] text-white font-medium hover:opacity-90 cursor-pointer transition-opacity"
        >
          ⚡ 外部置 1（模拟中断/硬件更新）
        </button>
        <button
          type="button"
          onClick={() => reset(useVolatile)}
          className="px-2.5 py-1.5 rounded-lg border border-[var(--line-divider)] text-[var(--text-50)] hover:text-[var(--text-90)] cursor-pointer transition-colors"
        >
          重置状态
        </button>
      </div>

      {/* 三栏可视化 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* 汇编视图 */}
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3 flex flex-col justify-between space-y-2.5">
          <div>
            <div className="font-semibold text-[var(--text-75)] mb-1.5">1. 生成的典型汇编</div>
            <div className="font-mono px-2 py-1 rounded-md bg-[var(--btn-regular-bg)]/60 border border-[var(--line-divider)] mb-2 text-[var(--text-90)]">
              {useVolatile ? (
                <>
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold">volatile</span> int ready = 0;
                </>
              ) : (
                <>
                  <span className="text-rose-600 dark:text-rose-400">/* 无 volatile */</span> int ready = 0;
                </>
              )}
            </div>
            <div className="font-mono space-y-1">
              {asmLines.map((line, i) => (
                <div
                  key={line}
                  className={`px-2 py-0.5 rounded transition-colors ${
                    i === activeLine
                      ? 'bg-[var(--primary)]/15 text-[var(--primary)] font-semibold'
                      : 'text-[var(--text-50)]'
                  }`}
                >
                  {i === activeLine ? '▶ ' : '  '}
                  {line}
                </div>
              ))}
            </div>
          </div>

          <div
            className={`px-2.5 py-1.5 rounded-lg text-center font-medium border ${
              exited
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                : isStuck
                  ? 'border-rose-500/40 bg-rose-500/10 text-rose-600 dark:text-rose-400'
                  : 'border-[var(--line-divider)] bg-[var(--btn-regular-bg)]/40 text-[var(--text-75)]'
            }`}
          >
            {exited ? '✅ 已退出 while 循环' : isStuck ? '☠️ 死循环（读到过期缓存）' : '⏳ 等待 while (ready == 0)'}
          </div>
        </div>

        {/* CPU 寄存器 */}
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3 flex flex-col justify-between">
          <div className="font-semibold text-[var(--text-75)]">2. CPU 寄存器缓存</div>
          <div className="my-3 flex flex-col items-center">
            <div className="text-[var(--text-50)] mb-1">
              寄存器 <code className="font-mono text-[var(--text-90)]">R0</code> 当前值
            </div>
            <div
              className={`w-16 h-12 rounded-xl border-2 flex items-center justify-center font-mono text-xl font-bold transition-colors ${
                exited
                  ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400'
                  : isStuck
                    ? 'border-rose-500 text-rose-600 dark:text-rose-400'
                    : 'border-[var(--line-divider)] text-[var(--text-90)]'
              }`}
            >
              {regR0 === null ? '?' : regR0}
            </div>
            <div className="mt-2 font-mono text-center">
              {exited ? (
                <span className="text-emerald-600 dark:text-emerald-400">← 已重新加载最新值 1</span>
              ) : isStuck ? (
                <span className="text-rose-600 dark:text-rose-400">✕ 拒绝回内存，死守旧 R0</span>
              ) : useVolatile && steps > 0 ? (
                <span className="text-[var(--primary)]">← 每轮强制回内存读取</span>
              ) : !useVolatile && regR0 !== null ? (
                <span className="text-amber-600 dark:text-amber-400">— 已缓存，不再访问内存</span>
              ) : (
                <span className="text-[var(--text-50)]">尚未执行加载</span>
              )}
            </div>
          </div>
          <div className="flex justify-between border-t border-[var(--line-divider)] pt-2 font-mono text-[var(--text-50)]">
            <span>
              执行步数：<strong className="text-[var(--text-90)]">{steps}</strong>
            </span>
            <span>
              读内存：<strong className="text-[var(--text-90)]">{memReads} 次</strong>
            </span>
          </div>
        </div>

        {/* 真实内存 */}
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3 flex flex-col justify-between">
          <div className="font-semibold text-[var(--text-75)]">3. 真实内存 / 硬件地址</div>
          <div className="my-3 flex flex-col items-center">
            <div className="text-[var(--text-50)] mb-1 font-mono">0x20000100 (ready)</div>
            <div
              className={`w-16 h-12 rounded-xl border-2 flex items-center justify-center font-mono text-xl font-bold transition-colors ${
                memValue === 1
                  ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400'
                  : 'border-[var(--line-divider)] text-[var(--text-90)]'
              }`}
            >
              {memValue}
            </div>
            <div
              className={`mt-2 text-center ${
                memValue === 1 ? 'text-emerald-600 dark:text-emerald-400 font-medium' : 'text-[var(--text-50)]'
              }`}
            >
              {memValue === 1 ? '⚡ 已被外部事件改写为 1' : '等待外部事件写入…'}
            </div>
          </div>
          <div className="border-t border-[var(--line-divider)] pt-2 text-[var(--text-50)]">
            主循环代码体本身未对 <code className="font-mono text-[var(--text-75)]">ready</code> 赋值
          </div>
        </div>
      </div>

      {/* 说明栏 */}
      <div className="mt-3 rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] px-3 py-2 text-[var(--text-75)] leading-relaxed">
        {message}
      </div>
    </div>
  );
}
