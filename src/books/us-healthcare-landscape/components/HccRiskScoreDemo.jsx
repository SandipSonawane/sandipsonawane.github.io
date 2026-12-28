import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Build a Medicare Advantage member's HCC risk score condition by
// condition and watch the plan's monthly payment move with it.
const BASE = { label: "Female, 72, community, non-dual", raf: 0.35 };

const CONDITIONS = [
  {
    name: "Type 2 diabetes, no complications",
    code: "E11.9",
    raf: 0.11,
    note: "Uncomplicated diabetes carries a modest weight in V28.",
  },
  {
    name: "Diabetes with chronic complications",
    code: "E11.22",
    raf: 0.3,
    excludes: 0,
    note: "Supersedes uncomplicated diabetes (hierarchy: only the most severe in a family counts).",
  },
  {
    name: "Congestive heart failure",
    code: "I50.22",
    raf: 0.36,
    note: "CHF also triggers interaction terms with diabetes and COPD in the real model.",
  },
  {
    name: "COPD",
    code: "J44.9",
    raf: 0.32,
    note: "Chronic pulmonary disease — must be re-documented every calendar year to count.",
  },
  {
    name: "CKD stage 4",
    code: "N18.4",
    raf: 0.29,
    note: "Kidney disease stages 4–5 map to HCCs; stage 3 was removed under V28's tightening.",
  },
  {
    name: "Major depressive disorder",
    code: "F33.1",
    raf: 0.3,
    note: "Behavioral-health HCCs are among the most under-documented in charts.",
  },
];

const fmt = (n) => "$" + Math.round(n).toLocaleString("en-US");

const HccRiskScoreDemo = () => {
  const [on, setOn] = useState([false, true, false, false, false, false]);
  const benchmark = 1000; // illustrative county benchmark PMPM

  // apply the diabetes hierarchy: complicated supersedes uncomplicated
  const active = CONDITIONS.map((c, i) => ({ ...c, i, sel: on[i] })).filter(
    (c) => c.sel
  );
  const diabHier = on[1] && on[0];
  let raf = BASE.raf;
  active.forEach((c) => {
    if (c.i === 0 && diabHier) return; // superseded
    raf += c.raf;
  });
  const payment = raf * benchmark;

  return (
    <DemoCard
      title="Build an HCC risk score"
      caption="Weights are illustrative of CMS-HCC V28 magnitudes, not exact. The mechanism is exact: documented diagnoses → HCCs → RAF → monthly payment. Now you know why MA plans invest so heavily in complete coding."
    >
      <div className="p-2 rounded-lg border border-base-300 bg-base-200/50 mb-2 flex justify-between items-center">
        <span className="text-xs">
          <span className="font-bold">Demographic base:</span> {BASE.label}
        </span>
        <span className="font-mono text-sm font-bold">+{BASE.raf.toFixed(2)}</span>
      </div>

      <div className="flex flex-col gap-1 mb-3">
        {CONDITIONS.map((c, i) => {
          const superseded = i === 0 && diabHier;
          return (
            <button
              key={c.code}
              onClick={() => {
                const next = [...on];
                next[i] = !next[i];
                setOn(next);
              }}
              className={`text-left p-2 rounded-lg border transition-all flex items-center gap-2 ${
                on[i]
                  ? superseded
                    ? "border-warning bg-warning/10"
                    : "border-primary bg-primary/10"
                  : "border-base-300 opacity-60 hover:opacity-100"
              }`}
            >
              <span
                className={`w-4 h-4 rounded border flex-shrink-0 ${
                  on[i] ? "bg-primary border-primary" : "border-base-300"
                }`}
              />
              <span className="font-mono text-[11px]">{c.code}</span>
              <span className="text-xs flex-1">{c.name}</span>
              <span className="font-mono text-xs font-bold">
                {superseded ? "superseded" : `+${c.raf.toFixed(2)}`}
              </span>
            </button>
          );
        })}
      </div>

      {active.length > 0 && (
        <p className="text-[11px] text-base-content/60 mb-2">
          {active[active.length - 1].note}
        </p>
      )}

      <div className="p-3 rounded-lg border border-base-300 bg-base-200/50 flex items-center gap-6">
        <div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-base-content/50">
            RAF score
          </div>
          <div className="text-3xl font-bold text-primary">{raf.toFixed(2)}</div>
        </div>
        <div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-base-content/50">
            Plan payment (RAF × {fmt(benchmark)} benchmark)
          </div>
          <div className="text-2xl font-bold">{fmt(payment)}/mo</div>
          <div className="text-[11px] text-base-content/60">
            = {fmt(payment * 12)}/year for this member
          </div>
        </div>
      </div>
    </DemoCard>
  );
};

export default HccRiskScoreDemo;
