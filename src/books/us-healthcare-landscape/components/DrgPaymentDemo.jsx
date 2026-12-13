import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Pick an MS-DRG and a hospital base rate; see how the flat inpatient
// payment is computed and why coding a complication changes revenue.
const DRGS = [
  {
    code: "470",
    name: "Major joint replacement (hip/knee), no MCC",
    weight: 1.87,
    note: "The highest-volume surgical DRG in Medicare — the workhorse of orthopedics.",
  },
  {
    code: "871",
    name: "Sepsis, with MCC",
    weight: 1.85,
    note: "One of the highest-volume medical DRGs. 'With MCC' — a major complication/comorbidity was documented.",
  },
  {
    code: "872",
    name: "Sepsis, without MCC",
    weight: 1.04,
    note: "Same disease, no documented MCC — the payment drops by nearly half. This gap is why clinical documentation teams exist.",
  },
  {
    code: "291",
    name: "Heart failure, with MCC",
    weight: 1.32,
    note: "Heart failure admissions are a top readmission-penalty target under HRRP.",
  },
  {
    code: "003",
    name: "ECMO / tracheostomy, extensive",
    weight: 17.76,
    note: "The other end of the scale: the most resource-intensive stays pay ~18x the average case.",
  },
];

const fmt = (n) => "$" + Math.round(n).toLocaleString("en-US");

const DrgPaymentDemo = () => {
  const [idx, setIdx] = useState(0);
  const [baseRate, setBaseRate] = useState(6800);
  const drg = DRGS[idx];
  const payment = baseRate * drg.weight;

  return (
    <DemoCard
      title="DRG payment: one flat price per stay"
      caption="Payment = hospital base rate x DRG relative weight (weights shown are illustrative of recent CMS tables). The hospital keeps the difference if care costs less — that's the efficiency incentive DRGs were designed to create in 1983."
    >
      <div className="flex flex-col gap-1 mb-3">
        {DRGS.map((d, i) => (
          <button
            key={d.code}
            onClick={() => setIdx(i)}
            className={`text-left p-2 rounded-lg border transition-all ${
              i === idx
                ? "border-primary ring-2 ring-primary bg-primary/10"
                : "border-base-300 opacity-60 hover:opacity-100"
            }`}
          >
            <span className="font-mono text-xs font-bold">DRG {d.code}</span>
            <span className="ml-2 text-xs">{d.name}</span>
            <span className="ml-2 text-[10px] text-base-content/60">
              weight {d.weight.toFixed(2)}
            </span>
          </button>
        ))}
      </div>

      <label className="block text-xs font-bold mb-1">
        Hospital base rate: {fmt(baseRate)}{" "}
        <span className="font-normal text-base-content/60">
          (varies by local wages, teaching status, DSH)
        </span>
      </label>
      <input
        type="range"
        min="5000"
        max="9000"
        step="100"
        value={baseRate}
        onChange={(e) => setBaseRate(Number(e.target.value))}
        className="range range-primary range-sm w-full"
      />

      <div className="mt-3 p-3 rounded-lg border border-base-300 bg-base-200/50">
        <div className="text-sm">
          {fmt(baseRate)} × {drg.weight.toFixed(2)} ={" "}
          <span className="font-bold text-primary text-lg">{fmt(payment)}</span>{" "}
          <span className="text-xs text-base-content/60">
            for the whole stay, whether it lasts 2 days or 9
          </span>
        </div>
        <p className="mt-1 text-xs text-base-content/70">{drg.note}</p>
      </div>
    </DemoCard>
  );
};

export default DrgPaymentDemo;
