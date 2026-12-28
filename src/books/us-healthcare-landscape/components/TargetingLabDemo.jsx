import React, { useState, useMemo } from "react";
import DemoCard from "./DemoCard";

// Deploy an adherence model against a fixed outreach budget: choose how
// deep in the ranked list to call and watch precision, recall, and ROI.
const N = 10000; // members
const BINS = 200;

// P(non-adherent | model rank r), r=0 is highest-risk; logistic lift
// curve calibrated to ~30% base rate and a realistic AUC ~0.75.
const pAtRank = (r) => 1 / (1 + Math.exp(-(-1.75 + 3.4 * (1 - r))));

const TargetingLabDemo = () => {
  const [capacity, setCapacity] = useState(20); // % of members contacted
  const [effect, setEffect] = useState(15); // % of contacted true-positives converted

  const bins = useMemo(
    () => Array.from({ length: BINS }, (_, i) => pAtRank((i + 0.5) / BINS)),
    []
  );
  const base = bins.reduce((a, b) => a + b, 0) / BINS;

  const kBins = Math.round((capacity / 100) * BINS);
  const posInTop = bins.slice(0, kBins).reduce((a, b) => a + b, 0) * (N / BINS);
  const contacted = (capacity / 100) * N;
  const totalPos = base * N;
  const precision = contacted > 0 ? posInTop / contacted : 0;
  const recall = posInTop / totalPos;

  const converted = posInTop * (effect / 100);
  const cost = contacted * 20;
  const value = converted * 500;
  const roi = cost > 0 ? value / cost : 0;

  const fmt = (n) => "$" + Math.round(n).toLocaleString("en-US");

  return (
    <DemoCard
      title="Deploy the adherence model: pick your depth"
      caption="10,000 members, ~30% will lapse, outreach costs $20/member, a converted member is worth ~$500 (Stars + medical offset), and intervention converts a slice of true positives. The model's job is not 'be accurate' — it's 'make the budget line profitable.'"
    >
      <label className="block text-xs font-bold mb-1">
        Outreach capacity: top {capacity}% of ranked members (
        {Math.round(contacted).toLocaleString()} calls)
      </label>
      <input
        type="range"
        min="2"
        max="100"
        step="1"
        value={capacity}
        onChange={(e) => setCapacity(Number(e.target.value))}
        className="range range-primary range-sm w-full"
      />

      <label className="block text-xs font-bold mb-1 mt-2">
        Intervention effectiveness: converts {effect}% of contacted lapsers
      </label>
      <input
        type="range"
        min="5"
        max="40"
        step="1"
        value={effect}
        onChange={(e) => setEffect(Number(e.target.value))}
        className="range range-warning range-sm w-full"
      />

      <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-2">
        <div className="p-2 rounded-lg border border-base-300 bg-base-200/50">
          <div className="text-[10px] font-bold uppercase tracking-widest text-base-content/50">
            Precision@k
          </div>
          <div className="text-xl font-bold">{(precision * 100).toFixed(0)}%</div>
          <div className="text-[10px] text-base-content/60">
            vs {(base * 100).toFixed(0)}% base rate
          </div>
        </div>
        <div className="p-2 rounded-lg border border-base-300 bg-base-200/50">
          <div className="text-[10px] font-bold uppercase tracking-widest text-base-content/50">
            Recall@k
          </div>
          <div className="text-xl font-bold">{(recall * 100).toFixed(0)}%</div>
          <div className="text-[10px] text-base-content/60">
            of all future lapsers reached
          </div>
        </div>
        <div className="p-2 rounded-lg border border-base-300 bg-base-200/50">
          <div className="text-[10px] font-bold uppercase tracking-widest text-base-content/50">
            Members converted
          </div>
          <div className="text-xl font-bold">{Math.round(converted)}</div>
          <div className="text-[10px] text-base-content/60">
            stay adherent who wouldn't have
          </div>
        </div>
        <div
          className={`p-2 rounded-lg border ${
            roi >= 1
              ? "border-success/50 bg-success/10"
              : "border-error/50 bg-error/10"
          }`}
        >
          <div className="text-[10px] font-bold uppercase tracking-widest text-base-content/50">
            ROI
          </div>
          <div
            className={`text-xl font-bold ${roi >= 1 ? "text-success" : "text-error"}`}
          >
            {roi.toFixed(1)}x
          </div>
          <div className="text-[10px] text-base-content/60">
            {fmt(value)} value / {fmt(cost)} cost
          </div>
        </div>
      </div>

      <p className="mt-2 text-xs text-base-content/70">
        Drag capacity right: recall climbs but precision decays toward the base
        rate, and past some depth every marginal call loses money. This
        precision–capacity–ROI triangle — not AUC — is how deployed healthcare
        models are actually judged.
      </p>
    </DemoCard>
  );
};

export default TargetingLabDemo;
