import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Why attention divides by sqrt(d_k): scale the same scores up and watch
// softmax saturate into winner-take-all.
const BASE = [
  { label: "animal", s: 2.0 },
  { label: "street", s: 1.2 },
  { label: "cross", s: 0.6 },
  { label: "the", s: 0.1 },
  { label: "because", s: -0.5 },
];

const softmax = (scores) => {
  const m = Math.max(...scores);
  const exps = scores.map((x) => Math.exp(x - m));
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map((e) => e / sum);
};

const SoftmaxScaleDemo = () => {
  const [scale, setScale] = useState(1);

  const probs = softmax(BASE.map((b) => b.s * scale));
  const top = Math.max(...probs);
  const saturated = top > 0.95;

  return (
    <DemoCard
      title="Why divide by √dₖ? Watch softmax saturate"
      caption="These are the same five scores, multiplied by a growing factor — which is what happens naturally as dₖ grows, since dot products sum more terms. Past a point, one token takes the whole budget and the gradient signal to everyone else dies. Dividing by √dₖ holds the scale near 1."
    >
      <label className="block text-xs font-semibold text-base-content mb-1">
        score magnitude ×{" "}
        <span className="font-mono text-primary">{scale.toFixed(1)}</span>
        <span className="ml-2 font-normal text-base-content/60">
          (unscaled dot products grow like √dₖ)
        </span>
      </label>
      <input
        type="range" min="0.2" max="8" step="0.2" value={scale}
        onChange={(e) => setScale(Number(e.target.value))}
        className="range range-xs range-primary w-full mb-4"
      />

      <div className="flex flex-col gap-2">
        {BASE.map((b, i) => (
          <div key={b.label} className="flex items-center gap-3">
            <span className="w-20 shrink-0 text-right font-mono text-sm text-base-content">
              {b.label}
            </span>
            <div className="flex-1 h-5 rounded bg-base-200 overflow-hidden">
              <div
                className="h-full rounded bg-primary/70 transition-all duration-200"
                style={{ width: `${probs[i] * 100}%` }}
              />
            </div>
            <span className="w-14 shrink-0 font-mono text-xs text-base-content/60">
              {(probs[i] * 100).toFixed(1)}%
            </span>
          </div>
        ))}
      </div>

      <p className="mt-3 text-sm">
        {saturated ? (
          <span className="font-semibold text-rose-500">
            ⚠ saturated — winner-take-all, gradients to the other tokens ≈ 0
          </span>
        ) : top > 0.75 ? (
          <span className="font-semibold text-amber-500">
            getting sharp — the blend is mostly one token now
          </span>
        ) : (
          <span className="font-semibold text-emerald-600">
            ✓ healthy mix — every token still contributes and learns
          </span>
        )}
      </p>
    </DemoCard>
  );
};

export default SoftmaxScaleDemo;
