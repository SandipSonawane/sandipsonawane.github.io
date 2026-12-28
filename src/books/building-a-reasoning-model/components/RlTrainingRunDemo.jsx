import React, { useState } from "react";
import DemoCard from "./DemoCard";

// A stylized R1-Zero training run: scrub through training and watch
// accuracy and response length grow together, with behavioral phases.
const W = 380, H = 165;
const px = (t) => 38 + t * (W - 58);
const py = (y) => H - 26 - y * (H - 46);

const acc = (t) => 0.12 + 0.67 / (1 + Math.exp(-7 * (t - 0.45)));
const len = (t) => (300 + 8700 * Math.pow(t, 1.8)) / 9500;

const PHASES = [
  {
    until: 0.2,
    name: "Phase 1 · Direct answering",
    sample: "…so the answer is 28. \\boxed{28}",
    note: "Short responses, few hundred tokens. The format reward has taught <think> tags, but the thinking inside is brief and linear. Accuracy near the base model's.",
  },
  {
    until: 0.5,
    name: "Phase 2 · Stepwise habits",
    sample: "Step 1: total work = 3×12 = 36. Step 2: time = 36/9 = 4… \\boxed{4}",
    note: "Length creeps upward — longer attempts succeed more often, so GRPO reinforces them. Decomposition becomes the default. Accuracy climbing steadily.",
  },
  {
    until: 0.75,
    name: "Phase 3 · The aha moment",
    sample: "…that gives 15. Wait, wait. Let me re-evaluate step 2 — I added instead of multiplying. Redoing: 3×12 = 36…",
    note: "Reflection appears: re-checking, backtracking, 'wait'. Nobody demonstrated this — it survives because chains containing self-correction score better on average.",
  },
  {
    until: 1.01,
    name: "Phase 4 · Long deliberation",
    sample: "Let me try algebra first… that stalls. Alternative: case analysis. Case 1:… Case 2:… Cross-checking both ways: consistent. \\boxed{24}",
    note: "Thousands of thinking tokens: multiple strategies, verification passes, fluent backtracking. Accuracy at reasoning-model levels — paid for in tokens per query.",
  },
];

const RlTrainingRunDemo = () => {
  const [t, setT] = useState(0.55);
  const phase = PHASES.find((p) => t < p.until) || PHASES[3];

  const accPts = [], lenPts = [];
  for (let x = 0; x <= 1.001; x += 0.02) {
    accPts.push(`${px(x).toFixed(1)},${py(acc(x)).toFixed(1)}`);
    lenPts.push(`${px(x).toFixed(1)},${py(len(x)).toFixed(1)}`);
  }

  return (
    <DemoCard
      title="Anatomy of an R1-Zero-style training run"
      caption="Stylized from the DeepSeek-R1 report: pure RL from a base model, rewards = correctness + format only. The load-bearing observation is that the two curves rise TOGETHER — the model discovers that thinking longer earns more reward, so response length grows without anyone asking for it."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto">
        <line x1={px(0)} y1={py(0)} x2={px(1)} y2={py(0)} stroke="currentColor" strokeOpacity="0.25" />
        <line x1={px(0)} y1={py(0)} x2={px(0)} y2={py(1)} stroke="currentColor" strokeOpacity="0.25" />
        <text x={px(0.5)} y={H - 6} textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.5">
          training steps →
        </text>
        <path d={`M ${accPts.join(" L ")}`} fill="none" stroke="#3b82f6" strokeWidth="2.5" />
        <path d={`M ${lenPts.join(" L ")}`} fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="6 3" />
        <text x={px(0.3)} y={py(acc(0.3)) - 12} textAnchor="middle" fontSize="9" fill="#3b82f6" fontWeight="700">
          accuracy {(acc(t) * 100).toFixed(0)}%
        </text>
        <text x={px(0.97)} y={py(len(1)) - 8} textAnchor="end" fontSize="9" fill="#f59e0b" fontWeight="700">
          length ~{Math.round((300 + 8700 * Math.pow(t, 1.8)) / 100) * 100} tok
        </text>
        <line x1={px(t)} y1={py(0)} x2={px(t)} y2={py(1)} stroke="#10b981" strokeWidth="1.5" strokeDasharray="3 3" />
        <circle cx={px(t)} cy={py(acc(t))} r="4.5" fill="#3b82f6" />
        <circle cx={px(t)} cy={py(len(t))} r="4.5" fill="#f59e0b" />
      </svg>

      <input type="range" min="0" max="1" step="0.01" value={t}
        onChange={(e) => setT(Number(e.target.value))}
        className="range range-xs range-success w-full mt-1" />

      <div className="mt-2 p-3 rounded-lg bg-base-200/60">
        <div className="text-xs font-bold mb-1">{phase.name}</div>
        <pre className="whitespace-pre-wrap font-mono text-[11px] bg-base-100 p-2 rounded border border-base-300 mb-1.5">{phase.sample}</pre>
        <p className="text-xs text-base-content/70 m-0">{phase.note}</p>
      </div>
    </DemoCard>
  );
};

export default RlTrainingRunDemo;
