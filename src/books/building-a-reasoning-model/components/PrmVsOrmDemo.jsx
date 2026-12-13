import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Outcome reward model vs process reward model on a 5-step solution
// with a planted error: the ORM sees one number at the end; the PRM
// localizes the first bad step.
const STEPS = [
  "Restate: 3 workers build a wall in 12 days; how long for 9 workers?",
  "Total work = 3 × 12 = 36 worker-days.",
  "With 9 workers: time = 36 ⁄ 9 = 4 days.",
  "Sanity check: more workers ⇒ less time. 4 < 12 ✓",
  "Final answer: 4 days.",
];

const PrmVsOrmDemo = () => {
  const [errAt, setErrAt] = useState(2);
  const [noErr, setNoErr] = useState(false);

  const prmScores = STEPS.map((_, i) => {
    if (noErr) return 0.9 - i * 0.02;
    if (i < errAt) return 0.9 - i * 0.02;
    if (i === errAt) return 0.15;
    return 0.25; // downstream of a bad step everything is suspect
  });
  const ormScore = noErr ? 0.91 : 0.2;

  return (
    <DemoCard
      title="One number at the end vs a score per step"
      caption="Both models flag the bad solution — but only the PRM tells you WHERE it went bad, which is what lets a search procedure truncate at the failure, keep the valid prefix, and resample from there instead of discarding the whole chain."
    >
      <div className="flex items-center gap-2 mb-3 flex-wrap">
        <span className="text-xs font-semibold">Plant an error at step:</span>
        {STEPS.map((_, i) =>
          i > 0 && i < 4 ? (
            <button key={i}
              onClick={() => { setErrAt(i); setNoErr(false); }}
              className={`btn btn-xs ${!noErr && errAt === i ? "btn-error" : "btn-outline"}`}>
              {i + 1}
            </button>
          ) : null
        )}
        <button onClick={() => setNoErr(true)}
          className={`btn btn-xs ${noErr ? "btn-success" : "btn-outline"}`}>
          no error
        </button>
      </div>

      <div className="space-y-1.5 mb-3">
        {STEPS.map((s, i) => {
          const bad = !noErr && i === errAt;
          const tainted = !noErr && i > errAt;
          return (
            <div key={i} className="flex items-center gap-2">
              <span className={`flex-1 text-xs font-mono p-1.5 rounded border ${
                bad ? "border-error/60 bg-error/10" : tainted ? "border-warning/40 bg-warning/5" : "border-base-300"
              }`}>
                {bad ? s.replace("36 ⁄ 9 = 4", "36 ⁄ 9 = 6").replace("× 12 = 36", "+ 12 = 15").replace("4 < 12 ✓", "6 > 12 ✓?") : s}
              </span>
              <div className="w-24 h-3.5 bg-base-200 rounded overflow-hidden shrink-0">
                <div className="h-full rounded transition-all duration-300"
                  style={{
                    width: `${prmScores[i] * 100}%`,
                    backgroundColor: prmScores[i] > 0.6 ? "#10b981" : prmScores[i] > 0.3 ? "#f59e0b" : "#ef4444",
                  }} />
              </div>
              <span className="w-10 font-mono text-[11px] text-base-content/60 shrink-0">
                {prmScores[i].toFixed(2)}
              </span>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-3 text-center">
        <div className="p-2.5 rounded-lg bg-base-200">
          <div className="text-[10px] uppercase tracking-wider text-base-content/50 mb-0.5">
            Outcome RM (whole solution)
          </div>
          <div className="text-xl font-bold font-mono" style={{ color: ormScore > 0.5 ? "#10b981" : "#ef4444" }}>
            {ormScore.toFixed(2)}
          </div>
          <div className="text-[11px] text-base-content/60">verdict only — no location</div>
        </div>
        <div className="p-2.5 rounded-lg bg-base-200">
          <div className="text-[10px] uppercase tracking-wider text-base-content/50 mb-0.5">
            Process RM (per step)
          </div>
          <div className="text-xl font-bold font-mono text-primary">
            {noErr ? "all ✓" : `step ${errAt + 1} ✗`}
          </div>
          <div className="text-[11px] text-base-content/60">
            {noErr ? "full chain usable" : `prefix 1–${errAt} reusable for resampling`}
          </div>
        </div>
      </div>
    </DemoCard>
  );
};

export default PrmVsOrmDemo;
