import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Slide model complexity and watch train/test error curves + the fit
// silhouette move between underfitting and overfitting.
const LEVELS = [
  {
    name: "Way too simple",
    train: 0.42,
    test: 0.45,
    label: "Underfitting (high bias)",
    cls: "text-warning",
    fix: "Bad everywhere: the model can't even fit the training data. Add features, add complexity, reduce regularization. More data will NOT help.",
    curve: (x) => 0.5,
  },
  {
    name: "Too simple",
    train: 0.25,
    test: 0.28,
    label: "Still underfitting",
    cls: "text-warning",
    fix: "Better, but both errors remain high and close together — capacity is still the bottleneck.",
    curve: (x) => 0.2 + 0.6 * x,
  },
  {
    name: "About right",
    train: 0.1,
    test: 0.12,
    label: "Good fit",
    cls: "text-success",
    fix: "Low training error, low test error, small gap. This is the target: enough capacity for the pattern, not enough to memorize noise.",
    curve: (x) => 0.5 - 0.35 * Math.sin(x * Math.PI * 2) * (1 - x * 0.3),
  },
  {
    name: "Too flexible",
    train: 0.04,
    test: 0.22,
    label: "Overfitting begins (variance)",
    cls: "text-error",
    fix: "The gap opens: training error keeps falling while test error rises. Regularize, simplify, add data, or stop earlier.",
    curve: (x) =>
      0.5 - 0.35 * Math.sin(x * Math.PI * 2) - 0.08 * Math.sin(x * Math.PI * 9),
  },
  {
    name: "Memorizing noise",
    train: 0.01,
    test: 0.38,
    label: "Severe overfitting (high variance)",
    cls: "text-error",
    fix: "Near-zero training error, terrible test error. The model is a lookup table of the training set. Every anti-overfitting tool applies: more data, regularization, dropout, early stopping, fewer features.",
    curve: (x) =>
      0.5 -
      0.35 * Math.sin(x * Math.PI * 2) -
      0.13 * Math.sin(x * Math.PI * 17) -
      0.05 * Math.sin(x * Math.PI * 31),
  },
];

const Bar = ({ label, value, cls }) => (
  <div className="mb-2">
    <div className="flex justify-between text-xs font-semibold mb-0.5">
      <span>{label}</span>
      <span className="font-mono text-base-content/60">{(value * 100).toFixed(0)}%</span>
    </div>
    <div className="h-2 rounded-full bg-base-200 overflow-hidden">
      <div className={`h-full rounded-full ${cls}`} style={{ width: `${value * 200}%` }} />
    </div>
  </div>
);

const BiasVarianceDemo = () => {
  const [idx, setIdx] = useState(2);
  const lvl = LEVELS[idx];

  const W = 420;
  const H = 110;
  const pts = Array.from({ length: 81 }, (_, i) => {
    const x = i / 80;
    return `${x * W},${lvl.curve(x) * H}`;
  }).join(" ");

  return (
    <DemoCard
      title="The bias-variance dial"
      caption="The line is the model's fitted function on a noisy sine-ish dataset. Underfit models miss the wave; overfit models chase every noise wiggle. The exam's fixes always push this dial toward the middle."
    >
      <input
        type="range"
        min="0"
        max={LEVELS.length - 1}
        step="1"
        value={idx}
        onChange={(e) => setIdx(Number(e.target.value))}
        className="range range-xs range-primary w-full"
      />
      <div className="flex justify-between text-[10px] text-base-content/50 mb-3">
        <span>simple</span>
        <span className={`font-bold ${lvl.cls}`}>{lvl.label}</span>
        <span>complex</span>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full mb-3 rounded bg-base-200/40">
        <polyline points={pts} fill="none" className="stroke-primary" strokeWidth="2" />
      </svg>

      <Bar label="Training error" value={lvl.train} cls="bg-info" />
      <Bar label="Test error" value={lvl.test} cls="bg-error" />

      <div className="p-3 rounded-lg border border-base-300 bg-base-200/50 text-xs text-base-content/80">
        {lvl.fix}
      </div>
    </DemoCard>
  );
};

export default BiasVarianceDemo;
