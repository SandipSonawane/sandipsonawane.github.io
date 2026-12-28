import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Published WorkBuddy-Bench scores from the Harness² paper (arXiv
// 2610.14224, Table 1), means over three runs. The k=5 rows are the k=1
// score plus the change the paper reports for parallel recursion.
const MODELS = [
  { name: "Gemini 3.5 Flash", color: "#3b82f6" },
  { name: "GLM-5", color: "#10b981" },
];
const HARNESSES = [
  { key: "oc", name: "OpenCode (stock)", scores: [[72.4, 73.4, 69.9, 74.0], [64.2, 58.4, 59.2, 75.1]] },
  { key: "cx", name: "Codex (stock)", scores: [[74.5, 74.0, 72.5, 77.0], [64.4, 56.8, 59.6, 76.9]] },
  { key: "mh", name: "OpenCode + Meta-Harness", scores: [[76.4, 75.5, 75.1, 78.6], [69.7, 69.0, 61.9, 78.1]] },
  { key: "h1", name: "OpenCode + Harness², one step", scores: [[77.5, 76.5, 76.4, 79.5], [75.7, 77.1, 69.1, 80.8]] },
  { key: "h5", name: "OpenCode + Harness², k = 5", scores: [[80.8, 80.8, 78.3, 83.4], [79.6, 81.9, 74.4, 82.5]] },
];
const DOMAINS = ["Average", "Code", "Web", "Office"];

const HarnessVarianceDemo = () => {
  const [pick, setPick] = useState([0, 0]);
  const [d, setD] = useState(0);

  const score = (m) => HARNESSES[pick[m]].scores[m][d];
  const gap = +(score(0) - score(1)).toFixed(1);
  const spread = (m) => {
    const s = HARNESSES.map((h) => h.scores[m][d]);
    return (Math.max(...s) - Math.min(...s)).toFixed(1);
  };
  const same = pick[0] === pick[1];

  return (
    <DemoCard
      title="Pick a harness for each model"
      caption="WorkBuddy-Bench scores from the Harness² paper (Google Cloud AI Research and Northwestern, October 2026), averaged over three runs. The authors' own numbers. Improved harnesses also spend extra compute, which this chart doesn't show."
    >
      <div className="flex gap-1.5 mb-3 flex-wrap">
        {DOMAINS.map((n, i) => (
          <button key={n} onClick={() => setD(i)} aria-pressed={d === i}
            className={`btn btn-xs ${d === i ? "btn-primary" : "btn-outline"}`}>{n}</button>
        ))}
      </div>

      {MODELS.map((m, i) => (
        <div key={m.name} className="rounded-lg border border-base-300 p-3 mb-2">
          <div className="flex items-center justify-between gap-2 flex-wrap mb-2">
            <span className="text-sm font-bold">{m.name}</span>
            <select value={pick[i]} aria-label={`Harness for ${m.name}`}
              onChange={(e) => setPick((cur) => cur.map((p, j) => (j === i ? Number(e.target.value) : p)))}
              className="select select-xs select-bordered max-w-full">
              {HARNESSES.map((h, j) => <option key={h.key} value={j}>{h.name}</option>)}
            </select>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-4 flex-1 rounded-full bg-base-200 overflow-hidden">
              <div className="h-full rounded-full transition-all duration-500" style={{ width: `${score(i)}%`, background: m.color }} />
            </div>
            <span className="font-mono text-sm font-bold w-12 text-right">{score(i).toFixed(1)}</span>
          </div>
          <div className="text-[11px] text-base-content/60 mt-1">
            changing only the harness moves this model by up to <span className="font-mono font-bold">{spread(i)}</span> points
          </div>
        </div>
      ))}

      <div className="rounded-lg bg-base-200/60 p-3 text-sm">
        {gap === 0 ? (
          <span>A dead heat.</span>
        ) : (
          <span>
            <span className="font-bold">{gap > 0 ? MODELS[0].name : MODELS[1].name}</span> leads by{" "}
            <span className="font-mono font-bold">{Math.abs(gap).toFixed(1)}</span> points.{" "}
          </span>
        )}
        <span className="text-base-content/70">
          {same
            ? "Same harness on both sides, so this gap is about the models."
            : "Different harnesses, so this gap mixes two effects. A leaderboard that names only the models would hide that."}
        </span>
      </div>
      <button onClick={() => { setPick([0, 3]); setD(0); }} className="btn btn-xs btn-ghost mt-2">
        Show the flip: stock Gemini against GLM-5 with one improvement step
      </button>
    </DemoCard>
  );
};

export default HarnessVarianceDemo;
