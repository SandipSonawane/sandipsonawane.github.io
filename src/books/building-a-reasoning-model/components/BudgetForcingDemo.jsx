import React, { useState } from "react";
import DemoCard from "./DemoCard";

// s1-style budget forcing: a hard cap truncates thinking; a floor extends
// it by literally suppressing the end-of-thinking token and appending
// "Wait". Accuracy rises ~logarithmically with the thinking budget.
const BUDGETS = [256, 512, 1024, 2048, 4096, 8192];
const ACC = [0.31, 0.4, 0.49, 0.57, 0.62, 0.645];

const W = 380, H = 150;
const px = (i) => 40 + (i / (BUDGETS.length - 1)) * (W - 60);
const py = (y) => H - 26 - y * (H - 46);

const TRANSCRIPT = [
  { at: 256, text: "Let me compute the area… base 6, height 4, so 12." },
  { at: 512, text: "Hmm, but the triangle is on a slant — I should use coordinates instead." },
  { at: 1024, text: "Shoelace formula: ½|x₁(y₂−y₃)+…| = ½|18−4| = 7." },
  { at: 2048, text: "Wait. Let me re-check the vertex order — shoelace needs them sequential…" },
  { at: 4096, text: "Reordered: ½|14| = 7. Cross-check with base-height: 7 ✓." },
  { at: 8192, text: "Wait. One more pass on the arithmetic… confirmed. Answer: 7." },
];

const BudgetForcingDemo = () => {
  const [bIdx, setBIdx] = useState(2);
  const budget = BUDGETS[bIdx];

  return (
    <DemoCard
      title="Budget forcing: thinking time as a slider"
      caption="From the s1 paper: cap thinking by force-inserting the end-of-thinking token, or extend it by suppressing that token and appending 'Wait' — the model then re-examines its own work, often catching errors. One model, one knob, a whole accuracy-latency curve. This is test-time scaling in its purest form."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto">
        <line x1={px(0)} y1={py(0)} x2={px(BUDGETS.length - 1)} y2={py(0)} stroke="currentColor" strokeOpacity="0.25" />
        <line x1={px(0)} y1={py(0)} x2={px(0)} y2={py(0.8)} stroke="currentColor" strokeOpacity="0.25" />
        {BUDGETS.map((b, i) => (
          <text key={b} x={px(i)} y={H - 10} textAnchor="middle" fontSize="8.5" fill="currentColor" opacity="0.5">
            {b >= 1024 ? `${b / 1024}k` : b}
          </text>
        ))}
        <text x="6" y="14" fontSize="9" fill="currentColor" opacity="0.5">AIME-style accuracy</text>
        <path
          d={`M ${ACC.map((y, i) => `${px(i).toFixed(1)},${py(y).toFixed(1)}`).join(" L ")}`}
          fill="none" stroke="#3b82f6" strokeWidth="2.5"
        />
        <circle cx={px(bIdx)} cy={py(ACC[bIdx])} r="6" fill="#10b981" />
        <text x={px(bIdx)} y={py(ACC[bIdx]) - 10} textAnchor="middle" fontSize="10" fill="#10b981" fontWeight="700">
          {(ACC[bIdx] * 100).toFixed(0)}%
        </text>
      </svg>

      <label className="block text-xs font-semibold mb-1 mt-1">
        thinking budget = <span className="font-mono text-primary">{budget} tokens</span>
      </label>
      <input type="range" min="0" max={BUDGETS.length - 1} step="1" value={bIdx}
        onChange={(e) => setBIdx(Number(e.target.value))}
        className="range range-xs range-primary w-full" />

      <div className="mt-3 p-2.5 rounded-lg bg-base-200/60 font-mono text-[11px] leading-relaxed">
        <span className="text-base-content/40">&lt;think&gt; </span>
        {TRANSCRIPT.map((t, i) =>
          t.at <= budget ? (
            <span key={i}>
              {t.text.startsWith("Wait") ? (
                <span className="text-secondary font-bold">{t.text} </span>
              ) : (
                <span>{t.text} </span>
              )}
            </span>
          ) : null
        )}
        {budget < 8192 && <span className="text-error font-bold">[budget hit — end-of-thinking forced] </span>}
        <span className="text-base-content/40">&lt;/think&gt;</span>
        <span className="font-bold"> Answer: {budget >= 1024 ? "7 ✓" : "12 ✗"}</span>
      </div>
    </DemoCard>
  );
};

export default BudgetForcingDemo;
