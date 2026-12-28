import React, { useState } from "react";
import DemoCard from "./DemoCard";

// The context tax of connecting MCP servers — and how deferred loading
// (tool search) collapses it. Toggle servers on, then flip the strategy.
const SERVERS = [
  { name: "GitHub", tools: 14, tokens: 7100 },
  { name: "Slack", tools: 11, tokens: 5400 },
  { name: "Postgres", tools: 8, tokens: 4200 },
  { name: "Jira", tools: 18, tokens: 9600 },
  { name: "Google Drive", tools: 12, tokens: 6300 },
  { name: "Sentry", tools: 9, tokens: 4700 },
];
const SEARCH_OVERHEAD = 600; // tool_search tool + per-server stubs
const WINDOW = 1000000;

const ToolLoadoutDemo = () => {
  const [on, setOn] = useState([true, true, false, false, false, false]);
  const [deferred, setDeferred] = useState(false);

  const active = SERVERS.filter((_, i) => on[i]);
  const nTools = active.reduce((a, s) => a + s.tools, 0);
  const fullTokens = active.reduce((a, s) => a + s.tokens, 0);
  const tokens = deferred
    ? SEARCH_OVERHEAD + active.length * 90 // one-line stub per server
    : fullTokens;
  const pct = (tokens / WINDOW) * 100;

  return (
    <DemoCard
      title="The tool-definition tax"
      caption="Every connected server's tool definitions ride along on every model call — whether or not the task needs them. Deferred loading flips the deal: ship one search tool plus stubs, and pull full definitions into context only when the agent actually reaches for them."
    >
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 mb-3">
        {SERVERS.map((s, i) => (
          <label
            key={i}
            className={`flex items-center gap-2 text-xs font-semibold rounded-lg border px-2 py-1.5 cursor-pointer ${
              on[i] ? "border-primary/50 bg-primary/10" : "border-base-300 bg-base-200/40"
            }`}
          >
            <input
              type="checkbox"
              className="checkbox checkbox-xs checkbox-primary"
              checked={on[i]}
              onChange={() => setOn(on.map((v, j) => (j === i ? !v : v)))}
            />
            <span>
              {s.name}
              <span className="block font-normal text-[10px] text-base-content/50">
                {s.tools} tools · {(s.tokens / 1000).toFixed(1)}k tokens
              </span>
            </span>
          </label>
        ))}
      </div>

      <label className="flex items-center gap-2 text-xs font-semibold mb-3">
        <input
          type="checkbox"
          className="toggle toggle-xs toggle-success"
          checked={deferred}
          onChange={() => setDeferred(!deferred)}
        />
        Deferred loading: expose a <span className="font-mono">tool_search</span> tool
        instead of all definitions up front
      </label>

      <div className="mb-1">
        <div className="flex justify-between text-xs font-semibold mb-0.5">
          <span>
            Context spent before the task begins ·{" "}
            {deferred ? `stubs for ${active.length} servers` : `${nTools} full definitions`}
          </span>
          <span className="font-mono">
            {tokens.toLocaleString()}t ({pct < 0.1 ? "<0.1" : pct.toFixed(1)}% of 1M, bar drawn at 10×)
          </span>
        </div>
        <div className="h-3 rounded-full bg-base-200 overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ${
              pct > 2.5 ? "bg-error" : pct > 1 ? "bg-warning" : "bg-success"
            }`}
            style={{ width: `${Math.max(0.6, Math.min(100, pct * 10))}%` }}
          />
        </div>
      </div>

      <p className="text-xs text-base-content/60 mt-2">
        {deferred
          ? `When a task needs Jira, the agent calls tool_search("jira issue"), gets those definitions loaded, and proceeds — paying only for what it uses. Same idea, taken further: let the agent write code that calls servers as APIs, keeping intermediate results out of the window entirely.`
          : fullTokens > 25000
          ? "This loadout costs more context than most tasks' entire working set — and it's paid again on every single model call. Context rot says you're also paying in attention."
          : "Modest so far — but real installations routinely connect many servers, and the definitions add up fast."}
      </p>
    </DemoCard>
  );
};

export default ToolLoadoutDemo;
