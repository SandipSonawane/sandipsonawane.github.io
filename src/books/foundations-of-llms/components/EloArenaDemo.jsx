import React, { useState } from "react";
import DemoCard from "./DemoCard";

// A miniature chatbot arena: three models with HIDDEN true strengths fight
// random pairwise battles; Elo ratings start equal and converge toward the
// truth as votes accumulate.
const MODELS = [
  { name: "Model A", trueElo: 1300, color: "bg-blue-500" },
  { name: "Model B", trueElo: 1150, color: "bg-emerald-500" },
  { name: "Model C", trueElo: 1050, color: "bg-violet-500" },
];

const K = 32;
const expected = (ra, rb) => 1 / (1 + Math.pow(10, (rb - ra) / 400));

const EloArenaDemo = () => {
  const [ratings, setRatings] = useState([1100, 1100, 1100]);
  const [battles, setBattles] = useState(0);
  const [last, setLast] = useState(null);

  const runBattles = (n) => {
    setRatings((prev) => {
      const r = [...prev];
      let lastResult = null;
      for (let t = 0; t < n; t++) {
        const i = Math.floor(Math.random() * 3);
        let j = Math.floor(Math.random() * 2);
        if (j >= i) j += 1;
        // sample the winner from the TRUE strengths
        const pWin = expected(MODELS[i].trueElo, MODELS[j].trueElo);
        const iWins = Math.random() < pWin;
        const [w, l] = iWins ? [i, j] : [j, i];
        const e = expected(r[w], r[l]);
        r[w] = r[w] + K * (1 - e);
        r[l] = r[l] - K * (1 - e);
        lastResult = { w, l };
      }
      setLast(lastResult);
      return r;
    });
    setBattles((b) => b + n);
  };

  const reset = () => { setRatings([1100, 1100, 1100]); setBattles(0); setLast(null); };
  const minR = 950, maxR = 1400;

  return (
    <DemoCard
      title="A miniature chatbot arena"
      caption="Three models have hidden true strengths (1300 / 1150 / 1050); every battle shows two of them to a “user” who votes for the better answer, and Elo updates both ratings. Run battles and watch the ranking emerge from nothing but pairwise votes — then notice how many votes it takes before the ordering is trustworthy."
    >
      <div className="flex flex-col gap-2 mb-4">
        {MODELS.map((m, i) => (
          <div key={m.name} className="flex items-center gap-2">
            <span className={`w-20 shrink-0 text-right font-mono text-sm text-base-content ${last && (last.w === i || last.l === i) ? "font-bold" : ""}`}>
              {m.name}
              {last?.w === i && <span className="text-emerald-600"> ✓</span>}
              {last?.l === i && <span className="text-rose-500"> ✗</span>}
            </span>
            <div className="flex-1 h-6 rounded bg-base-200 overflow-hidden relative">
              <div className={`h-full rounded ${m.color} transition-all duration-300`}
                style={{ width: `${((ratings[i] - minR) / (maxR - minR)) * 100}%`, opacity: 0.75 }} />
              {/* true strength marker */}
              <div className="absolute inset-y-0 border-l-2 border-dashed border-base-content/40"
                style={{ left: `${((m.trueElo - minR) / (maxR - minR)) * 100}%` }}
                title={`true strength: ${m.trueElo}`} />
            </div>
            <span className="w-12 shrink-0 font-mono text-xs text-base-content/70">
              {Math.round(ratings[i])}
            </span>
          </div>
        ))}
      </div>
      <p className="text-[10px] text-base-content/50 -mt-2 mb-3">
        dashed lines = hidden true strength the ratings are trying to find
      </p>

      <div className="flex items-center gap-2 flex-wrap">
        <button onClick={() => runBattles(1)}
          className="px-4 py-1.5 text-xs font-bold rounded-full bg-primary text-primary-content hover:opacity-90">
          ⚔ 1 battle
        </button>
        <button onClick={() => runBattles(25)}
          className="px-4 py-1.5 text-xs font-bold rounded-full bg-primary text-primary-content hover:opacity-90">
          ⚔ 25 battles
        </button>
        {battles > 0 && (
          <button onClick={reset}
            className="px-3 py-1.5 text-xs font-semibold rounded-full bg-base-200 hover:bg-base-300 text-base-content">
            ↺ Reset
          </button>
        )}
        <span className="font-mono text-xs text-base-content/60">votes: {battles}</span>
      </div>
    </DemoCard>
  );
};

export default EloArenaDemo;
