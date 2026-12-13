import { useState } from 'react';

const CAPACITY = 8;

export default function RingBufferDemo() {
  const [slots, setSlots] = useState<(string | null)[]>(() => {
    const init = Array<string | null>(CAPACITY).fill(null);
    init[0] = 'A1';
    init[1] = 'B2';
    init[2] = 'C3';
    return init;
  });
  const [head, setHead] = useState(0); // 读指针
  const [tail, setTail] = useState(3); // 写指针
  const [count, setCount] = useState(3);
  const [seq, setSeq] = useState(4);
  const [log, setLog] = useState('初始已写入 3 个字节：A1, B2, C3');

  const isFull = count === CAPACITY;
  const isEmpty = count === 0;

  const handleWrite = () => {
    if (isFull) {
      setLog('缓冲区已满（count == CAPACITY），写入被拒绝以防覆盖未读数据！');
      return;
    }
    const label = `${String.fromCharCode(64 + ((seq - 1) % 26) + 1)}${seq}`;
    const nextSlots = [...slots];
    nextSlots[tail] = label;
    const nextTail = (tail + 1) % CAPACITY;
    setSlots(nextSlots);
    setTail(nextTail);
    setCount((c) => c + 1);
    setSeq((s) => s + 1);
    setLog(`写入 ${label} → 槽位 [${tail}]，写指针 tail 推进至 [${nextTail}]`);
  };

  const handleRead = () => {
    if (isEmpty) {
      setLog('缓冲区为空（count == 0），没有可读取的数据。');
      return;
    }
    const val = slots[head];
    const nextSlots = [...slots];
    nextSlots[head] = null;
    const nextHead = (head + 1) % CAPACITY;
    setSlots(nextSlots);
    setHead(nextHead);
    setCount((c) => c - 1);
    setLog(`从槽位 [${head}] 读出 ${val}，读指针 head 推进至 [${nextHead}]`);
  };

  const handleReset = () => {
    setSlots(Array<string | null>(CAPACITY).fill(null));
    setHead(0);
    setTail(0);
    setCount(0);
    setSeq(1);
    setLog('缓冲区已清空，head = 0, tail = 0');
  };

  return (
    <div className="not-prose my-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 p-5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            交互演示：环形缓冲区（Ring Buffer）
          </h4>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            点击写入 / 读取，观察 head（读指针）与 tail（写指针）如何取模回绕。
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="rounded-md bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 px-2 py-0.5">
            head={head}
          </span>
          <span className="rounded-md bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 px-2 py-0.5">
            tail={tail}
          </span>
          <span className="rounded-md bg-zinc-200/80 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 px-2 py-0.5">
            {count}/{CAPACITY}
          </span>
        </div>
      </div>

      {/* 槽位可视化 */}
      <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 my-4">
        {slots.map((val, idx) => {
          const isHead = idx === head;
          const isTail = idx === tail;
          return (
            <div
              key={idx}
              className={`relative flex flex-col items-center justify-center rounded-xl border p-2.5 transition-all ${
                val
                  ? 'border-indigo-400/60 bg-indigo-50/70 dark:bg-indigo-950/40 text-indigo-800 dark:text-indigo-200'
                  : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50 text-zinc-400'
              }`}
            >
              <span className="text-[10px] font-mono opacity-60">[{idx}]</span>
              <span className="mt-1 text-sm font-mono font-semibold">{val ?? '—'}</span>
              <div className="mt-1.5 flex gap-1 h-4 items-center">
                {isHead && (
                  <span className="rounded bg-emerald-600 px-1 text-[10px] font-mono text-white">
                    H
                  </span>
                )}
                {isTail && (
                  <span className="rounded bg-indigo-600 px-1 text-[10px] font-mono text-white">
                    T
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* 操作按钮 */}
      <div className="flex flex-wrap items-center gap-2 mt-4">
        <button
          type="button"
          onClick={handleWrite}
          className="rounded-lg bg-indigo-600 hover:bg-indigo-500 px-3 py-1.5 text-xs font-medium text-white transition-colors cursor-pointer"
        >
          写入字节 (Push)
        </button>
        <button
          type="button"
          onClick={handleRead}
          className="rounded-lg bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 text-xs font-medium text-white transition-colors cursor-pointer"
        >
          读取字节 (Pop)
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="rounded-lg border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 transition-colors cursor-pointer"
        >
          清空重置
        </button>
      </div>

      <p className="mt-3 rounded-lg bg-zinc-100 dark:bg-zinc-950/70 px-3 py-2 font-mono text-xs text-zinc-600 dark:text-zinc-400">
        {log}
      </p>
    </div>
  );
}
