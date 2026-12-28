import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Same research task, run single-agent vs orchestrator + 3 subagents.
// Compare the lead's context, wall time, and total tokens — the point
// being that isolation protects the lead's window at a token premium.
const SOURCES = [
  { name: "vendor docs", explore: 41000, summary: 1100, time: 3.1 },
  { name: "github issues", explore: 38000, summary: 900, time: 2.7 },
  { name: "benchmark papers", explore: 47000, summary: 1300, time: 3.6 },
];
const LEAD_BASE = 6000; // task + plan + synthesis in lead context

const fmt = (n) => (n >= 1000 ? `${(n / 1000).toFixed(n < 10000 ? 1 : 0)}k` : n);

const SubagentFanoutDemo = () => {
  const [mode, setMode] = useState("single");
  const [win, setWin] = useState(200000);

  const exploreTotal = SOURCES.reduce((a, s) => a + s.explore, 0);
  const summaryTotal = SOURCES.reduce((a, s) => a + s.summary, 0);

  const leadContext = mode === "single" ? LEAD_BASE + exploreTotal : LEAD_BASE + summaryTotal;
  const totalTokens = mode === "single" ? LEAD_BASE + exploreTotal : LEAD_BASE + summaryTotal + exploreTotal + 3 * 2000;
  const wallTime = mode === "single"
    ? SOURCES.reduce((a, s) => a + s.time, 0) + 1.5
    : Math.max(...SOURCES.map((s) => s.time)) + 2.5;
  const leadPct = Math.min(100, (leadContext / win) * 100);

  return (
    <DemoCard
      title="One window vs. a fan-out"
      caption="Subagents don't make the model smarter — they buy fresh context windows. The lead ends the research holding 9k tokens instead of 132k, and the work runs in parallel, for a few percent more tokens. Switch to a 1M window and overflow stops being the reason. What's left is focus, speed, and not re-reading 132k tokens on every later turn. Numbers are illustrative."
    >
      <div className="text-sm font-mono p-3 rounded-lg bg-base-200 mb-3">
        <span className="font-bold">Task:</span> "Compare 3 vector databases for
        our use case and recommend one."
      </div>

      <div className="flex gap-2 mb-3 flex-wrap">
        <button onClick={() => setMode("single")}
          className={`btn btn-xs ${mode === "single" ? "btn-primary" : "btn-outline"}`}>
          Single agent
        </button>
        <button onClick={() => setMode("multi")}
          className={`btn btn-xs ${mode === "multi" ? "btn-primary" : "btn-outline"}`}>
          Orchestrator + 3 subagents
        </button>
        <button onClick={() => setWin(win === 200000 ? 1000000 : 200000)}
          className="btn btn-xs btn-ghost ml-auto">
          window: {win === 200000 ? "200k" : "1M"} (switch)
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 mb-3">
        {SOURCES.map((s, i) => (
          <div key={i} className={`rounded-lg border p-2 text-[11px] ${
            mode === "multi" ? "border-info/50 bg-info/10" : "border-base-300 bg-base-200/40"
          }`}>
            <div className="font-bold font-mono">{s.name}</div>
            {mode === "multi" ? (
              <>
                <div>subagent explores: <span className="font-mono">{fmt(s.explore)}t</span> <span className="text-base-content/50">(its own window)</span></div>
                <div className="text-success font-semibold">returns: {fmt(s.summary)}t summary</div>
              </>
            ) : (
              <div className="text-error">
                all <span className="font-mono">{fmt(s.explore)}t</span> land in the lead's window
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mb-2">
        <div className="flex justify-between text-xs font-semibold mb-0.5">
          <span>Lead agent's context after research</span>
          <span className="font-mono">{fmt(leadContext)}t ({leadPct.toFixed(0)}% of window)</span>
        </div>
        <div className="h-3 rounded-full bg-base-200 overflow-hidden">
          <div className={`h-full transition-all duration-500 ${leadPct > 50 ? "bg-error" : "bg-success"}`}
            style={{ width: `${Math.max(1, leadPct)}%` }} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 text-center mt-3">
        <div className="rounded-lg bg-base-200/60 p-2">
          <div className="text-[10px] uppercase tracking-wider font-bold text-base-content/50">total tokens (all agents)</div>
          <div className="font-mono font-bold text-lg">{fmt(totalTokens)}</div>
          <div className="text-[10px] text-base-content/50">{mode === "multi" ? `${Math.round((totalTokens / (LEAD_BASE + exploreTotal) - 1) * 100)}% more, for the briefs and summaries` : "baseline"}</div>
        </div>
        <div className="rounded-lg bg-base-200/60 p-2">
          <div className="text-[10px] uppercase tracking-wider font-bold text-base-content/50">wall-clock (sim)</div>
          <div className="font-mono font-bold text-lg">{wallTime.toFixed(1)} min</div>
          <div className="text-[10px] text-base-content/50">{mode === "multi" ? "subagents run in parallel" : "sources explored serially"}</div>
        </div>
      </div>

      {mode === "single" && (
        <p className="text-xs text-error/80 mt-2">
          {win === 200000
            ? "The lead is already two-thirds full before it starts comparing anything, and source #1 is buried under the other two."
            : "Everything fits, but the lead now re-reads all 132k tokens on every later turn, and source #1 is buried under the other two."}
        </p>
      )}
    </DemoCard>
  );
};

export default SubagentFanoutDemo;
