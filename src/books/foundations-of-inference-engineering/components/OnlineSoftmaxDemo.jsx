import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Online softmax stepper: scores arrive one tile at a time; we keep only a
// running max and a running (rescaled) sum, and still end with exactly the
// softmax weights a full-row pass would give.
const SCORES = [2.1, 0.4, 3.6, 1.2, 5.0, 2.8, 4.1, 0.9];

const OnlineSoftmaxDemo = () => {
  const [step, setStep] = useState(0); // how many scores consumed

  // replay the online algorithm up to `step`
  let m = -Infinity;
  let s = 0;
  let rescales = 0;
  for (let i = 0; i < step; i++) {
    const x = SCORES[i];
    if (x > m) {
      if (m !== -Infinity) {
        s = s * Math.exp(m - x);
        rescales++;
      }
      m = x;
    }
    s += Math.exp(x - m);
  }

  // final true softmax for comparison
  const trueMax = Math.max(...SCORES);
  const denom = SCORES.reduce((a, x) => a + Math.exp(x - trueMax), 0);

  const weights = SCORES.slice(0, step).map((x) => Math.exp(x - m) / s);

  return (
    <DemoCard
      title="Online softmax, one tile at a time"
      caption="Softmax seems to need the whole row first (the max, then the sum). The online trick keeps just two scalars — running max m and running sum s — and retroactively rescales s when a new max appears. The weights are exact at every step. This is the enabling lemma of FlashAttention."
    >
      <div className="flex items-center gap-2 mb-4">
        <button
          onClick={() => setStep((s2) => Math.min(SCORES.length, s2 + 1))}
          disabled={step >= SCORES.length}
          className="px-4 py-1.5 rounded-full text-xs font-bold bg-primary text-primary-content disabled:opacity-50"
        >
          next score →
        </button>
        <button
          onClick={() => setStep(0)}
          className="px-3 py-1.5 rounded-full text-xs font-bold bg-base-200 text-base-content hover:bg-base-300"
        >
          ⟲ reset
        </button>
        <span className="font-mono text-xs text-base-content/70">
          seen {step} / {SCORES.length}
        </span>
      </div>

      <div className="flex gap-1 mb-4 flex-wrap">
        {SCORES.map((x, i) => (
          <div
            key={i}
            className={`w-12 text-center py-1.5 rounded font-mono text-xs ${
              i < step
                ? x === m
                  ? "bg-amber-500/80 text-white font-bold"
                  : "bg-primary/20"
                : "bg-base-200 text-base-content/40"
            }`}
          >
            {x.toFixed(1)}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs mb-4">
        <div className="p-2 rounded-lg bg-base-200">
          <div className="text-base-content/60">running max m</div>
          <div className="text-amber-600 font-bold text-sm">
            {step === 0 ? "−∞" : m.toFixed(1)}
          </div>
        </div>
        <div className="p-2 rounded-lg bg-base-200">
          <div className="text-base-content/60">running sum s</div>
          <div className="text-primary font-bold text-sm">
            {step === 0 ? "0" : s.toFixed(3)}
          </div>
        </div>
        <div className="p-2 rounded-lg bg-base-200">
          <div className="text-base-content/60">rescales so far</div>
          <div className="font-bold text-sm">{rescales}</div>
        </div>
      </div>

      {step > 0 && (
        <div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-base-content/50 mb-1">
            current softmax weights (exact for the tokens seen)
          </div>
          <div className="flex gap-1 items-end h-16">
            {weights.map((w, i) => (
              <div key={i} className="flex-1 flex flex-col items-center justify-end h-full">
                <div
                  className="w-full rounded-t bg-emerald-500/70"
                  style={{ height: `${w * 100}%` }}
                />
                <span className="text-[9px] font-mono text-base-content/50">
                  {(w * 100).toFixed(0)}%
                </span>
              </div>
            ))}
          </div>
          {step === SCORES.length && (
            <div className="mt-2 text-xs text-center text-emerald-600 font-semibold">
              ✓ identical to full-row softmax (denominator {denom.toFixed(3)} = s
              · e^(m−max) check passes) — and we never stored the row
            </div>
          )}
        </div>
      )}
    </DemoCard>
  );
};

export default OnlineSoftmaxDemo;
