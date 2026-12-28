import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Visualize rebalancing strategies on a lopsided fraud dataset.
const STRATEGIES = [
  {
    key: "none",
    label: "Do nothing",
    maj: 100,
    min: 5,
    synth: 0,
    note: "5% positive. A model that always says ‘legit’ scores 95% accuracy and catches zero fraud — which is why accuracy is banned on imbalanced problems (Chapter 8).",
  },
  {
    key: "under",
    label: "Undersample majority",
    maj: 15,
    min: 5,
    synth: 0,
    note: "Balance by discarding legit transactions. Cheap and fast, but you threw away 85% of your data — risky when data is scarce.",
  },
  {
    key: "over",
    label: "Oversample minority",
    maj: 100,
    min: 5,
    synth: 25,
    exact: true,
    note: "Duplicate the 5 fraud rows ~6× each. Nothing discarded, but the model sees identical copies and can memorize them — overfitting risk.",
  },
  {
    key: "smote",
    label: "SMOTE",
    maj: 100,
    min: 5,
    synth: 25,
    note: "Synthesize new fraud points by interpolating between real fraud neighbors — new, plausible, non-identical examples. The exam's favorite named fix.",
  },
];

const dot = (i, cls, key) => (
  <span key={key} className={`inline-block w-2 h-2 rounded-full m-[1px] ${cls}`} />
);

const ImbalanceLabDemo = () => {
  const [sk, setSk] = useState("none");
  const s = STRATEGIES.find((x) => x.key === sk);
  const total = s.maj + s.min + s.synth;
  const posShare = ((s.min + s.synth) / total) * 100;

  return (
    <DemoCard
      title="Rebalance a fraud dataset"
      caption="Blue = legitimate, red = real fraud, hollow red = synthetic fraud. Remember the rule that outranks every strategy: resample the training set only, after splitting."
    >
      <div className="flex flex-wrap gap-1 mb-3">
        {STRATEGIES.map((x) => (
          <button
            key={x.key}
            onClick={() => setSk(x.key)}
            className={`btn btn-xs ${sk === x.key ? "btn-primary" : "btn-ghost border border-base-300"}`}
          >
            {x.label}
          </button>
        ))}
      </div>

      <div className="p-3 rounded-lg bg-base-200/50 border border-base-300 mb-3 leading-none">
        {Array.from({ length: s.maj }, (_, i) => dot(i, "bg-info/70", `m${i}`))}
        {Array.from({ length: s.min }, (_, i) => dot(i, "bg-error", `n${i}`))}
        {Array.from({ length: s.synth }, (_, i) =>
          dot(i, s.exact ? "bg-error" : "bg-transparent border border-error", `s${i}`)
        )}
      </div>

      <div className="flex items-center gap-2 mb-3">
        <span className="text-xs w-32">Positive share:</span>
        <div className="flex-1 h-3 rounded-full bg-base-200 overflow-hidden">
          <div className="h-full rounded-full bg-error" style={{ width: `${posShare}%` }} />
        </div>
        <span className="text-xs font-mono w-12 text-right">{posShare.toFixed(0)}%</span>
      </div>

      <div className="p-3 rounded-lg border border-base-300 bg-base-200/50 text-xs text-base-content/80">
        {s.note}
      </div>
    </DemoCard>
  );
};

export default ImbalanceLabDemo;
