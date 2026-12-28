import React, { useState } from "react";
import DemoCard from "./DemoCard";

// What actually fills a context window mid-session. Toggle the
// optional weight, slide session length, and watch headroom vanish —
// and see what re-reading it every turn costs. Prices are Claude Opus 5.6
// input rates in December 2026: $4 per million tokens, cache reads at 5%.
const FIXED = [
  { name: "System prompt", tokens: 3000, color: "#3b82f6" },
  { name: "Core tool definitions", tokens: 5000, color: "#8b5cf6" },
];
const TOGGLES = [
  { name: "CLAUDE.md + memory files", tokens: 4000, color: "#06b6d4", default: true },
  { name: "3 MCP servers (40 tool defs)", tokens: 22000, color: "#ec4899", default: false },
  { name: "Verbose tool results (no truncation)", tokens: 36000, color: "#ef4444", default: false },
];
const PER_TURN = 1400; // avg tokens per loop turn (model text + lean results)
const WINDOWS = [200000, 1000000];

const ContextBudgetDemo = () => {
  const [on, setOn] = useState(TOGGLES.map((t) => t.default));
  const [turns, setTurns] = useState(40);
  const [WINDOW, setWindow] = useState(WINDOWS[1]);

  const segments = [
    ...FIXED,
    ...TOGGLES.filter((_, i) => on[i]),
    { name: `Transcript (${turns} turns)`, tokens: turns * PER_TURN, color: "#f59e0b" },
  ];
  const used = segments.reduce((a, s) => a + s.tokens, 0);
  const pct = Math.min(100, (used / WINDOW) * 100);
  const over = used > WINDOW;
  const fixed = used - turns * PER_TURN;
  const reread = turns * fixed + (PER_TURN * turns * (turns + 1)) / 2;
  const plain = (reread * 4) / 1e6;
  const cached = ((reread - used) * 0.2 + used * 5) / 1e6;

  return (
    <DemoCard
      title="The attention budget"
      caption="A bigger window delays the wall. It does nothing about the bill, because every turn re-reads everything on the bar. Unbounded tool results and tool-definition sprawl are still what sink sessions. Dollar figures use Claude Opus 5.6 input prices from December 2026 and leave out output tokens."
    >
      <div className="flex gap-1.5 mb-3 items-center flex-wrap">
        <span className="text-xs font-semibold mr-1">window</span>
        {WINDOWS.map((w) => (
          <button key={w} onClick={() => setWindow(w)} aria-pressed={WINDOW === w}
            className={`btn btn-xs ${WINDOW === w ? "btn-primary" : "btn-outline"}`}>
            {w === 200000 ? "200k" : "1M"}
          </button>
        ))}
      </div>
      <div className="h-7 rounded-full bg-base-200 overflow-hidden flex mb-1">
        {segments.map((s, i) => (
          <div
            key={i}
            title={`${s.name}: ${s.tokens.toLocaleString()}t`}
            style={{ width: `${(s.tokens / WINDOW) * 100}%`, background: s.color }}
            className="h-full"
          />
        ))}
      </div>
      <div className="flex justify-between text-xs font-mono mb-3">
        <span className={over ? "text-error font-bold" : ""}>
          {used.toLocaleString()} / {WINDOW.toLocaleString()} tokens ({pct.toFixed(0)}%)
          {over && " — OVERFLOW: compaction forced"}
        </span>
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-1 mb-3 text-[11px]">
        {segments.map((s, i) => (
          <span key={i} className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-sm inline-block" style={{ background: s.color }} />
            {s.name} · {(s.tokens / 1000).toFixed(s.tokens < 10000 ? 1 : 0)}k
          </span>
        ))}
      </div>

      {TOGGLES.map((t, i) => (
        <label key={i} className="flex items-center gap-2 text-xs font-semibold mb-1.5">
          <input
            type="checkbox"
            className="toggle toggle-xs toggle-primary"
            checked={on[i]}
            onChange={() => setOn(on.map((v, j) => (j === i ? !v : v)))}
          />
          {t.name} <span className="font-mono text-base-content/50">+{(t.tokens / 1000).toFixed(0)}k</span>
        </label>
      ))}

      <div className="grid grid-cols-3 gap-2 text-center my-3">
        {[["input tokens read", `${(reread / 1e6).toFixed(1)}M`], ["cost, no caching", `$${plain.toFixed(2)}`], ["cost, cached prefix", `$${cached.toFixed(2)}`]].map(([k, v]) => (
          <div key={k} className="rounded-lg bg-base-200/60 p-2">
            <div className="font-mono font-bold">{v}</div>
            <div className="text-[11px] text-base-content/60">{k}</div>
          </div>
        ))}
      </div>

      <div className="mt-2">
        <label className="block text-xs font-semibold mb-1">
          session length: <span className="font-mono text-primary">{turns} turns</span>
          <span className="text-base-content/50"> (~{PER_TURN} tokens/turn)</span>
        </label>
        <input
          type="range" min="5" max="400" step="5" value={turns}
          onChange={(e) => setTurns(Number(e.target.value))}
          className="range range-xs range-warning w-full"
        />
      </div>
    </DemoCard>
  );
};

export default ContextBudgetDemo;
