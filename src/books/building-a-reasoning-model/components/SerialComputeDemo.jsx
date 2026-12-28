import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Decomposing one hard problem into k easier steps: per-step success
// rises as steps get smaller, but errors compound across the chain.
// success(k) = q(D/k, c)^k with a logistic per-step success model.
const W = 380, H = 170;
const px = (k) => 35 + ((k - 1) / 11) * (W - 55);
const py = (y) => H - 28 - y * (H - 50);

const stepSuccess = (difficulty, capability) =>
  1 / (1 + Math.exp((difficulty - capability) / 0.9));

const chainSuccess = (D, k, c) => Math.pow(stepSuccess(D / k, c), k);

const SerialComputeDemo = () => {
  const [D, setD] = useState(7); // problem difficulty
  const [c, setC] = useState(2.2); // model capability
  const [k, setK] = useState(4); // steps in the chain

  const pts = [];
  for (let kk = 1; kk <= 12; kk++) {
    pts.push(`${px(kk).toFixed(1)},${py(chainSuccess(D, kk, c)).toFixed(1)}`);
  }
  const q = stepSuccess(D / k, c);
  const overall = chainSuccess(D, k, c);

  return (
    <DemoCard
      title="Why decomposition wins (and when it can't)"
      caption="A problem of fixed difficulty is split into k steps. Smaller steps are individually easier (logistic in difficulty vs capability), but the chain only succeeds if EVERY step does. Strong models gain hugely from decomposing; for weak models even tiny steps stay error-prone, and compounding erases the benefit — chain-of-thought's gains only show up at scale."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto">
        <line x1={px(1)} y1={py(0)} x2={px(12)} y2={py(0)} stroke="currentColor" strokeOpacity="0.25" />
        <line x1={px(1)} y1={py(0)} x2={px(1)} y2={py(1)} stroke="currentColor" strokeOpacity="0.25" />
        {[1, 4, 8, 12].map((t) => (
          <text key={t} x={px(t)} y={H - 12} textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.5">k={t}</text>
        ))}
        {[0.5, 1].map((y) => (
          <line key={y} x1={px(1)} y1={py(y)} x2={px(12)} y2={py(y)} stroke="currentColor" strokeOpacity="0.08" />
        ))}
        <text x="6" y="14" fontSize="9" fill="currentColor" opacity="0.5">P(solve)</text>
        <path d={`M ${pts.join(" L ")}`} fill="none" stroke="#3b82f6" strokeWidth="2.5" />
        <circle cx={px(k)} cy={py(overall)} r="6" fill="#10b981" />
        <text x={px(k)} y={py(overall) - 10} textAnchor="middle" fontSize="10" fill="#10b981" fontWeight="700">
          {(overall * 100).toFixed(0)}%
        </text>
      </svg>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-4 gap-y-2 mt-1">
        <div>
          <label className="block text-xs font-semibold mb-1">
            problem difficulty = <span className="font-mono text-primary">{D.toFixed(1)}</span>
          </label>
          <input type="range" min="2" max="10" step="0.5" value={D}
            onChange={(e) => setD(Number(e.target.value))}
            className="range range-xs range-error w-full" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">
            model capability = <span className="font-mono text-primary">{c.toFixed(1)}</span>
          </label>
          <input type="range" min="0.5" max="6" step="0.1" value={c}
            onChange={(e) => setC(Number(e.target.value))}
            className="range range-xs range-primary w-full" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">
            steps k = <span className="font-mono text-primary">{k}</span>
          </label>
          <input type="range" min="1" max="12" step="1" value={k}
            onChange={(e) => setK(Number(e.target.value))}
            className="range range-xs range-success w-full" />
        </div>
      </div>

      <p className="mt-2 font-mono text-sm">
        per-step: {(q * 100).toFixed(1)}% → chain of {k}:{" "}
        <span className="font-bold text-primary">{(overall * 100).toFixed(1)}%</span>
        <span className="text-base-content/50"> · ~{k * 20} thinking tokens</span>
      </p>
    </DemoCard>
  );
};

export default SerialComputeDemo;
