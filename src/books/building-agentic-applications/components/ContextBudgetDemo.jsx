import React, { useState } from "react";
import DemoCard from "./DemoCard";

// What actually fills a 200k context window mid-session. Toggle the
// optional weight, slide session length, and watch headroom vanish —
// plus an "effective attention" indicator that degrades as it fills.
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
const WINDOW = 200000;

const ContextBudgetDemo = () => {
  const [on, setOn] = useState(TOGGLES.map((t) => t.default));
  const [turns, setTurns] = useState(40);

  const segments = [
    ...FIXED,
    ...TOGGLES.filter((_, i) => on[i]),
    { name: `Transcript (${turns} turns)`, tokens: turns * PER_TURN, color: "#f59e0b" },
  ];
  const used = segments.reduce((a, s) => a + s.tokens, 0);
  const pct = Math.min(100, (used / WINDOW) * 100);
  const over = used > WINDOW;
  // toy "effective attention": degrades smoothly as the window fills
  const fill = Math.min(1, used / WINDOW);
  const attention = Math.round(100 * (1 - 0.55 * fill * fill));

  return (
    <DemoCard
      title="The attention budget"
      caption="A 200k window sounds infinite until you itemize it. The fixed overhead is small; unbounded tool results and tool-definition sprawl are what sink sessions. And the window degrades before it overflows — quality drops as it fills."
    >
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
          {used.toLocaleString()} / 200,000 tokens ({pct.toFixed(0)}%)
          {over && " — OVERFLOW: compaction forced"}
        </span>
        <span>
          effective attention:{" "}
          <span className={attention > 80 ? "text-success" : attention > 60 ? "text-warning" : "text-error"}>
            {attention}%
          </span>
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

      <div className="mt-2">
        <label className="block text-xs font-semibold mb-1">
          session length: <span className="font-mono text-primary">{turns} turns</span>
          <span className="text-base-content/50"> (~{PER_TURN} tokens/turn)</span>
        </label>
        <input
          type="range" min="5" max="120" step="5" value={turns}
          onChange={(e) => setTurns(Number(e.target.value))}
          className="range range-xs range-warning w-full"
        />
      </div>
    </DemoCard>
  );
};

export default ContextBudgetDemo;
