import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Step through one chain-of-thought response and compare it with a
// direct answer. The point: the "thinking" is just generated tokens
// that come before the answer — and each step conditions the next.
const STEPS = [
  {
    label: "Step 1 · Restate what's known",
    text: "A train leaves at 2:40 pm and the trip takes 1 h 35 min.",
    note: "The model copies the facts into its own words — loading its working memory.",
  },
  {
    label: "Step 2 · Decompose",
    text: "Add the hours first: 2:40 pm + 1 h = 3:40 pm.",
    note: "One easy operation instead of one hard leap.",
  },
  {
    label: "Step 3 · Continue",
    text: "Then add the minutes: 3:40 pm + 35 min = 4:15 pm.",
    note: "This step can only be computed because step 2's result is now in the context.",
  },
  {
    label: "Step 4 · Check",
    text: "Check: 4:15 pm − 2:40 pm = 1 h 35 min ✓",
    note: "Self-verification — re-deriving the input from the answer.",
  },
  {
    label: "Final answer",
    text: "The train arrives at 4:15 pm.",
    note: "Only now does the model commit. Everything above was also just next-token prediction.",
  },
];

const CotAnatomyDemo = () => {
  const [mode, setMode] = useState("cot");
  const [shown, setShown] = useState(1);

  return (
    <DemoCard
      title="Anatomy of a chain of thought"
      caption="Both responses come from the same next-token machinery. The chain-of-thought version spends extra tokens — extra forward passes — before committing, and each step becomes context that the following steps can read."
    >
      <div className="text-sm font-mono p-3 rounded-lg bg-base-200 mb-3">
        <span className="font-bold">Prompt:</span> A train leaves at 2:40 pm.
        The trip takes 1 hour 35 minutes. When does it arrive?
      </div>

      <div className="flex gap-2 mb-3">
        <button
          onClick={() => setMode("direct")}
          className={`btn btn-xs ${mode === "direct" ? "btn-primary" : "btn-outline"}`}
        >
          Direct answer
        </button>
        <button
          onClick={() => { setMode("cot"); setShown(1); }}
          className={`btn btn-xs ${mode === "cot" ? "btn-primary" : "btn-outline"}`}
        >
          Chain of thought
        </button>
      </div>

      {mode === "direct" ? (
        <div className="p-3 rounded-lg border border-error/40 bg-error/5 text-sm">
          <span className="font-mono">"It arrives at 3:75 pm… I mean 4:05 pm."</span>
          <p className="mt-2 text-xs text-base-content/60">
            One token after another with no scratch space: the model must do
            the whole computation "in its head" within a single pass per
            token. On multi-step problems, that's where slips happen.
          </p>
        </div>
      ) : (
        <div>
          {STEPS.slice(0, shown).map((s, i) => (
            <div
              key={i}
              className={`p-2.5 mb-2 rounded-lg border text-sm ${
                i === STEPS.length - 1
                  ? "border-success/50 bg-success/10"
                  : "border-base-300 bg-base-200/50"
              }`}
            >
              <div className="text-[10px] uppercase tracking-wider font-bold text-base-content/50">
                {s.label}
              </div>
              <div className="font-mono">{s.text}</div>
              <div className="text-xs text-base-content/60 mt-1">{s.note}</div>
            </div>
          ))}
          <div className="flex items-center gap-3 mt-2">
            <button
              onClick={() => setShown(Math.min(STEPS.length, shown + 1))}
              disabled={shown >= STEPS.length}
              className="btn btn-xs btn-primary"
            >
              Generate next step
            </button>
            <button onClick={() => setShown(1)} className="btn btn-xs btn-ghost">
              Reset
            </button>
            <span className="text-xs text-base-content/50">
              {shown}/{STEPS.length} steps · ~{shown * 14} extra tokens spent
            </span>
          </div>
        </div>
      )}
    </DemoCard>
  );
};

export default CotAnatomyDemo;
