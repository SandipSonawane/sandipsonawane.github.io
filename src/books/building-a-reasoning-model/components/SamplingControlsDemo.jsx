import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Temperature / top-k / top-p applied, in that order, to one fixed set of
// logits — the distribution a model might produce after "23 + 48 = ".
const CANDIDATES = [
  { tok: "71", logit: 4.0 },
  { tok: "70", logit: 2.3 },
  { tok: "61", logit: 1.8 },
  { tok: "72", logit: 1.4 },
  { tok: "81", logit: 0.9 },
  { tok: "Let", logit: 0.6 },
  { tok: "seventy", logit: 0.2 },
  { tok: "the", logit: -0.8 },
  { tok: "approximately", logit: -1.2 },
  { tok: "banana", logit: -2.5 },
];

const SamplingControlsDemo = () => {
  const [temp, setTemp] = useState(1.0);
  const [topK, setTopK] = useState(10);
  const [topP, setTopP] = useState(1.0);

  // 1) temperature
  const exps = CANDIDATES.map((c) => Math.exp(c.logit / temp));
  const z = exps.reduce((a, b) => a + b, 0);
  let probs = exps.map((e) => e / z);
  // 2) top-k (candidates are pre-sorted by logit)
  let kept = probs.map((_, i) => i < topK);
  // 3) top-p over what survives
  let cum = 0;
  const order = probs.map((p, i) => i).filter((i) => kept[i]);
  const inNucleus = new Set();
  for (const i of order) {
    inNucleus.add(i);
    cum += probs[i];
    if (cum >= topP) break;
  }
  kept = kept.map((k, i) => k && inNucleus.has(i));
  const zKept = probs.reduce((a, p, i) => a + (kept[i] ? p : 0), 0);
  const finalProbs = probs.map((p, i) => (kept[i] ? p / zKept : 0));
  const entropy = -finalProbs.reduce(
    (a, p) => a + (p > 0 ? p * Math.log(p) : 0),
    0
  );

  return (
    <DemoCard
      title="The sampling knobs"
      caption="Temperature reshapes the distribution; top-k and top-p then cut its tail. Greedy decoding is the limit temperature→0 or k=1. Reasoning pipelines care because voting and RL both need diverse samples — but too much diversity floods the pool with broken chains."
    >
      <div className="text-sm font-mono p-2 rounded-lg bg-base-200 mb-3">
        Context: <span className="font-bold">"23 + 48 = "</span> → next token?
      </div>

      <div className="space-y-1.5 mb-4">
        {CANDIDATES.map((c, i) => (
          <div key={c.tok} className="flex items-center gap-2">
            <span
              className={`w-28 text-right font-mono text-xs truncate ${
                kept[i] ? "text-base-content" : "text-base-content/30 line-through"
              }`}
            >
              {c.tok}
            </span>
            <div className="flex-1 h-4 bg-base-200 rounded overflow-hidden">
              <div
                className="h-full rounded transition-all duration-200"
                style={{
                  width: `${finalProbs[i] * 100}%`,
                  backgroundColor: i === 0 ? "#10b981" : kept[i] ? "#3b82f6" : "#9ca3af",
                }}
              />
            </div>
            <span className="w-12 font-mono text-xs text-base-content/60">
              {(finalProbs[i] * 100).toFixed(1)}%
            </span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-4 gap-y-2">
        <div>
          <label className="block text-xs font-semibold mb-1">
            temperature = <span className="font-mono text-primary">{temp.toFixed(2)}</span>
          </label>
          <input type="range" min="0.05" max="2" step="0.05" value={temp}
            onChange={(e) => setTemp(Number(e.target.value))}
            className="range range-xs range-primary w-full" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">
            top-k = <span className="font-mono text-primary">{topK}</span>
          </label>
          <input type="range" min="1" max="10" step="1" value={topK}
            onChange={(e) => setTopK(Number(e.target.value))}
            className="range range-xs range-secondary w-full" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">
            top-p = <span className="font-mono text-primary">{topP.toFixed(2)}</span>
          </label>
          <input type="range" min="0.1" max="1" step="0.05" value={topP}
            onChange={(e) => setTopP(Number(e.target.value))}
            className="range range-xs range-accent w-full" />
        </div>
      </div>

      <p className="mt-3 text-xs text-base-content/70">
        Effective choices (e<sup>entropy</sup>):{" "}
        <span className="font-mono font-bold text-primary">
          {Math.exp(entropy).toFixed(2)}
        </span>{" "}
        tokens &nbsp;·&nbsp; P(correct "71") ={" "}
        <span className="font-mono font-bold text-success">
          {(finalProbs[0] * 100).toFixed(1)}%
        </span>
      </p>
    </DemoCard>
  );
};

export default SamplingControlsDemo;
