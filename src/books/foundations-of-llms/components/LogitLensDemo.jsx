import React, { useState } from "react";
import DemoCard from "./DemoCard";

// The logit lens: project the residual stream through the LM head at every
// layer and watch the prediction crystallize with depth.
const KEYFRAMES = [
  { layer: 0,  top: [["the", 0.06], [",", 0.05], ["a", 0.04], ["and", 0.04], ["of", 0.03]], note: "raw embeddings + position — the head reads almost nothing; predictions are corpus statistics" },
  { layer: 4,  top: [["the", 0.08], ["English", 0.05], ["a", 0.05], ["words", 0.04], ["French", 0.03]], note: "early blocks: syntax forming, language-flavored guesses appearing in the noise" },
  { layer: 10, top: [["English", 0.16], ["French", 0.13], ["language", 0.09], ["words", 0.06], ["Spanish", 0.05]], note: "middle blocks: the model knows a LANGUAGE is coming — but not yet which one" },
  { layer: 16, top: [["French", 0.34], ["English", 0.21], ["Spanish", 0.08], ["Italian", 0.05], ["German", 0.04]], note: "attention has linked “speaks fluent” to “Paris” — French takes the lead" },
  { layer: 22, top: [["French", 0.61], ["English", 0.11], ["Spanish", 0.05], ["Italian", 0.04], ["German", 0.03]], note: "late blocks: the FFNs' stored knowledge consolidates the answer" },
  { layer: 28, top: [["French", 0.78], ["English", 0.07], ["Spanish", 0.04], ["Italian", 0.03], ["German", 0.02]], note: "final layer = the model's actual output distribution" },
];

const LogitLensDemo = () => {
  const [idx, setIdx] = useState(5);

  const frame = KEYFRAMES[idx];

  return (
    <DemoCard
      title="The logit lens: watch the answer crystallize"
      caption="Take the residual stream after each block, push it through the final norm and LM head as if the model were done, and read the “premature” prediction. The answer isn't computed at the end — it EMERGES across depth: syntax early, semantic category in the middle, the specific fact late. (Trajectory illustrative of typical logit-lens runs.)"
    >
      <p className="font-mono text-sm mb-3 text-base-content">
        <span className="opacity-60">Marie was born in Paris and speaks fluent</span>
        <span className="inline-block w-2.5 h-4 ml-1 bg-primary animate-pulse align-middle" />
      </p>

      <label className="block text-xs font-semibold text-base-content mb-1">
        read the residual stream after block{" "}
        <span className="font-mono text-primary">{frame.layer}</span> of 28
      </label>
      <input
        type="range" min="0" max={KEYFRAMES.length - 1} step="1" value={idx}
        onChange={(e) => setIdx(Number(e.target.value))}
        className="range range-xs range-primary w-full mb-1"
      />
      <div className="flex justify-between font-mono text-[9px] text-base-content/40 mb-3">
        {KEYFRAMES.map((k) => <span key={k.layer}>{k.layer}</span>)}
      </div>

      <div className="flex flex-col gap-1.5 mb-3">
        {frame.top.map(([tok, p]) => (
          <div key={tok} className="flex items-center gap-2">
            <span className={`w-16 shrink-0 text-right font-mono text-sm ${tok === "French" ? "font-bold text-base-content" : "text-base-content/70"}`}>
              {tok}
            </span>
            <div className="flex-1 h-5 rounded bg-base-200 overflow-hidden">
              <div
                className={`h-full rounded transition-all duration-400 ${tok === "French" ? "bg-emerald-500" : "bg-primary/40"}`}
                style={{ width: `${p * 115}%`, maxWidth: "100%" }}
              />
            </div>
            <span className="w-10 shrink-0 font-mono text-xs text-base-content/60">
              {(p * 100).toFixed(0)}%
            </span>
          </div>
        ))}
      </div>

      <p className="text-xs text-base-content/60 italic">{frame.note}</p>
    </DemoCard>
  );
};

export default LogitLensDemo;
