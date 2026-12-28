import React, { useState } from "react";
import DemoCard from "./DemoCard";

// The threshold trade-off on a classification head's scores: two
// overlapping score distributions, one slider, live confusion matrix and
// precision/recall/F1.
const BINS = 40;
const binX = (i) => i / (BINS - 1);
// Score distributions: negatives center 0.32, positives center 0.68.
const negAt = (x) => 90 * Math.exp(-(((x - 0.32) / 0.13) ** 2));
const posAt = (x) => 70 * Math.exp(-(((x - 0.68) / 0.14) ** 2));

const W = 360, H = 150;
const px = (x) => 15 + x * (W - 30);
const py = (y) => H - 25 - (y / 95) * (H - 45);

const path = (f) => {
  const pts = [];
  for (let i = 0; i < BINS; i++) pts.push(`${px(binX(i)).toFixed(1)},${py(f(binX(i))).toFixed(1)}`);
  return `M ${px(0)} ${py(0)} L ${pts.join(" L ")} L ${px(1)} ${py(0)} Z`;
};

const PrecisionRecallDemo = () => {
  const [thr, setThr] = useState(0.5);

  let tp = 0, fp = 0, fn = 0, tn = 0;
  for (let i = 0; i < BINS; i++) {
    const x = binX(i);
    if (x >= thr) { tp += posAt(x); fp += negAt(x); }
    else { fn += posAt(x); tn += negAt(x); }
  }
  const precision = tp / (tp + fp || 1);
  const recall = tp / (tp + fn || 1);
  const f1 = (2 * precision * recall) / (precision + recall || 1);

  return (
    <DemoCard
      title="One threshold, two kinds of wrong"
      caption="A classification head outputs calibrated scores (Ch. 9) — but a decision needs a threshold, and the threshold is a policy choice, not a math one. Slide it right: precision rises (few false alarms) while recall falls (missed cases). For sepsis screening you'd sit far left; for auto-deleting “spam,” far right. F1 is the harmonic compromise."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto">
        <path d={path(negAt)} fill="#f43f5e" opacity="0.25" />
        <path d={path(posAt)} fill="#10b981" opacity="0.25" />
        <line x1={px(thr)} y1={py(95)} x2={px(thr)} y2={py(0)} stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x={px(thr)} y="12" textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.7">
          threshold {thr.toFixed(2)}
        </text>
        <text x={px(0.18)} y={py(60)} textAnchor="middle" fontSize="9" fill="#f43f5e">negatives</text>
        <text x={px(0.82)} y={py(50)} textAnchor="middle" fontSize="9" fill="#10b981">positives</text>
        <text x={px(0.5)} y={H - 6} textAnchor="middle" fontSize="8.5" fill="currentColor" opacity="0.5">head score →</text>
      </svg>

      <input
        type="range" min="0.05" max="0.95" step="0.01" value={thr}
        onChange={(e) => setThr(Number(e.target.value))}
        className="range range-xs range-primary w-full mb-3"
      />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center mb-3">
        {[
          { label: "true pos", v: tp, c: "text-emerald-600" },
          { label: "false pos", v: fp, c: "text-rose-500" },
          { label: "false neg", v: fn, c: "text-rose-500" },
          { label: "true neg", v: tn, c: "text-emerald-600" },
        ].map((cell) => (
          <div key={cell.label} className="p-2 rounded-lg bg-base-200">
            <div className={`font-mono text-sm font-bold ${cell.c}`}>{Math.round(cell.v)}</div>
            <div className="text-[9px] text-base-content/60">{cell.label}</div>
          </div>
        ))}
      </div>

      <div className="flex gap-4 flex-wrap font-mono text-sm text-base-content">
        <span>precision = <b className="text-primary">{(precision * 100).toFixed(0)}%</b></span>
        <span>recall = <b className="text-primary">{(recall * 100).toFixed(0)}%</b></span>
        <span>F1 = <b className="text-primary">{(f1 * 100).toFixed(0)}%</b></span>
      </div>
    </DemoCard>
  );
};

export default PrecisionRecallDemo;
