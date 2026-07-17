import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Plot each activation function and show where the exam expects you to
// use it (and where it breaks).
const FNS = [
  {
    name: "ReLU",
    fn: (x) => Math.max(0, x),
    range: "[0, ∞)",
    use: "Hidden layers — the modern default",
    warn: "Neurons can ‘die’ (stuck at 0). Leaky ReLU adds a small negative slope to fix it.",
  },
  {
    name: "Leaky ReLU",
    fn: (x) => (x > 0 ? x : 0.1 * x),
    range: "(−∞, ∞)",
    use: "Hidden layers when dying ReLUs are a problem",
    warn: "Same speed as ReLU; the 0.1 slope keeps gradients alive for negative inputs.",
  },
  {
    name: "Sigmoid",
    fn: (x) => 1 / (1 + Math.exp(-x)),
    range: "(0, 1)",
    use: "Output layer for binary (and per-class multilabel) probabilities",
    warn: "Flat tails ⇒ vanishing gradients in deep hidden stacks — don't use it there.",
  },
  {
    name: "Tanh",
    fn: (x) => Math.tanh(x),
    range: "(−1, 1)",
    use: "Zero-centered squashing; the classic RNN hidden activation",
    warn: "Saturates like sigmoid — same vanishing-gradient risk in deep stacks.",
  },
  {
    name: "Softmax",
    fn: null,
    range: "probabilities summing to 1",
    use: "Output layer for multiclass (pick exactly one class)",
    warn: "Operates on a vector, not a single value — it exponentiates and normalizes all class scores together.",
  },
];

const ActivationExplorerDemo = () => {
  const [idx, setIdx] = useState(0);
  const f = FNS[idx];

  const W = 420;
  const H = 140;
  const xr = 4; // plot from -4..4
  const yr = 2.2;
  const toSvg = (x, y) => [((x + xr) / (2 * xr)) * W, H / 2 - (y / yr) * (H / 2)];

  let path = null;
  if (f.fn) {
    path = Array.from({ length: 121 }, (_, i) => {
      const x = -xr + (i / 120) * 2 * xr;
      const [sx, sy] = toSvg(x, Math.max(-yr, Math.min(yr, f.fn(x))));
      return `${i === 0 ? "M" : "L"}${sx.toFixed(1)},${sy.toFixed(1)}`;
    }).join(" ");
  }

  // softmax bars for a fixed logit vector
  const logits = [2.1, 0.4, -1.0, 1.2];
  const exps = logits.map((l) => Math.exp(l));
  const Z = exps.reduce((a, b) => a + b, 0);
  const probs = exps.map((e) => e / Z);

  return (
    <DemoCard
      title="The activation zoo"
      caption="The exam mapping to memorize: ReLU in hidden layers; sigmoid for binary output; softmax for multiclass output; one sigmoid per class for multilabel."
    >
      <div className="flex flex-wrap gap-1 mb-3">
        {FNS.map((x, i) => (
          <button
            key={x.name}
            onClick={() => setIdx(i)}
            className={`btn btn-xs ${i === idx ? "btn-primary" : "btn-ghost border border-base-300"}`}
          >
            {x.name}
          </button>
        ))}
      </div>

      {f.fn ? (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full mb-3 rounded bg-base-200/40">
          <line x1={W / 2} y1="0" x2={W / 2} y2={H} className="stroke-base-content/20" strokeWidth="1" />
          <line x1="0" y1={H / 2} x2={W} y2={H / 2} className="stroke-base-content/20" strokeWidth="1" />
          <path d={path} fill="none" className="stroke-primary" strokeWidth="2.5" />
        </svg>
      ) : (
        <div className="mb-3 p-3 rounded bg-base-200/40">
          <div className="text-xs text-base-content/60 mb-2 font-mono">
            logits [2.1, 0.4, −1.0, 1.2] → softmax:
          </div>
          {probs.map((p, i) => (
            <div key={i} className="flex items-center gap-2 mb-1">
              <span className="text-xs font-mono w-14">class {i + 1}</span>
              <div className="flex-1 h-3 rounded-full bg-base-200 overflow-hidden">
                <div className="h-full rounded-full bg-primary" style={{ width: `${p * 100}%` }} />
              </div>
              <span className="text-xs font-mono w-12 text-right">{(p * 100).toFixed(0)}%</span>
            </div>
          ))}
        </div>
      )}

      <div className="grid gap-1.5 text-xs">
        <div className="p-2 rounded bg-base-200/60">
          <span className="text-base-content/50">Output range:</span>{" "}
          <span className="font-mono">{f.range}</span>
        </div>
        <div className="p-2 rounded bg-success/10 border border-success/30">{f.use}</div>
        <div className="p-2 rounded bg-warning/10 border border-warning/30">{f.warn}</div>
      </div>
    </DemoCard>
  );
};

export default ActivationExplorerDemo;
