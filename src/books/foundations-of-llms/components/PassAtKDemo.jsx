import React, { useState } from "react";
import DemoCard from "./DemoCard";

// pass@k for code evaluation: a model that solves a problem with
// probability p per attempt passes within k samples with 1 - (1-p)^k.
const W = 360, H = 170;
const K_MAX = 100;
const px = (k) => 35 + (Math.log10(k) / Math.log10(K_MAX)) * (W - 55);
const py = (y) => H - 30 - y * (H - 55);

const curvePath = (p) => {
  const pts = [];
  for (let k = 1; k <= K_MAX; k += k < 10 ? 1 : 5) {
    pts.push(`${px(k).toFixed(1)},${py(1 - Math.pow(1 - p, k)).toFixed(1)}`);
  }
  return `M ${pts.join(" L ")}`;
};

const PassAtKDemo = () => {
  const [p, setP] = useState(0.1);
  const [k, setK] = useState(10);

  const passK = 1 - Math.pow(1 - p, k);

  return (
    <DemoCard
      title="pass@k: many tries change everything"
      caption="Code is graded by RUNNING it against tests, and labs sample many candidates per problem. A model that solves a problem only 10% of the time per attempt passes within 50 attempts 99.5% of the time — which is why pass@1 and pass@100 describe nearly different models, and why every code benchmark must state its k. (Log-scaled x-axis.)"
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto">
        {/* axes */}
        <line x1={px(1)} y1={py(0)} x2={px(K_MAX)} y2={py(0)} stroke="currentColor" strokeOpacity="0.25" />
        <line x1={px(1)} y1={py(0)} x2={px(1)} y2={py(1)} stroke="currentColor" strokeOpacity="0.25" />
        {[1, 10, 100].map((t) => (
          <text key={t} x={px(t)} y={H - 14} textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.5">k={t}</text>
        ))}
        <text x="8" y="16" fontSize="9" fill="currentColor" opacity="0.5">pass@k</text>
        {[0.5, 1].map((y) => (
          <line key={y} x1={px(1)} y1={py(y)} x2={px(K_MAX)} y2={py(y)} stroke="currentColor" strokeOpacity="0.08" />
        ))}

        <path d={curvePath(p)} fill="none" stroke="#3b82f6" strokeWidth="2.5" />
        <circle cx={px(k)} cy={py(passK)} r="6" fill="#10b981" />
        <text x={px(k)} y={py(passK) - 10} textAnchor="middle" fontSize="10" fill="#10b981" fontWeight="700">
          {(passK * 100).toFixed(1)}%
        </text>
      </svg>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 mt-1">
        <div>
          <label className="block text-xs font-semibold text-base-content mb-1">
            per-attempt solve rate p = <span className="font-mono text-primary">{(p * 100).toFixed(0)}%</span>
          </label>
          <input type="range" min="0.02" max="0.9" step="0.01" value={p}
            onChange={(e) => setP(Number(e.target.value))}
            className="range range-xs range-primary w-full" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-base-content mb-1">
            attempts k = <span className="font-mono text-primary">{k}</span>
          </label>
          <input type="range" min="1" max="100" step="1" value={k}
            onChange={(e) => setK(Number(e.target.value))}
            className="range range-xs range-success w-full" />
        </div>
      </div>

      <p className="mt-2 font-mono text-sm text-base-content">
        pass@{k} = 1 − (1 − {p.toFixed(2)})<sup>{k}</sup> ={" "}
        <span className="font-bold text-primary">{(passK * 100).toFixed(1)}%</span>
      </p>
    </DemoCard>
  );
};

export default PassAtKDemo;
