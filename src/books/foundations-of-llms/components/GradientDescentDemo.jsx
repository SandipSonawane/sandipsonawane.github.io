import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Walk a ball down a 1-D loss curve with a learning-rate slider. Big steps
// overshoot, tiny steps crawl — the whole tension of training in one knob.
const loss = (w) => 0.1 * (w - 3) * (w - 3) + 0.5;
const grad = (w) => 0.2 * (w - 3);

const W_MIN = -4;
const W_MAX = 10;

const toX = (w) => ((w - W_MIN) / (W_MAX - W_MIN)) * 280 + 10;
const toY = (l) => 150 - (l / 5.5) * 130;

const curvePath = () => {
  const pts = [];
  for (let w = W_MIN; w <= W_MAX; w += 0.25) {
    pts.push(`${toX(w).toFixed(1)},${toY(loss(w)).toFixed(1)}`);
  }
  return `M ${pts.join(" L ")}`;
};

const GradientDescentDemo = () => {
  const [w, setW] = useState(-3);
  const [lr, setLr] = useState(2);
  const [steps, setSteps] = useState(0);

  const step = () => {
    setW((cur) => cur - lr * grad(cur));
    setSteps((s) => s + 1);
  };

  const reset = () => { setW(-3); setSteps(0); };

  const clampedW = Math.max(W_MIN, Math.min(W_MAX, w));
  const converged = Math.abs(w - 3) < 0.05;

  return (
    <DemoCard
      title="Learning = rolling downhill"
      caption="Each step moves the weight against the slope, scaled by the learning rate η. Try η = 2 (smooth descent), η = 9 (oscillates across the valley), and η = 11 (diverges — the step is bigger than the valley)."
    >
      <svg viewBox="0 0 300 165" className="w-full max-w-md mx-auto">
        <path d={curvePath()} fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" />
        {/* minimum marker */}
        <line x1={toX(3)} y1={toY(loss(3))} x2={toX(3)} y2="155" stroke="#10b981" strokeWidth="1" strokeDasharray="3 3" />
        <text x={toX(3)} y="163" textAnchor="middle" fontSize="8" fill="#10b981">best w</text>
        {/* the ball */}
        <circle
          cx={toX(clampedW)}
          cy={toY(loss(clampedW))}
          r="7"
          fill="#3b82f6"
          className="transition-all duration-300"
        />
        <text x="292" y="160" textAnchor="end" fontSize="8" fill="currentColor" opacity="0.5">weight w →</text>
        <text x="12" y="14" fontSize="8" fill="currentColor" opacity="0.5">loss L(w)</text>
      </svg>

      <label className="block text-xs font-semibold text-base-content mt-2 mb-1">
        learning rate η = <span className="font-mono text-primary">{lr.toFixed(1)}</span>
      </label>
      <input
        type="range" min="0.5" max="11" step="0.5" value={lr}
        onChange={(e) => setLr(Number(e.target.value))}
        className="range range-xs range-primary w-full"
      />

      <div className="flex items-center gap-3 mt-3 flex-wrap">
        <button
          onClick={step}
          className="px-4 py-1.5 text-xs font-bold rounded-full bg-primary text-primary-content hover:opacity-90"
        >
          Take a gradient step
        </button>
        <button
          onClick={reset}
          className="px-3 py-1.5 text-xs font-semibold rounded-full bg-base-200 hover:bg-base-300 text-base-content"
        >
          ↺ Reset
        </button>
        <span className="font-mono text-xs text-base-content/70">
          step {steps} · w = {w.toFixed(2)} · loss = {loss(w) > 999 ? "💥" : loss(w).toFixed(3)}
          {converged && <span className="ml-1 text-emerald-600 font-bold">converged ✓</span>}
        </span>
      </div>
    </DemoCard>
  );
};

export default GradientDescentDemo;
