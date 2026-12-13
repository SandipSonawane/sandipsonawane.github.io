import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Show a pathological training/validation loss curve; the reader diagnoses
// it, then sees the named condition and prescribed fixes.
const CASES = [
  {
    train: (x) => 0.9 - 0.75 * x + 0.02 * Math.sin(x * 20),
    val: (x) => (x < 0.35 ? 0.95 - 0.8 * x : 0.67 + 0.5 * (x - 0.35)),
    options: ["Underfitting", "Overfitting", "Learning rate too high", "Vanishing gradients"],
    answer: 1,
    dx: "Overfitting: training loss keeps falling while validation loss bottoms out and rises. Fixes: early stopping at the inflection, dropout, regularization, more data.",
  },
  {
    train: (x) => 0.85 - 0.15 * x,
    val: (x) => 0.88 - 0.14 * x,
    options: ["Overfitting", "Healthy convergence", "Underfitting", "Exploding gradients"],
    answer: 2,
    dx: "Underfitting: both losses stay high and close together. The model lacks capacity — add layers/features, train longer, reduce regularization. More data will not help.",
  },
  {
    train: (x) => 0.5 + 0.35 * Math.sin(x * 25) * (0.5 + x),
    val: (x) => 0.55 + 0.35 * Math.sin(x * 25 + 1) * (0.5 + x),
    options: ["Healthy convergence", "Underfitting", "Learning rate too high", "Overfitting"],
    answer: 2,
    dx: "Learning rate too high: the loss oscillates and diverges instead of descending — each step overshoots the minimum. Lower the learning rate (or clip gradients if it spikes to NaN).",
  },
  {
    train: (x) => (x < 0.25 ? 0.9 - 1.2 * x : 0.6 - 0.02 * (x - 0.25)),
    val: (x) => (x < 0.25 ? 0.92 - 1.15 * x : 0.63 - 0.02 * (x - 0.25)),
    options: ["Overfitting", "Vanishing gradients / plateau", "Learning rate too low", "Healthy convergence"],
    answer: 1,
    dx: "A hard plateau after early progress, with both curves stuck: gradients have vanished (deep net + saturating activations) — or the optimizer is trapped. Fixes: ReLU activations, batch norm, residual connections; for RNNs, switch to LSTM/GRU.",
  },
  {
    train: (x) => 0.9 - 0.78 * x + 0.015 * Math.sin(x * 15),
    val: (x) => 0.92 - 0.76 * x + 0.02 * Math.sin(x * 13 + 2),
    options: ["Overfitting", "Underfitting", "Healthy convergence", "Learning rate too high"],
    answer: 2,
    dx: "Healthy: both losses descend together to a low value with a small, stable gap. Nothing to fix — save the checkpoint and evaluate on the test set.",
  },
];

const LossCurveClinicDemo = () => {
  const [ci, setCi] = useState(0);
  const [picked, setPicked] = useState(null);
  const c = CASES[ci];

  const W = 420;
  const H = 130;
  const line = (fn, n = 80) =>
    Array.from({ length: n + 1 }, (_, i) => {
      const x = i / n;
      const y = Math.max(0.02, Math.min(1.05, fn(x)));
      return `${(x * W).toFixed(1)},${(H - y * (H - 10)).toFixed(1)}`;
    }).join(" ");

  return (
    <DemoCard
      title="Loss-curve clinic"
      caption="Blue = training loss, orange = validation loss, x-axis = epochs. Every ‘look at this plot’ exam question is one of these five silhouettes."
    >
      <div className="flex justify-between items-center mb-2 text-xs text-base-content/60">
        <span>
          Patient {ci + 1} of {CASES.length}
        </span>
        <span className="flex gap-3">
          <span className="text-info font-bold">— train</span>
          <span className="text-warning font-bold">— validation</span>
        </span>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full mb-3 rounded bg-base-200/40">
        <polyline points={line(c.train)} fill="none" className="stroke-info" strokeWidth="2" />
        <polyline points={line(c.val)} fill="none" className="stroke-warning" strokeWidth="2" />
      </svg>

      <div className="grid gap-1.5 mb-3">
        {c.options.map((opt, i) => {
          let cls = "btn-ghost border border-base-300";
          if (picked !== null) {
            if (i === c.answer) cls = "btn-success";
            else if (i === picked) cls = "btn-error";
            else cls = "btn-ghost border border-base-300 opacity-50";
          }
          return (
            <button
              key={opt}
              onClick={() => picked === null && setPicked(i)}
              className={`btn btn-sm justify-start normal-case font-normal ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="p-3 rounded-lg border border-base-300 bg-base-200/50 text-xs text-base-content/80 mb-2">
          {c.dx}
        </div>
      )}

      <button
        className="btn btn-primary btn-sm"
        onClick={() => {
          setCi((ci + 1) % CASES.length);
          setPicked(null);
        }}
        disabled={picked === null}
      >
        Next patient →
      </button>
    </DemoCard>
  );
};

export default LossCurveClinicDemo;
