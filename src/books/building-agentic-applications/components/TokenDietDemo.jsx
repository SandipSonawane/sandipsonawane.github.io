import React, { useState } from "react";
import DemoCard from "./DemoCard";

// How response design controls context spend: choose verbosity and page
// size for a list_orders tool and watch tokens consumed vs. information
// the agent actually needed (it wanted ONE order's status).
const VERBOSITY = [
  { name: "concise", perItem: 14, desc: "id, customer, status" },
  { name: "standard", perItem: 45, desc: "+ items, totals, dates" },
  { name: "detailed", perItem: 160, desc: "full records: addresses, payment objects, audit fields" },
];
const PAGES = [5, 20, 100, 500];

const TokenDietDemo = () => {
  const [vIdx, setVIdx] = useState(2);
  const [pIdx, setPIdx] = useState(3);

  const v = VERBOSITY[vIdx];
  const n = PAGES[pIdx];
  const tokens = Math.round(v.perItem * n + 30);
  const budget = 1000000;
  const pct = (tokens / budget) * 100;
  const needed = 45; // tokens that actually answer the question
  const signal = Math.min(1, needed / tokens);

  return (
    <DemoCard
      title="The token diet"
      caption="The agent's question needed ~45 tokens of answer. Everything else is context the model must carry — and re-read every turn for the rest of the session. Defaults decide this: make tools concise unless asked, and paginate from day one."
    >
      <div className="text-sm font-mono p-3 rounded-lg bg-base-200 mb-3">
        Agent's actual need: <span className="font-bold">"What's the status of order #1042?"</span>
        <br />
        Tool available: <span className="text-primary">list_orders(verbosity, page_size)</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 mb-3">
        <div>
          <label className="block text-xs font-semibold mb-1">
            verbosity: <span className="font-mono text-primary">{v.name}</span>
            <span className="text-base-content/50"> ({v.desc})</span>
          </label>
          <input type="range" min="0" max={VERBOSITY.length - 1} step="1" value={vIdx}
            onChange={(e) => setVIdx(Number(e.target.value))}
            className="range range-xs range-primary w-full" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">
            page_size: <span className="font-mono text-primary">{n}</span>
          </label>
          <input type="range" min="0" max={PAGES.length - 1} step="1" value={pIdx}
            onChange={(e) => setPIdx(Number(e.target.value))}
            className="range range-xs range-warning w-full" />
        </div>
      </div>

      <div className="mb-2">
        <div className="flex justify-between text-xs font-semibold mb-0.5">
          <span>One tool result</span>
          <span className="font-mono">
            ~{tokens.toLocaleString()} tokens · {pct < 0.1 ? "<0.1" : pct.toFixed(1)}% of a 1M window
          </span>
        </div>
        <div className="h-3 rounded-full bg-base-200 overflow-hidden">
          <div
            className={`h-full ${pct > 5 ? "bg-error" : pct > 1 ? "bg-warning" : "bg-success"}`}
            style={{ width: `${Math.max(0.5, Math.min(100, pct))}%` }}
          />
        </div>
      </div>

      <div className="mb-1">
        <div className="flex justify-between text-xs font-semibold mb-0.5">
          <span>Signal density (useful ÷ total tokens)</span>
          <span className="font-mono">{(signal * 100).toFixed(signal < 0.01 ? 2 : 0)}%</span>
        </div>
        <div className="h-3 rounded-full bg-base-200 overflow-hidden">
          <div
            className={`h-full ${signal > 0.3 ? "bg-success" : signal > 0.03 ? "bg-warning" : "bg-error"}`}
            style={{ width: `${Math.max(1, signal * 100)}%` }}
          />
        </div>
      </div>

      <p className="text-xs text-base-content/60 mt-2">
        {vIdx === 2 && pIdx === 3
          ? "500 detailed records is about 80k tokens. It fits in a 1M window, which is the trap: it now gets re-read on every later turn, and 99.9% of it was never needed."
          : signal > 0.3
          ? "Near-optimal: the result is mostly answer. This is what 'concise by default, detailed on request' buys."
          : "Better — but check the defaults: agents take the path your parameters make easiest."}
      </p>
    </DemoCard>
  );
};

export default TokenDietDemo;
