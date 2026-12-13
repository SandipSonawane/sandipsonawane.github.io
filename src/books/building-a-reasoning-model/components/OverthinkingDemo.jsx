import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Accuracy vs thinking length by task difficulty: easy tasks show the
// inverted-U (overthinking hurts), hard tasks keep climbing.
const BUDGETS = [256, 512, 1024, 2048, 4096, 8192, 16384];
const CURVES = {
  easy: { label: "Easy (2-step problem)", acc: [90, 95, 96, 95, 93, 90, 87], color: "#10b981" },
  medium: { label: "Medium (5-step problem)", acc: [40, 55, 68, 78, 82, 83, 83], color: "#3b82f6" },
  hard: { label: "Hard (competition level)", acc: [12, 18, 26, 38, 52, 64, 70], color: "#ef4444" },
};

const W = 380, H = 165;
const px = (i) => 40 + (i / (BUDGETS.length - 1)) * (W - 60);
const py = (y) => H - 26 - (y / 100) * (H - 48);

const OverthinkingDemo = () => {
  const [diff, setDiff] = useState("easy");
  const [bIdx, setBIdx] = useState(4);

  const c = CURVES[diff];
  const acc = c.acc[bIdx];
  const cost = BUDGETS[bIdx] / 1024; // relative cost units
  const best = Math.max(...c.acc);
  const overthinking = acc < best - 1 && bIdx > c.acc.indexOf(best);

  return (
    <DemoCard
      title="The inverted U of overthinking"
      caption="On easy problems, accuracy PEAKS early and then sags: extra deliberation gives the model more chances to second-guess a correct first pass, while cost keeps climbing linearly. On hard problems the curve never bends — spend away. The skill is matching the curve to the question."
    >
      <div className="flex gap-1.5 flex-wrap mb-2">
        {Object.entries(CURVES).map(([k, v]) => (
          <button key={k} onClick={() => setDiff(k)}
            className={`btn btn-xs ${diff === k ? "btn-primary" : "btn-outline"}`}>
            {v.label}
          </button>
        ))}
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto">
        <line x1={px(0)} y1={py(0)} x2={px(BUDGETS.length - 1)} y2={py(0)} stroke="currentColor" strokeOpacity="0.25" />
        <line x1={px(0)} y1={py(0)} x2={px(0)} y2={py(100)} stroke="currentColor" strokeOpacity="0.25" />
        {BUDGETS.map((b, i) => (
          <text key={b} x={px(i)} y={H - 10} textAnchor="middle" fontSize="8" fill="currentColor" opacity="0.5">
            {b >= 1024 ? `${b / 1024}k` : b}
          </text>
        ))}
        <text x="6" y="14" fontSize="9" fill="currentColor" opacity="0.5">accuracy</text>
        {/* cost line */}
        <line x1={px(0)} y1={py(4)} x2={px(BUDGETS.length - 1)} y2={py(64)} stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="5 4" />
        <text x={px(BUDGETS.length - 1) - 4} y={py(64) - 6} textAnchor="end" fontSize="8.5" fill="#f59e0b" fontWeight="700">
          cost (linear in tokens)
        </text>
        <path
          d={`M ${c.acc.map((y, i) => `${px(i).toFixed(1)},${py(y).toFixed(1)}`).join(" L ")}`}
          fill="none" stroke={c.color} strokeWidth="2.5"
        />
        <circle cx={px(bIdx)} cy={py(acc)} r="6" fill={c.color} />
        <text x={px(bIdx)} y={py(acc) - 10} textAnchor="middle" fontSize="10" fill={c.color} fontWeight="700">
          {acc}%
        </text>
      </svg>

      <label className="block text-xs font-semibold mb-1 mt-1">
        thinking budget = <span className="font-mono text-primary">{BUDGETS[bIdx]} tokens</span>
      </label>
      <input type="range" min="0" max={BUDGETS.length - 1} step="1" value={bIdx}
        onChange={(e) => setBIdx(Number(e.target.value))}
        className="range range-xs range-primary w-full" />

      <p className={`mt-2 text-xs font-semibold m-0 ${overthinking ? "text-error" : "text-base-content/60"}`}>
        {overthinking
          ? `Overthinking: paying ${cost.toFixed(1)}× base cost for ${best - acc} points BELOW this task's peak.`
          : `Accuracy per cost unit: ${(acc / cost).toFixed(0)} pts/unit.`}
      </p>
    </DemoCard>
  );
};

export default OverthinkingDemo;
