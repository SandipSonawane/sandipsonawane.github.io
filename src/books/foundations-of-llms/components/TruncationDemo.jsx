import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Top-k vs top-p vs min-p on one fixed distribution: which tokens survive
// truncation, and what their renormalized probabilities become.
const DIST = [
  { token: "blue", p: 0.30 },
  { token: "clear", p: 0.22 },
  { token: "cloudy", p: 0.14 },
  { token: "dark", p: 0.10 },
  { token: "grey", p: 0.08 },
  { token: "falling", p: 0.06 },
  { token: "the", p: 0.04 },
  { token: "limit", p: 0.03 },
  { token: "aubergine", p: 0.02 },
  { token: "banana", p: 0.01 },
];

const TruncationDemo = () => {
  const [mode, setMode] = useState("topp");
  const [k, setK] = useState(4);
  const [p, setP] = useState(0.9);
  const [minp, setMinp] = useState(0.1);

  const kept = new Set();
  if (mode === "topk") {
    DIST.slice(0, k).forEach((d) => kept.add(d.token));
  } else if (mode === "topp") {
    let cum = 0;
    for (const d of DIST) {
      kept.add(d.token);
      cum += d.p;
      if (cum >= p) break;
    }
  } else {
    const cutoff = DIST[0].p * minp;
    DIST.filter((d) => d.p >= cutoff).forEach((d) => kept.add(d.token));
  }

  const keptMass = DIST.filter((d) => kept.has(d.token)).reduce((a, d) => a + d.p, 0);

  return (
    <DemoCard
      title="Trimming the tail: top-k, top-p, min-p"
      caption="“The sky is ___” — same distribution, three truncation rules. Surviving tokens are colored and renormalized; the grayed-out tail can never be sampled. Note how top-k keeps a fixed count while top-p and min-p adapt to the shape of the distribution."
    >
      <div className="flex gap-2 flex-wrap mb-3">
        {[
          { id: "topk", label: "top-k" },
          { id: "topp", label: "top-p (nucleus)" },
          { id: "minp", label: "min-p" },
        ].map((m) => (
          <button key={m.id} onClick={() => setMode(m.id)}
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              mode === m.id ? "bg-primary text-primary-content" : "bg-base-200 text-base-content hover:bg-base-300"
            }`}>
            {m.label}
          </button>
        ))}
      </div>

      {mode === "topk" && (
        <div className="mb-4">
          <label className="block text-xs font-semibold text-base-content mb-1">
            keep the top k = <span className="font-mono text-primary">{k}</span> tokens
          </label>
          <input type="range" min="1" max="10" value={k}
            onChange={(e) => setK(Number(e.target.value))}
            className="range range-xs range-primary w-full" />
        </div>
      )}
      {mode === "topp" && (
        <div className="mb-4">
          <label className="block text-xs font-semibold text-base-content mb-1">
            smallest set covering p = <span className="font-mono text-primary">{p.toFixed(2)}</span> probability mass
          </label>
          <input type="range" min="0.3" max="1" step="0.05" value={p}
            onChange={(e) => setP(Number(e.target.value))}
            className="range range-xs range-primary w-full" />
        </div>
      )}
      {mode === "minp" && (
        <div className="mb-4">
          <label className="block text-xs font-semibold text-base-content mb-1">
            keep tokens with ≥ <span className="font-mono text-primary">{(minp * 100).toFixed(0)}%</span> of the top token&apos;s probability
            <span className="ml-2 font-normal text-base-content/60">
              (cutoff: {(DIST[0].p * minp * 100).toFixed(1)}%)
            </span>
          </label>
          <input type="range" min="0.02" max="0.6" step="0.02" value={minp}
            onChange={(e) => setMinp(Number(e.target.value))}
            className="range range-xs range-primary w-full" />
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        {DIST.map((d) => {
          const isKept = kept.has(d.token);
          return (
            <div key={d.token} className={`flex items-center gap-3 ${isKept ? "" : "opacity-35"}`}>
              <span className={`w-20 shrink-0 text-right font-mono text-sm ${isKept ? "text-base-content" : "line-through text-base-content/60"}`}>
                {d.token}
              </span>
              <div className="flex-1 h-5 rounded bg-base-200 overflow-hidden">
                <div
                  className={`h-full rounded transition-all duration-200 ${isKept ? "bg-primary/70" : "bg-base-content/20"}`}
                  style={{ width: `${d.p * 250}px`, maxWidth: "100%" }}
                />
              </div>
              <span className="w-24 shrink-0 font-mono text-xs text-base-content/60">
                {(d.p * 100).toFixed(0)}%
                {isKept && (
                  <span className="text-primary font-bold">
                    {" "}→ {((d.p / keptMass) * 100).toFixed(0)}%
                  </span>
                )}
              </span>
            </div>
          );
        })}
      </div>

      <p className="mt-3 text-sm text-base-content/70">
        kept <span className="font-bold text-primary">{kept.size}</span> of {DIST.length} tokens,
        covering <span className="font-mono">{(keptMass * 100).toFixed(0)}%</span> of the original mass — renormalized to 100% before sampling.
      </p>
    </DemoCard>
  );
};

export default TruncationDemo;
