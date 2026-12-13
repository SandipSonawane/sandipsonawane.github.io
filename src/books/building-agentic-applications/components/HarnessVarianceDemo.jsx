import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Three models × three harnesses on a long-horizon benchmark. Pick a
// harness and read the model ranking; pick a model and read how much the
// harness moves it. Illustrative numbers in the shape of published
// findings: harness-induced spread exceeds model-induced spread, and the
// model ranking flips between harnesses.
const MODELS = ["Model A", "Model B", "Model C"];
const HARNESSES = [
  { name: "Naive loop", desc: "bash + file tools, no verification, no context management" },
  { name: "+ verification & context", desc: "self-verify before 'done'; environment summary injected at boot" },
  { name: "+ middleware & memory", desc: "doom-loop detector, scratchpad memory, output truncation" },
];
// scores[model][harness]
const SCORES = [
  [48, 63, 71],
  [53, 60, 66],
  [45, 58, 69],
];
const COLORS = ["#3b82f6", "#8b5cf6", "#10b981"];

const HarnessVarianceDemo = () => {
  const [h, setH] = useState(0);
  const [disclose, setDisclose] = useState(false);

  const ranking = MODELS.map((m, i) => ({ m, i, s: SCORES[i][h] })).sort((a, b) => b.s - a.s);
  const modelSpread = Math.max(...SCORES.map((r) => r[h])) - Math.min(...SCORES.map((r) => r[h]));
  const harnessSpread = Math.max(...SCORES.map((r) => Math.max(...r) - Math.min(...r)));

  return (
    <DemoCard
      title="Harness variance vs. model variance"
      caption="On long-horizon tasks with comparable frontier models, the harness moves scores more than the model does — and can flip the ranking. A leaderboard that reports the model but not the harness is reporting the smaller of the two effects."
    >
      <div className="flex gap-1.5 mb-3 flex-wrap">
        {HARNESSES.map((hh, j) => (
          <button key={j} onClick={() => setH(j)}
            className={`btn btn-xs ${h === j ? "btn-primary" : "btn-outline"}`}>
            {hh.name}
          </button>
        ))}
      </div>
      <div className="text-xs text-base-content/60 mb-3">{HARNESSES[h].desc}</div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="rounded-lg border border-base-300 p-3">
          <div className="text-[10px] uppercase tracking-wider font-bold text-base-content/50 mb-2">
            leaderboard under this harness
          </div>
          {ranking.map((r, k) => (
            <div key={r.m} className="mb-2">
              <div className="flex justify-between text-xs font-semibold mb-0.5">
                <span>#{k + 1} {r.m}</span>
                <span className="font-mono">{r.s}%</span>
              </div>
              <div className="h-2.5 rounded-full bg-base-200 overflow-hidden">
                <div className="h-full transition-all duration-500" style={{ width: `${r.s}%`, background: COLORS[r.i] }} />
              </div>
            </div>
          ))}
          <div className="text-[11px] text-base-content/60 mt-1">
            model-induced spread here: <span className="font-mono font-bold">{modelSpread} pts</span>
          </div>
        </div>

        <div className="rounded-lg border border-base-300 p-3">
          <div className="text-[10px] uppercase tracking-wider font-bold text-base-content/50 mb-2">
            each model across all three harnesses
          </div>
          {MODELS.map((m, i) => (
            <div key={m} className="mb-2">
              <div className="flex justify-between text-xs font-semibold mb-0.5">
                <span style={{ color: COLORS[i] }}>{m}</span>
                <span className="font-mono">{SCORES[i].join(" → ")}</span>
              </div>
              <div className="flex gap-0.5 h-2.5">
                {SCORES[i].map((s, j) => (
                  <div key={j} className="rounded-sm bg-base-200 overflow-hidden flex-1">
                    <div className="h-full" style={{ width: `${s}%`, background: COLORS[i], opacity: j === h ? 1 : 0.35 }} />
                  </div>
                ))}
              </div>
            </div>
          ))}
          <div className="text-[11px] text-base-content/60 mt-1">
            harness-induced spread: <span className="font-mono font-bold text-error">{harnessSpread} pts</span>
          </div>
        </div>
      </div>

      <label className="flex items-center gap-2 text-xs font-semibold mt-3 cursor-pointer">
        <input type="checkbox" className="toggle toggle-xs toggle-primary" checked={disclose} onChange={() => setDisclose(!disclose)} />
        Show the leaderboard the way papers usually report it
      </label>
      {disclose && (
        <div className="mt-2 rounded-lg border border-warning/50 bg-warning/10 p-2.5 text-xs">
          <span className="font-mono">"Model B: 53% · Model A: 48% · Model C: 45%"</span> — true under the naive harness, reversed under the others.
          Without the harness column, this row is a fact about someone's scaffolding, not about the models. Disclose the harness or the comparison is incomplete.
        </div>
      )}
    </DemoCard>
  );
};

export default HarnessVarianceDemo;
