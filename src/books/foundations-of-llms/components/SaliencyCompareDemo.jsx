import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Four attribution methods on the same prediction — including contrastive
// explanations, where changing the FOIL changes the map.
const TOKENS = ["Marie", "was", "born", "in", "Paris", "and", "speaks", "fluent"];

const METHODS = {
  occlusion: {
    label: "Occlusion",
    note: "delete-and-rerun: faithful but T forward passes, and deletion is out-of-distribution",
    maps: { default: [0.05, 0.01, 0.24, 0.08, 0.87, 0.01, 0.13, 0.43] },
  },
  gradinput: {
    label: "Gradient × input",
    note: "one backward pass — fast, but saturated and notoriously noisy",
    maps: { default: [0.15, 0.09, 0.18, 0.12, 0.41, 0.08, 0.16, 0.28] },
  },
  ig: {
    label: "Integrated gradients",
    note: "gradients averaged along the baseline path — cleaner, with the completeness guarantee",
    maps: { default: [0.07, 0.02, 0.21, 0.06, 0.81, 0.02, 0.11, 0.39] },
  },
  contrastive: {
    label: "Contrastive",
    note: "explains p(French) − p(foil): the map changes with the question you ask",
    maps: {
      English: [0.04, 0.01, 0.09, 0.03, 0.92, 0.01, 0.05, 0.12],
      Spanish: [0.06, 0.01, 0.12, 0.04, 0.88, 0.01, 0.06, 0.15],
      Hindi:   [0.03, 0.01, 0.07, 0.02, 0.55, 0.01, 0.04, 0.48],
    },
  },
};

const FOILS = ["English", "Spanish", "Hindi"];

const SaliencyCompareDemo = () => {
  const [method, setMethod] = useState("occlusion");
  const [foil, setFoil] = useState("English");

  const map = method === "contrastive" ? METHODS.contrastive.maps[foil] : METHODS[method].maps.default;
  const maxV = Math.max(...map);

  return (
    <DemoCard
      title="Same prediction, four explanations"
      caption="One prompt, one predicted token (“French”), four attribution methods — and they don't fully agree, which is itself the most important lesson. Switch to contrastive mode and change the foil: against “English” or “Spanish”, “Paris” is everything; against “Hindi”, “fluent” lights up too — the phrasing pattern matters when the alternative is plausible for a different reason."
    >
      <div className="flex gap-1.5 flex-wrap mb-2">
        {Object.entries(METHODS).map(([k, m]) => (
          <button key={k} onClick={() => setMethod(k)}
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              method === k ? "bg-primary text-primary-content" : "bg-base-200 text-base-content hover:bg-base-300"
            }`}>
            {m.label}
          </button>
        ))}
      </div>

      {method === "contrastive" && (
        <div className="flex items-center gap-1.5 mb-2">
          <span className="text-xs text-base-content/70">why “French” rather than…</span>
          {FOILS.map((f) => (
            <button key={f} onClick={() => setFoil(f)}
              className={`px-2.5 py-0.5 rounded-full text-xs font-mono ${
                foil === f ? "bg-secondary text-secondary-content font-semibold" : "bg-base-200 text-base-content hover:bg-base-300"
              }`}>
              {f}
            </button>
          ))}
        </div>
      )}

      <p className="leading-loose my-3">
        {TOKENS.map((tok, i) => {
          const frac = map[i] / maxV;
          return (
            <span key={i}
              className="px-1.5 py-0.5 mx-0.5 rounded font-mono text-base transition-all duration-300"
              style={{
                backgroundColor: `rgba(59, 130, 246, ${frac * 0.85})`,
                color: frac > 0.55 ? "white" : undefined,
              }}
              title={`attribution: ${map[i].toFixed(2)}`}>
              {tok}
            </span>
          );
        })}
        <span className="font-mono text-base text-base-content/60"> → </span>
        <span className="px-1.5 py-0.5 rounded font-mono text-base bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 font-bold">
          French
        </span>
      </p>

      <p className="text-xs text-base-content/60 italic">{METHODS[method].note}</p>
    </DemoCard>
  );
};

export default SaliencyCompareDemo;
