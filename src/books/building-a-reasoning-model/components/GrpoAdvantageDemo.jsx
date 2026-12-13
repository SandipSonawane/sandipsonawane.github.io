import React, { useState } from "react";
import DemoCard from "./DemoCard";

// GRPO's whole trick in one widget: sample a group of G responses for the
// same question, grade them, and use the group statistics as the baseline:
// A_i = (r_i − mean) / std. No value model anywhere.
const G = 8;

const GrpoAdvantageDemo = () => {
  const [correct, setCorrect] = useState([true, false, false, true, false, false, false, false]);
  const [formatOk, setFormatOk] = useState([true, true, false, true, true, true, false, true]);
  const [useFormat, setUseFormat] = useState(true);

  const rewards = correct.map((c, i) => (c ? 1 : 0) + (useFormat && formatOk[i] ? 0.1 : 0));
  const mean = rewards.reduce((a, b) => a + b, 0) / G;
  const variance = rewards.reduce((a, r) => a + (r - mean) ** 2, 0) / G;
  const std = Math.sqrt(variance);
  const advantages = rewards.map((r) => (std < 1e-8 ? 0 : (r - mean) / std));
  const degenerate = std < 1e-8;

  const toggle = (arr, set, i) => set(arr.map((v, j) => (j === i ? !v : v)));

  return (
    <DemoCard
      title="GRPO: the group is the baseline"
      caption="Click responses to flip their correctness (and format compliance). The punchline cases: make ALL of them correct — every advantage collapses to zero, the question is too easy to teach anything. Same if all are wrong (too hard). GRPO learns only from the spread within a group, which is why training recipes filter for problems the model solves sometimes."
    >
      <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
        <span className="text-xs font-semibold text-base-content/60">
          One question · {G} sampled responses (click to edit)
        </span>
        <label className="flex items-center gap-1.5 text-xs cursor-pointer">
          <input type="checkbox" className="toggle toggle-xs toggle-primary"
            checked={useFormat} onChange={() => setUseFormat(!useFormat)} />
          +0.1 format reward (&lt;think&gt;…&lt;/think&gt; present)
        </label>
      </div>

      <div className="space-y-1 mb-3">
        {rewards.map((r, i) => (
          <div key={i} className="flex items-center gap-2">
            <button onClick={() => toggle(correct, setCorrect, i)}
              className={`w-20 shrink-0 btn btn-xs ${correct[i] ? "btn-success" : "btn-error btn-outline"}`}>
              {correct[i] ? "correct" : "wrong"}
            </button>
            <button onClick={() => toggle(formatOk, setFormatOk, i)}
              disabled={!useFormat}
              className={`w-16 shrink-0 btn btn-xs ${useFormat && formatOk[i] ? "btn-info btn-outline" : "btn-ghost text-base-content/30"}`}>
              {formatOk[i] ? "fmt ✓" : "fmt ✗"}
            </button>
            <span className="w-14 font-mono text-xs text-base-content/60 shrink-0">r={r.toFixed(1)}</span>
            <div className="flex-1 relative h-4 bg-base-200 rounded overflow-hidden">
              <div className="absolute left-1/2 top-0 h-full w-px bg-base-content/30" />
              <div className="absolute top-0 h-full rounded transition-all duration-200"
                style={{
                  left: advantages[i] >= 0 ? "50%" : `${50 + advantages[i] * 20}%`,
                  width: `${Math.abs(advantages[i]) * 20}%`,
                  backgroundColor: advantages[i] >= 0 ? "#10b981" : "#ef4444",
                }} />
            </div>
            <span className={`w-14 font-mono text-xs font-bold shrink-0 text-right ${
              advantages[i] > 0 ? "text-success" : advantages[i] < 0 ? "text-error" : "text-base-content/40"
            }`}>
              {advantages[i] >= 0 ? "+" : ""}{advantages[i].toFixed(2)}
            </span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2 text-center mb-2">
        <div className="p-2 rounded-lg bg-base-200">
          <div className="text-base font-bold font-mono text-primary">{mean.toFixed(2)}</div>
          <div className="text-[10px] uppercase tracking-wider text-base-content/50">group mean (baseline)</div>
        </div>
        <div className="p-2 rounded-lg bg-base-200">
          <div className="text-base font-bold font-mono text-secondary">{std.toFixed(2)}</div>
          <div className="text-[10px] uppercase tracking-wider text-base-content/50">group std</div>
        </div>
        <div className={`p-2 rounded-lg ${degenerate ? "bg-warning/20" : "bg-base-200"}`}>
          <div className="text-base font-bold font-mono">{degenerate ? "0" : "✓"}</div>
          <div className="text-[10px] uppercase tracking-wider text-base-content/50">
            {degenerate ? "no signal — uniform group!" : "learning signal present"}
          </div>
        </div>
      </div>

      <p className="text-[11px] font-mono text-base-content/60 m-0">
        A<sub>i</sub> = (r<sub>i</sub> − mean) / std &nbsp;→&nbsp; tokens of response i get weight A<sub>i</sub> in the policy-gradient update
      </p>
    </DemoCard>
  );
};

export default GrpoAdvantageDemo;
