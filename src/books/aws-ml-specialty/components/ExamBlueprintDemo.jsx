import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Convert the MLS-C01 domain weights into expected question counts, and let
// the reader self-rate each domain to see where their risk concentrates.
const DOMAINS = [
  { name: "1. Data Engineering", weight: 0.2, chapters: "Ch. 2–3" },
  { name: "2. Exploratory Data Analysis", weight: 0.24, chapters: "Ch. 4–5" },
  { name: "3. Modeling", weight: 0.36, chapters: "Ch. 6–9" },
  { name: "4. ML Implementation & Ops", weight: 0.2, chapters: "Ch. 10–12" },
];

const RATINGS = ["Weak", "Okay", "Strong"];
const RATING_SCORE = [0.45, 0.65, 0.85]; // expected fraction correct

const ExamBlueprintDemo = () => {
  const [ratings, setRatings] = useState([1, 1, 1, 1]);
  const totalQ = 65;

  const expected = DOMAINS.reduce(
    (sum, d, i) => sum + d.weight * totalQ * RATING_SCORE[ratings[i]],
    0
  );
  const pct = expected / totalQ;
  // ~75% raw correct is a comfortable proxy for the 750 scaled passing score
  const passing = pct >= 0.72;

  return (
    <DemoCard
      title="The blueprint, in questions"
      caption="Self-rate each domain and watch the projected score. Notice how much a weak Modeling domain hurts compared to a weak Data Engineering domain — the weights are the study plan."
    >
      {DOMAINS.map((d, i) => {
        const q = Math.round(d.weight * totalQ);
        return (
          <div
            key={d.name}
            className="mb-3 p-3 rounded-lg border border-base-300 bg-base-200/40"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
              <div>
                <span className="font-bold text-sm">{d.name}</span>
                <span className="ml-2 text-xs text-base-content/50">
                  {d.chapters}
                </span>
              </div>
              <div className="join">
                {RATINGS.map((r, ri) => (
                  <button
                    key={r}
                    className={`join-item btn btn-xs ${
                      ratings[i] === ri ? "btn-primary" : "btn-ghost"
                    }`}
                    onClick={() =>
                      setRatings(ratings.map((v, vi) => (vi === i ? ri : v)))
                    }
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-3 rounded-full bg-base-200 overflow-hidden">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${d.weight * 100}%` }}
                />
              </div>
              <span className="text-xs font-mono text-base-content/60 w-28 text-right">
                {Math.round(d.weight * 100)}% ≈ {q} questions
              </span>
            </div>
          </div>
        );
      })}

      <div
        className={`p-3 rounded-lg text-sm border ${
          passing
            ? "border-success/40 bg-success/10"
            : "border-error/40 bg-error/10"
        }`}
      >
        <span className="font-bold">
          Projected: ~{Math.round(expected)} / {totalQ} correct (
          {Math.round(pct * 100)}%)
        </span>{" "}
        —{" "}
        {passing
          ? "in comfortable passing territory (≈72%+ raw is a safe proxy for the 750 scaled cut)."
          : "below the safe zone. Look at which 'Weak' domain buys back the most questions — that's your study priority."}
      </div>
    </DemoCard>
  );
};

export default ExamBlueprintDemo;
