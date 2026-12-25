export default function GpioModeDiagram() {
  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--btn-regular-bg)]/35 p-5 text-xs">
      <div className="mb-4">
        <h4 className="text-sm font-bold text-[var(--text-90)]">
          对比图：GPIO 推挽输出与开漏输出的工作原理及典型外围电路
        </h4>
        <p className="text-xs text-[var(--text-50)] mt-0.5">
          理解上下两颗 MOS 管的导通方式，即可快速判断何时选用推挽、何时必须使用开漏加外部上拉电阻。
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3.5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-[var(--text-90)]">推挽输出（Push-Pull）</span>
            <span className="px-2 py-0.5 rounded bg-sky-500/15 text-sky-600 dark:text-sky-400 font-medium">
              上下双管交替驱动
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 font-mono text-center">
            <div className="rounded-lg border border-sky-500/35 bg-sky-500/8 p-2">
              <div className="font-bold text-[var(--text-90)]">输出 1（高）</div>
              <div className="font-sans text-[var(--text-75)] mt-0.5">上管导通 → 强拉至 VDD</div>
            </div>
            <div className="rounded-lg border border-[var(--line-divider)] bg-[var(--btn-regular-bg)]/45 p-2">
              <div className="font-bold text-[var(--text-90)]">输出 0（低）</div>
              <div className="font-sans text-[var(--text-75)] mt-0.5">下管导通 → 强拉至 GND</div>
            </div>
          </div>
          <p className="text-[var(--text-75)] leading-relaxed">
            <strong>优点：</strong>高低电平驱动能力强、翻转速度快；<br />
            <strong>适用：</strong>LED、SPI、UART_TX 等单向输出引脚（不可把两个推挽输出直连，否则一高一低直接短路）。
          </p>
        </div>

        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3.5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-[var(--text-90)]">开漏输出（Open-Drain）</span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-medium">
              仅下管拉低 + 外部上拉
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 font-mono text-center">
            <div className="rounded-lg border border-emerald-500/35 bg-emerald-500/8 p-2">
              <div className="font-bold text-[var(--text-90)]">输出 1（释放）</div>
              <div className="font-sans text-[var(--text-75)] mt-0.5">下管断开 → 靠上拉电阻变高</div>
            </div>
            <div className="rounded-lg border border-[var(--line-divider)] bg-[var(--btn-regular-bg)]/45 p-2">
              <div className="font-bold text-[var(--text-90)]">输出 0（拉低）</div>
              <div className="font-sans text-[var(--text-75)] mt-0.5">下管导通 → 强拉至 GND</div>
            </div>
          </div>
          <p className="text-[var(--text-75)] leading-relaxed">
            <strong>优点：</strong>支持多设备共用总线实现“线与”防短路，也可通过上拉至不同电压实现电平转换；<br />
            <strong>适用：</strong>I2C 总线（必配外部上拉电阻）。
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[var(--text-75)]">
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3">
          <div className="font-bold text-[var(--text-90)] mb-1">退耦电容（0.1 µF）</div>
          就近跨接在芯片 VDD 与 GND 之间，吸收芯片高速翻转时产生的高频电源毛刺。
        </div>
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3">
          <div className="font-bold text-[var(--text-90)] mb-1">共地原则（GND）</div>
          电压是相对参考地测出的电位差；两个互连模块必须连接 GND，否则电平识别必然错乱。
        </div>
        <div className="rounded-xl border border-[var(--line-divider)] bg-[var(--card-bg)] p-3">
          <div className="font-bold text-[var(--text-90)] mb-1">感性负载续流二极管</div>
          驱动继电器或电机时，反向并联二极管以泄放线圈断电瞬间的反向高压电动势，保护开关管。
        </div>
      </div>
    </div>
  );
}
