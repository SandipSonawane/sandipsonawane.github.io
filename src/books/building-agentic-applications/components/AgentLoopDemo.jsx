import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Step through one full agent loop on a realistic bug-fix task. Each step
// is tagged with the phase of the loop it belongs to — gather context,
// take action, or verify — to make the cycle visible.
const PHASES = {
  gather: { label: "Gather context", color: "border-info/50 bg-info/10", chip: "text-info" },
  act: { label: "Take action", color: "border-warning/50 bg-warning/10", chip: "text-warning" },
  verify: { label: "Verify work", color: "border-success/50 bg-success/10", chip: "text-success" },
};

const STEPS = [
  {
    phase: "gather",
    actor: "tool",
    text: "run_tests() → FAIL: test_invoice_total — expected 110.0, got 100.0",
    note: "The agent starts by looking, not guessing: run the tests and read the actual failure.",
  },
  {
    phase: "gather",
    actor: "tool",
    text: 'grep("invoice_total") → found in billing.py:42',
    note: "Search narrows thousands of files down to one location worth reading.",
  },
  {
    phase: "gather",
    actor: "tool",
    text: "read_file(\"billing.py\") → 'total = subtotal  # TODO: add tax'",
    note: "Now the model has the failing test AND the offending code in its context.",
  },
  {
    phase: "act",
    actor: "model",
    text: "The test expects tax to be applied. I'll add the tax calculation.",
    note: "A decision, in plain text. The 'reasoning' is just generated tokens conditioned on everything gathered so far.",
  },
  {
    phase: "act",
    actor: "tool",
    text: 'edit_file("billing.py", "total = subtotal", "total = subtotal * (1 + tax_rate)")',
    note: "The action is a tool call — the model emits it, the harness executes it.",
  },
  {
    phase: "verify",
    actor: "tool",
    text: "run_tests() → PASS: 14/14 tests green",
    note: "The loop closes: the same tool that revealed the bug now confirms the fix.",
  },
  {
    phase: "verify",
    actor: "model",
    text: "Fixed: invoice totals now include tax. All 14 tests pass.",
    note: "No more tool calls needed — the model ends its turn, and the loop stops.",
  },
];

const AgentLoopDemo = () => {
  const [shown, setShown] = useState(1);
  const current = STEPS[shown - 1];

  return (
    <DemoCard
      title="One trip around the agent loop"
      caption="Gather context → take action → verify → repeat. Every step is either the model emitting text or a tool returning results that become new context. Nothing here is magic — the loop simply doesn't stop until the tests say the work is done."
    >
      <div className="text-sm font-mono p-3 rounded-lg bg-base-200 mb-3">
        <span className="font-bold">Task:</span> "The invoice total looks wrong
        — can you fix it?"
      </div>

      <div className="flex gap-2 mb-3 flex-wrap">
        {Object.entries(PHASES).map(([key, p]) => (
          <span
            key={key}
            className={`text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-full border ${
              current.phase === key ? p.color : "border-base-300 text-base-content/40"
            } ${current.phase === key ? p.chip : ""}`}
          >
            {p.label}
          </span>
        ))}
      </div>

      {STEPS.slice(0, shown).map((s, i) => (
        <div
          key={i}
          className={`p-2.5 mb-2 rounded-lg border text-sm ${PHASES[s.phase].color}`}
        >
          <div className="text-[10px] uppercase tracking-wider font-bold text-base-content/50">
            {s.actor === "model" ? "model output" : "tool result"} ·{" "}
            {PHASES[s.phase].label}
          </div>
          <div className="font-mono text-[13px]">{s.text}</div>
          <div className="text-xs text-base-content/60 mt-1">{s.note}</div>
        </div>
      ))}

      <div className="flex items-center gap-3 mt-2">
        <button
          onClick={() => setShown(Math.min(STEPS.length, shown + 1))}
          disabled={shown >= STEPS.length}
          className="btn btn-xs btn-primary"
        >
          Next step
        </button>
        <button onClick={() => setShown(1)} className="btn btn-xs btn-ghost">
          Reset
        </button>
        <span className="text-xs text-base-content/50">
          step {shown}/{STEPS.length}
          {shown === STEPS.length && " · loop terminated: no tool call in last reply"}
        </span>
      </div>
    </DemoCard>
  );
};

export default AgentLoopDemo;
