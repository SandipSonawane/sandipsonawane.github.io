import React, { useState } from "react";
import DemoCard from "./DemoCard";

// A simulated run of the 30-line agent from this chapter, on a toy task.
// Left: the "terminal". Right: the messages list growing — making the
// point that the transcript IS the agent's entire state.
const TRACE = [
  {
    kind: "user",
    terminal: '$ crab "rename get_data() to fetch_prices() everywhere"',
    msg: { role: "user", label: "task", tokens: 14 },
  },
  {
    kind: "model",
    terminal: "● I'll find every use of get_data first.",
    msg: { role: "assistant", label: "text + tool_use: grep", tokens: 31 },
  },
  {
    kind: "tool",
    terminal: "⚙ grep('get_data') → prices.py:12 (def), app.py:7, app.py:30, test_prices.py:9",
    msg: { role: "user", label: "tool_result: 4 matches", tokens: 38 },
  },
  {
    kind: "model",
    terminal: "● Four call sites across three files. I'll edit each, definition first.",
    msg: { role: "assistant", label: "text + tool_use: edit ×3", tokens: 74 },
  },
  {
    kind: "tool",
    terminal: "⚙ edit(prices.py) ✓  edit(app.py) ✓  edit(test_prices.py) ✓",
    msg: { role: "user", label: "tool_result ×3: ok", tokens: 21 },
  },
  {
    kind: "model",
    terminal: "● Edits applied. Running the tests to verify nothing broke.",
    msg: { role: "assistant", label: "text + tool_use: bash", tokens: 28 },
  },
  {
    kind: "tool",
    terminal: "⚙ bash('pytest -q') → 11 passed in 0.42s",
    msg: { role: "user", label: "tool_result: tests pass", tokens: 19 },
  },
  {
    kind: "model",
    terminal:
      "● Done. Renamed get_data → fetch_prices in 3 files (4 sites); all 11 tests pass.",
    msg: { role: "assistant", label: "text only → LOOP EXITS", tokens: 33 },
    final: true,
  },
];

const KIND_STYLE = {
  user: "text-info",
  model: "text-base-content",
  tool: "text-success",
};

const MinimalAgentDemo = () => {
  const [shown, setShown] = useState(1);
  const totalTokens = TRACE.slice(0, shown).reduce((a, t) => a + t.msg.tokens, 0);
  const done = shown === TRACE.length;

  return (
    <DemoCard
      title="The 30-line agent, running"
      caption="Left: what the user sees. Right: the only state the program keeps — a growing list of messages. Every iteration sends the WHOLE list back to the model; the loop exits the first time a reply contains no tool call."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="rounded-lg bg-neutral text-neutral-content p-3 font-mono text-[11.5px] leading-relaxed min-h-[230px]">
          {TRACE.slice(0, shown).map((t, i) => (
            <div key={i} className={`mb-1.5 ${KIND_STYLE[t.kind]}`}>
              {t.terminal}
            </div>
          ))}
          {!done && <span className="opacity-50 animate-pulse">▌</span>}
        </div>

        <div className="rounded-lg border border-base-300 p-3 min-h-[230px]">
          <div className="text-[10px] uppercase tracking-wider font-bold text-base-content/50 mb-2">
            messages = [ ... ] · {shown} entries · ~{totalTokens} tokens
          </div>
          {TRACE.slice(0, shown).map((t, i) => (
            <div
              key={i}
              className={`flex justify-between items-center text-[11px] font-mono rounded px-2 py-1 mb-1 ${
                t.msg.role === "assistant"
                  ? "bg-warning/10 border border-warning/30"
                  : "bg-base-200"
              } ${t.final ? "border-success border bg-success/10" : ""}`}
            >
              <span>
                <span className="opacity-50">{t.msg.role}:</span> {t.msg.label}
              </span>
              <span className="opacity-40">{t.msg.tokens}t</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3 mt-3">
        <button
          onClick={() => setShown(Math.min(TRACE.length, shown + 1))}
          disabled={done}
          className="btn btn-xs btn-primary"
        >
          {shown === 0 ? "Start" : "Next loop step"}
        </button>
        <button onClick={() => setShown(1)} className="btn btn-xs btn-ghost">
          Reset
        </button>
        <span className="text-xs text-base-content/50">
          {done
            ? "stop_reason ≠ tool_use → while-loop condition false → return"
            : `iteration ${Math.ceil((shown - 1) / 2)} of the while-loop`}
        </span>
      </div>
    </DemoCard>
  );
};

export default MinimalAgentDemo;
