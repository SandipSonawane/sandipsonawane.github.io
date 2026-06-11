import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Catastrophic forgetting: as fine-tuning pushes target-task skill up, how
// much general capability is destroyed depends on the method and on how
// hard you push the learning rate.
const W = 340, H = 200;
const px = (t) => 35 + t * (W - 55);
const py = (y) => H - 30 - y * (H - 60);

const curvePath = (f) => {
  const pts = [];
  for (let t = 0; t <= 1.001; t += 0.02) {
    pts.push(`${px(t).toFixed(1)},${py(f(t)).toFixed(1)}`);
  }
  return `M ${pts.join(" L ")}`;
};

const ForgettingDemo = () => {
  const [method, setMethod] = useState("full");
  const [lr, setLr] = useState(1.0);

  const target = (t) => 0.32 + 0.62 * (1 - Math.exp(-3.2 * lr * t));
  const generalFull = (t) => 0.85 - 0.38 * lr * Math.pow(t, 1.4);
  const generalLora = (t) => 0.85 - 0.10 * lr * Math.pow(t, 1.4);
  const general = method === "full" ? generalFull : generalLora;
  const endGap = 0.85 - general(1);

  return (
    <DemoCard
      title="Learns fast, forgets faster?"
      caption="Both curves are the same model during one fine-tune: target-task skill climbs while general capability erodes — gradient descent overwrites whatever the narrow data doesn't exercise. Switch to LoRA: with the base frozen and only low-rank edits learned, the same target gains cost far less forgetting (“LoRA learns less and forgets less”)."
    >
      <div className="flex items-center gap-x-5 gap-y-2 flex-wrap mb-2">
        <div className="flex gap-1.5">
          {[["full", "Full fine-tune"], ["lora", "LoRA"]].map(([k, lab]) => (
            <button key={k} onClick={() => setMethod(k)}
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                method === k ? "bg-primary text-primary-content" : "bg-base-200 text-base-content hover:bg-base-300"
              }`}>
              {lab}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-base-content">learning-rate pressure ×{lr.toFixed(1)}</span>
          <input type="range" min="0.4" max="2" step="0.1" value={lr}
            onChange={(e) => setLr(Number(e.target.value))}
            className="range range-xs range-primary w-28" />
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto">
        {/* axes */}
        <line x1={px(0)} y1={py(0)} x2={px(1)} y2={py(0)} stroke="currentColor" strokeOpacity="0.25" />
        <line x1={px(0)} y1={py(0)} x2={px(0)} y2={py(1)} stroke="currentColor" strokeOpacity="0.25" />
        <text x={px(0.5)} y={H - 8} textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.5">fine-tuning progress →</text>
        <text x="12" y={py(0.5)} fontSize="9" fill="currentColor" opacity="0.5" transform={`rotate(-90 12 ${py(0.5)})`} textAnchor="middle">capability</text>

        {/* pretrained baseline */}
        <line x1={px(0)} y1={py(0.85)} x2={px(1)} y2={py(0.85)} stroke="currentColor" strokeOpacity="0.15" strokeDasharray="3 3" />
        <text x={px(1)} y={py(0.85) - 4} fontSize="8" fill="currentColor" opacity="0.45" textAnchor="end">pretrained general ability</text>

        {/* curves */}
        <path d={curvePath(target)} fill="none" stroke="#10b981" strokeWidth="2.5" />
        <path d={curvePath(general)} fill="none" stroke="#f43f5e" strokeWidth="2.5" />
        {/* forgetting gap arrow at end */}
        <line x1={px(1) - 4} y1={py(0.85)} x2={px(1) - 4} y2={py(general(1))} stroke="#f43f5e" strokeWidth="1" strokeDasharray="2 2" />

        <text x={px(0.55)} y={py(target(0.55)) - 7} fontSize="9" fill="#10b981" fontWeight="700">target task ↑</text>
        <text x={px(0.55)} y={py(general(0.55)) + 13} fontSize="9" fill="#f43f5e" fontWeight="700">everything else ↓</text>
      </svg>

      <p className="text-sm text-base-content/70">
        After this run: target-task skill{" "}
        <span className="font-mono font-bold text-emerald-600">{(target(1) * 100).toFixed(0)}%</span>, general
        capability retained{" "}
        <span className={`font-mono font-bold ${endGap > 0.25 ? "text-rose-500" : endGap > 0.12 ? "text-amber-600" : "text-emerald-600"}`}>
          {(general(1) * 100).toFixed(0)}%
        </span>{" "}
        of {`${(0.85 * 100).toFixed(0)}%`}
        {method === "full" && endGap > 0.25 && <span className="text-rose-500 font-semibold"> — the model is becoming a specialist that forgot how to chat.</span>}
        {method === "lora" && <span> — the frozen base bounds how much can be lost.</span>}
      </p>
    </DemoCard>
  );
};

export default ForgettingDemo;
