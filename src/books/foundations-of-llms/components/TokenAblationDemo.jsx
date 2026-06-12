import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Occlusion / leave-one-out attribution: ablate a context token and watch
// the next-token distribution move. Importance = how much p("French")
// drops — colored straight onto the tokens.
const TOKENS = ["Marie", "was", "born", "in", "Paris", "and", "speaks", "fluent"];

// Hand-crafted next-token distributions (top-5) for the full context and
// for each single-token ablation.
const FULL = [
  ["French", 0.78], ["English", 0.07], ["Spanish", 0.04], ["Italian", 0.03], ["German", 0.02],
];
const ABLATED = {
  0: [["French", 0.74], ["English", 0.09], ["Spanish", 0.04], ["Italian", 0.03], ["German", 0.02]],
  1: [["French", 0.77], ["English", 0.07], ["Spanish", 0.04], ["Italian", 0.03], ["German", 0.02]],
  2: [["French", 0.60], ["English", 0.15], ["Spanish", 0.06], ["Italian", 0.04], ["German", 0.03]],
  3: [["French", 0.72], ["English", 0.09], ["Spanish", 0.05], ["Italian", 0.03], ["German", 0.02]],
  4: [["English", 0.31], ["French", 0.12], ["Spanish", 0.11], ["German", 0.09], ["Italian", 0.08]],
  5: [["French", 0.77], ["English", 0.07], ["Spanish", 0.04], ["Italian", 0.03], ["German", 0.02]],
  6: [["French", 0.68], ["English", 0.10], ["Spanish", 0.05], ["Italian", 0.04], ["German", 0.03]],
  7: [["French", 0.45], ["English", 0.18], ["Spanish", 0.09], ["Italian", 0.07], ["German", 0.05]],
};

const pFrench = (dist) => dist.find(([t]) => t === "French")?.[1] ?? 0;
const BASE = pFrench(FULL);

const TokenAblationDemo = () => {
  const [ablated, setAblated] = useState(4);

  const dist = ablated === null ? FULL : ABLATED[ablated];
  const importance = TOKENS.map((_, i) => BASE - pFrench(ABLATED[i]));
  const maxImp = Math.max(...importance);

  return (
    <DemoCard
      title="Delete a token, watch the prediction"
      caption="The prompt predicts “French” at 78%. Click any token to delete it and rerun the model — the drop in p(French) is that token's occlusion importance, painted as the red intensity. “Paris” carries the prediction; “fluent” sets up the grammar; “was” is decoration."
    >
      <p className="text-xs font-semibold text-base-content mb-2">
        context (click a token to ablate it):
      </p>
      <p className="leading-loose mb-1">
        {TOKENS.map((tok, i) => {
          const frac = maxImp > 0 ? importance[i] / maxImp : 0;
          return (
            <button
              key={i}
              onClick={() => setAblated(ablated === i ? null : i)}
              className={`px-1.5 py-0.5 mx-0.5 rounded font-mono text-base transition-all ${
                ablated === i ? "line-through opacity-40 ring-2 ring-rose-500" : ""
              }`}
              style={{
                backgroundColor: `rgba(244, 63, 94, ${frac * 0.75})`,
                color: frac > 0.55 && ablated !== i ? "white" : undefined,
              }}
              title={`Δp(French) if removed: −${(importance[i] * 100).toFixed(0)}pp`}
            >
              {tok}
            </button>
          );
        })}
        <span className="font-mono text-base text-base-content/50"> ___</span>
      </p>
      <p className="text-[10px] text-base-content/50 mb-4">
        token color = occlusion importance (all eight ablations precomputed) · click the struck token again to restore it
      </p>

      <div className="flex flex-col gap-1.5">
        {dist.map(([tok, p]) => (
          <div key={tok} className="flex items-center gap-2">
            <span className={`w-16 shrink-0 text-right font-mono text-sm ${tok === "French" ? "font-bold text-base-content" : "text-base-content/70"}`}>
              {tok}
            </span>
            <div className="flex-1 h-5 rounded bg-base-200 overflow-hidden">
              <div
                className={`h-full rounded transition-all duration-300 ${tok === "French" ? "bg-primary" : "bg-primary/40"}`}
                style={{ width: `${p * 100}%` }}
              />
            </div>
            <span className="w-12 shrink-0 font-mono text-xs text-base-content/60">
              {(p * 100).toFixed(0)}%
            </span>
          </div>
        ))}
      </div>

      <p className="mt-3 text-sm text-base-content/70">
        {ablated === null ? (
          <>full context — p(<span className="font-mono">French</span>) = <span className="font-bold text-primary">{(BASE * 100).toFixed(0)}%</span></>
        ) : (
          <>
            without <span className="font-mono font-bold">“{TOKENS[ablated]}”</span>: p(French){" "}
            <span className="font-bold text-primary">{(BASE * 100).toFixed(0)}%</span> →{" "}
            <span className={`font-bold ${importance[ablated] > 0.2 ? "text-rose-500" : "text-amber-600"}`}>
              {(pFrench(dist) * 100).toFixed(0)}%
            </span>
            {ablated === 4 && " — the model no longer knows which language; the prediction collapses."}
          </>
        )}
      </p>
    </DemoCard>
  );
};

export default TokenAblationDemo;
