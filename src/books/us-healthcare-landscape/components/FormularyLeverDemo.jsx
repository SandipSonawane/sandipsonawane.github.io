import React, { useState } from "react";
import DemoCard from "./DemoCard";

// You are the PBM: place a brand drug on a formulary tier and see how
// member cost, expected share, and rebate leverage move together.
const TIERS = [
  {
    name: "Tier 2 — Preferred brand",
    copay: "$45 copay",
    share: 78,
    rebate: "High — manufacturer pays up for preferred status ahead of rivals",
    ua: "None beyond standard",
    note: "Preferred placement is the product PBMs sell to manufacturers. In a crowded class (think pre-2024 insulins or TNF inhibitors), this slot is auctioned for rebate percentage.",
  },
  {
    name: "Tier 3 — Non-preferred brand",
    copay: "$95 copay / 40% coins",
    share: 34,
    rebate: "Modest — manufacturer didn't win (or didn't bid) the preferred slot",
    ua: "Often step therapy: try the preferred alternative first",
    note: "Members can still get it, but the copay gap and step-therapy edit push share toward the preferred rival. Prescriber abandonment rises with every hurdle.",
  },
  {
    name: "Excluded from formulary",
    copay: "Member pays cash price",
    share: 4,
    rebate: "None — and a bargaining chip for next year's negotiation",
    ua: "Formulary exception process only",
    note: "Exclusion lists barely existed before 2014; CVS and Express Scripts now each exclude 600+ products. The credible threat of exclusion is what makes rebate demands enforceable.",
  },
];

const FormularyLeverDemo = () => {
  const [idx, setIdx] = useState(0);
  const t = TIERS[idx];

  return (
    <DemoCard
      title="You are the PBM: place the drug"
      caption="Numbers are illustrative, but the direction is the real mechanism: tier placement moves market share, and moving market share is what a PBM sells to manufacturers in exchange for rebates."
    >
      <div className="flex flex-col gap-1 mb-3">
        {TIERS.map((tier, i) => (
          <button
            key={tier.name}
            onClick={() => setIdx(i)}
            className={`text-left p-2 rounded-lg border transition-all ${
              i === idx
                ? "border-primary ring-2 ring-primary bg-primary/10"
                : "border-base-300 opacity-60 hover:opacity-100"
            }`}
          >
            <span className="font-bold text-xs">{tier.name}</span>
          </button>
        ))}
      </div>

      <div className="p-3 rounded-lg border border-base-300 bg-base-200/50 space-y-2">
        <div className="flex items-center gap-3">
          <div className="flex-1">
            <div className="text-[10px] font-bold uppercase tracking-widest text-base-content/50">
              Expected market share in class
            </div>
            <div className="h-4 w-full bg-base-300 rounded-full overflow-hidden mt-1">
              <div
                className="h-full bg-primary transition-all"
                style={{ width: `${t.share}%` }}
              />
            </div>
          </div>
          <div className="text-2xl font-bold text-primary">{t.share}%</div>
        </div>
        <div className="grid md:grid-cols-3 gap-2 text-xs">
          <div>
            <div className="font-bold text-error">Member pays</div>
            <div className="text-base-content/70">{t.copay}</div>
          </div>
          <div>
            <div className="font-bold text-warning">Rebate leverage</div>
            <div className="text-base-content/70">{t.rebate}</div>
          </div>
          <div>
            <div className="font-bold text-info">Utilization management</div>
            <div className="text-base-content/70">{t.ua}</div>
          </div>
        </div>
        <p className="text-xs text-base-content/70">{t.note}</p>
      </div>
    </DemoCard>
  );
};

export default FormularyLeverDemo;
