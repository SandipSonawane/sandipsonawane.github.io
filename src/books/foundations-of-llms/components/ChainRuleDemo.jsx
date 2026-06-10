import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Step through a sentence one token at a time, multiplying the per-step
// probabilities into a running product — the chain rule made tangible.
const STEPS = [
  { token: "The", p: 0.061 },
  { token: "cat", p: 0.032 },
  { token: "sat", p: 0.118 },
  { token: "on", p: 0.36 },
  { token: "the", p: 0.52 },
  { token: "mat", p: 0.41 },
];

const ChainRuleDemo = () => {
  const [n, setN] = useState(1);

  const revealed = STEPS.slice(0, n);
  const product = revealed.reduce((acc, s) => acc * s.p, 1);
  const oneIn = Math.round(1 / product);

  return (
    <DemoCard
      title="The chain rule, one word at a time"
      caption="Each word multiplies its conditional probability into the total. Notice how a single unlikely word (like “cat” at 3%) drags the whole sentence's probability down — and how quickly even a plausible sentence becomes a one-in-a-million event."
    >
      <div className="flex flex-wrap items-end gap-2 mb-4">
        {revealed.map((s, i) => (
          <div key={i} className="flex flex-col items-center">
            <span className="font-mono text-[10px] text-base-content/60 mb-1">
              {(s.p * 100).toFixed(1)}%
            </span>
            <span className="px-2 py-1 rounded bg-primary/15 border border-primary/40 font-mono text-sm text-base-content">
              {s.token}
            </span>
            {i < revealed.length - 1 && (
              <span className="text-xs text-base-content/40 mt-1">×</span>
            )}
          </div>
        ))}
        {n < STEPS.length && (
          <button
            onClick={() => setN((v) => Math.min(v + 1, STEPS.length))}
            className="px-3 py-1.5 rounded-full text-xs font-bold bg-primary text-primary-content hover:opacity-90 mb-1"
          >
            next word →
          </button>
        )}
        {n >= STEPS.length && (
          <button
            onClick={() => setN(1)}
            className="px-3 py-1.5 rounded-full text-xs font-semibold bg-base-200 hover:bg-base-300 text-base-content mb-1"
          >
            ↺ Reset
          </button>
        )}
      </div>

      <div className="p-3 rounded-lg bg-base-200 font-mono text-sm text-base-content">
        <div>
          Pr(&quot;{revealed.map((s) => s.token).join(" ")}&quot;) ={" "}
          {revealed.map((s) => s.p.toFixed(3)).join(" × ")}
        </div>
        <div className="mt-1">
          = <span className="font-bold text-primary">{product.toExponential(2)}</span>
          <span className="ml-2 text-xs font-sans text-base-content/60">
            (about 1 in {oneIn.toLocaleString()})
          </span>
        </div>
      </div>
    </DemoCard>
  );
};

export default ChainRuleDemo;
