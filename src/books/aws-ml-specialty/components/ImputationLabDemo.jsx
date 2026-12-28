import React, { useState } from "react";
import DemoCard from "./DemoCard";

// A tiny table with missing values; apply different imputation strategies
// and see what each one actually writes into the holes.
const ROWS = [
  { name: "A", age: 34, income: 62, city: "Austin" },
  { name: "B", age: null, income: 58, city: "Austin" },
  { name: "C", age: 29, income: null, city: "Denver" },
  { name: "D", age: 41, income: 71, city: null },
  { name: "E", age: 52, income: 240, city: "Denver" }, // income outlier
  { name: "F", age: 38, income: null, city: "Austin" },
];

const STRATEGIES = [
  {
    key: "drop",
    label: "Drop rows",
    note: "3 of 6 rows deleted — half the training data gone, and if missingness isn't random, what remains is biased.",
  },
  {
    key: "mean",
    label: "Mean / mode",
    note: "Income mean (108) is dragged up by E's 240 outlier — both filled incomes are now higher than any typical row. Mean imputation inherits every outlier.",
  },
  {
    key: "median",
    label: "Median / mode",
    note: "Median income (62) shrugs off the outlier — a safer fill for skewed columns. Categorical holes take the mode (Austin).",
  },
  {
    key: "knn",
    label: "KNN-style",
    note: "Each hole is filled from the most similar rows (here: same city, nearby age). Most accurate on the exam's terms — at the cost of more compute.",
  },
];

const numericFill = (rows, col, kind) => {
  const vals = rows.map((r) => r[col]).filter((v) => v !== null);
  if (kind === "mean")
    return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
  const s = [...vals].sort((a, b) => a - b);
  return s.length % 2 ? s[(s.length - 1) / 2] : Math.round((s[s.length / 2 - 1] + s[s.length / 2]) / 2);
};

const KNN_FILLS = { B: { age: 36 }, C: { income: 66 }, D: { city: "Austin" }, F: { income: 60 } };

const ImputationLabDemo = () => {
  const [strat, setStrat] = useState("mean");
  const s = STRATEGIES.find((x) => x.key === strat);

  let rows;
  if (strat === "drop") {
    rows = ROWS.filter((r) => r.age !== null && r.income !== null && r.city !== null).map((r) => ({ ...r, fills: {} }));
  } else {
    rows = ROWS.map((r) => {
      const fills = {};
      const out = { ...r };
      ["age", "income"].forEach((col) => {
        if (r[col] === null) {
          out[col] = strat === "knn" ? KNN_FILLS[r.name][col] : numericFill(ROWS, col, strat === "mean" ? "mean" : "median");
          fills[col] = true;
        }
      });
      if (r.city === null) {
        out.city = strat === "knn" ? KNN_FILLS[r.name].city : "Austin";
        fills.city = true;
      }
      return { ...out, fills };
    });
  }

  const cell = (r, col) => (
    <td className={`px-2 py-1 font-mono text-xs ${r.fills[col] ? "bg-warning/30 font-bold rounded" : ""}`}>
      {r[col]}
    </td>
  );

  return (
    <DemoCard
      title="The imputation ladder"
      caption="Six rows, four holes, one income outlier (E's 240). Switch strategies and watch the highlighted fills — especially what the outlier does to mean imputation."
    >
      <div className="flex flex-wrap gap-1 mb-3">
        {STRATEGIES.map((x) => (
          <button
            key={x.key}
            onClick={() => setStrat(x.key)}
            className={`btn btn-xs ${strat === x.key ? "btn-primary" : "btn-ghost border border-base-300"}`}
          >
            {x.label}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto mb-3">
        <table className="table table-xs w-full">
          <thead>
            <tr className="text-xs">
              <th>row</th>
              <th>age</th>
              <th>income ($k)</th>
              <th>city</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name}>
                <td className="px-2 py-1 font-bold text-xs">{r.name}</td>
                {cell(r, "age")}
                {cell(r, "income")}
                {cell(r, "city")}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-3 rounded-lg border border-base-300 bg-base-200/50 text-xs text-base-content/80">
        {s.note}
      </div>
    </DemoCard>
  );
};

export default ImputationLabDemo;
