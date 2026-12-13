import React, { useState } from "react";
import DemoCard from "./DemoCard";

// A toy mixture-of-experts router: pick a token, see the gate scores over
// 8 "experts" and which top-2 get activated. Scores are hand-crafted to
// suggest the soft specialization observed in real MoE models.
const EXPERTS = ["E1", "E2", "E3", "E4", "E5", "E6", "E7", "E8"];

const TOKENS = {
  "def": [0.04, 0.45, 0.03, 0.05, 0.28, 0.06, 0.05, 0.04],
  "therefore": [0.31, 0.04, 0.06, 0.35, 0.05, 0.08, 0.07, 0.04],
  "le": [0.05, 0.04, 0.42, 0.06, 0.04, 0.07, 0.27, 0.05],
  "2024": [0.06, 0.22, 0.05, 0.04, 0.08, 0.41, 0.09, 0.05],
  "heart": [0.34, 0.05, 0.07, 0.08, 0.04, 0.05, 0.06, 0.31],
  ",": [0.14, 0.12, 0.13, 0.12, 0.12, 0.13, 0.12, 0.12],
};

const TOKEN_HINTS = {
  "def": "code-flavored token",
  "therefore": "logical connective",
  "le": "French article",
  "2024": "a number",
  "heart": "ambiguous: organ or emotion",
  ",": "punctuation — no strong preference",
};

const TOP_K = 2;

const MoeRouterDemo = () => {
  const [token, setToken] = useState("def");

  const scores = TOKENS[token];
  const ranked = scores
    .map((s, i) => ({ s, i }))
    .sort((a, b) => b.s - a.s);
  const active = new Set(ranked.slice(0, TOP_K).map((r) => r.i));
  const activeSum = ranked.slice(0, TOP_K).reduce((a, r) => a + r.s, 0);

  return (
    <DemoCard
      title="The MoE router at work"
      caption="The router scores all 8 experts for each token and activates only the top 2 (highlighted). Different tokens light up different experts — the model has 8 FFNs' worth of knowledge but pays for 2."
    >
      <p className="text-xs font-semibold text-base-content mb-2">
        incoming token:
      </p>
      <div className="flex gap-2 flex-wrap mb-1">
        {Object.keys(TOKENS).map((t) => (
          <button
            key={t}
            onClick={() => setToken(t)}
            className={`px-3 py-1 rounded-full font-mono text-sm transition-colors ${
              token === t
                ? "bg-primary text-primary-content"
                : "bg-base-200 text-base-content hover:bg-base-300"
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      <p className="text-xs text-base-content/60 mb-4 italic">
        {TOKEN_HINTS[token]}
      </p>

      <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
        {EXPERTS.map((name, i) => {
          const isActive = active.has(i);
          return (
            <div
              key={name}
              className={`flex flex-col items-center rounded-lg border p-2 transition-all duration-300 ${
                isActive
                  ? "border-primary bg-primary/10 shadow"
                  : "border-base-300 opacity-50"
              }`}
            >
              <div className="w-full h-16 flex items-end justify-center">
                <div
                  className={`w-5 rounded-t transition-all duration-300 ${
                    isActive ? "bg-primary" : "bg-base-content/30"
                  }`}
                  style={{ height: `${scores[i] * 200}%` }}
                />
              </div>
              <span className="mt-1 font-mono text-[10px] text-base-content">
                {name}
              </span>
              <span className="font-mono text-[10px] text-base-content/60">
                {(scores[i] * 100).toFixed(0)}%
              </span>
            </div>
          );
        })}
      </div>

      <p className="mt-4 text-sm text-base-content/70">
        Active experts:{" "}
        {ranked.slice(0, TOP_K).map((r, idx) => (
          <span key={r.i} className="font-mono font-bold text-primary">
            {EXPERTS[r.i]}
            {idx === 0 ? " + " : ""}
          </span>
        ))}{" "}
        — output is their weighted blend ({ranked[0].s.toFixed(2)} :{" "}
        {ranked[1].s.toFixed(2)}, renormalized), using{" "}
        <span className="font-bold">{((TOP_K / 8) * 100).toFixed(0)}%</span> of
        the FFN compute. Gate mass captured: {(activeSum * 100).toFixed(0)}%.
      </p>
    </DemoCard>
  );
};

export default MoeRouterDemo;
