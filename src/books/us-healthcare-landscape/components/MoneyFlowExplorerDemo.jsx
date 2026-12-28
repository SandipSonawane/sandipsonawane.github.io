import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Click any player in the US healthcare system and see where its money
// comes from, where it goes, and the data it generates along the way.
const PLAYERS = [
  {
    name: "Employers & Taxpayers",
    role: "The ultimate funders",
    color: "bg-neutral/10 border-neutral/40",
    moneyIn: "Wages withheld from you, payroll taxes (Medicare's 2.9%), general federal and state revenue.",
    moneyOut:
      "Premiums to insurers, or direct claim payments if self-funded; taxes fund Medicare and Medicaid.",
    data: "Eligibility files (X12 834): who is covered, from when, under which plan.",
    ml: "Benefits teams model plan-design tradeoffs; consultants forecast next year's trend.",
  },
  {
    name: "Insurers / Payers",
    role: "Pool risk, price it, pay claims",
    color: "bg-primary/15 border-primary/40",
    moneyIn:
      "Premiums (commercial), per-member government payments (Medicare Advantage, managed Medicaid), ASO fees from self-funded employers.",
    moneyOut:
      "Medical claims to providers, pharmacy claims via their PBM, admin costs. The ACA's MLR rule forces 80–85% of premium out the door as care.",
    data: "The industry's richest longitudinal dataset: every paid medical + pharmacy claim per member.",
    ml: "Risk adjustment (HCC), cost prediction, churn, care management targeting, fraud detection.",
  },
  {
    name: "Providers",
    role: "Hospitals, physicians, labs — deliver care",
    color: "bg-success/15 border-success/40",
    moneyIn:
      "Fee-for-service claim payments (DRGs for inpatient stays, CPT-coded fees for services), plus value-based bonuses and capitation.",
    moneyOut: "Salaries, facilities, supplies, drugs administered on-site, EHR systems.",
    data: "EHR clinical data (notes, labs, vitals) — deeper than claims but siloed per system.",
    ml: "Readmission and sepsis prediction, no-show models, clinical documentation AI, imaging AI.",
  },
  {
    name: "Health Services Cos.",
    role: "Optum, Evernorth, CVS Health Services",
    color: "bg-accent/15 border-accent/40",
    moneyIn:
      "Per-member-per-month and per-case fees for care management, utilization management, and behavioral health; capitation for owned clinics; dispensing margin on specialty drugs; data and analytics subscriptions — sold to sibling insurers, rival payers, and employers directly.",
    moneyOut:
      "Physician and nurse salaries, clinic operations, drug acquisition for specialty pharmacies, technology.",
    data: "Both a buyer and a seller of it: claims in, risk scores, groupers, chart-review NLP, and de-identified real-world evidence out.",
    ml: "Risk-adjustment NLP, impactability and outreach targeting, post-acute length-of-stay models, commercial analytics products.",
  },
  {
    name: "Drug Manufacturers",
    role: "Discover, make, and price drugs",
    color: "bg-warning/15 border-warning/40",
    moneyIn:
      "Sales to wholesalers at WAC (list price) — then pay rebates back to PBMs, so net price is far below list for competitive brands.",
    moneyOut:
      "R&D (~$2.6B per approved drug by Tufts CSDD estimates), rebates, manufacturing, marketing.",
    data: "Clinical trial data, real-world evidence bought from claims aggregators (IQVIA, Komodo).",
    ml: "Molecule discovery, trial-site selection, launch forecasting, HCP targeting models.",
  },
  {
    name: "PBMs",
    role: "Manage the pharmacy benefit for payers",
    color: "bg-secondary/15 border-secondary/40",
    moneyIn:
      "Admin fees from plan sponsors, manufacturer rebates (share retained varies by contract), spread on pharmacy reimbursement.",
    moneyOut:
      "Payments to pharmacies for dispensed drugs; rebate pass-through to plan sponsors.",
    data: "Every retail/mail/specialty fill in near-real-time (NCPDP claims) — the freshest signal in healthcare data.",
    ml: "Adherence prediction, formulary and rebate optimization, specialty-drug forecasting.",
  },
  {
    name: "Pharmacies & Wholesalers",
    role: "Move the physical product",
    color: "bg-info/15 border-info/40",
    moneyIn:
      "PBM reimbursement per fill plus dispensing fees; wholesalers (McKesson, Cencora, Cardinal ≈ 90% of volume) earn a distribution margin.",
    moneyOut: "Drug acquisition costs, operations; pharmacies pay DIR/performance fees back to PBMs.",
    data: "Dispense records, inventory; the NCPDP transaction is born here at the register.",
    ml: "Inventory and demand forecasting, pharmacy-level adherence outreach, med-sync targeting.",
  },
];

const MoneyFlowExplorerDemo = () => {
  const [idx, setIdx] = useState(1);
  const p = PLAYERS[idx];

  return (
    <DemoCard
      title="Who's who: follow the money"
      caption="Every arrow of money in this system leaves a data trail — and every data trail has a team of data scientists modeling it."
    >
      <div className="grid grid-cols-2 md:grid-cols-3 gap-1 mb-3">
        {PLAYERS.map((pl, i) => (
          <button
            key={pl.name}
            onClick={() => setIdx(i)}
            className={`text-left p-2 rounded-lg border transition-all ${pl.color} ${
              i === idx ? "ring-2 ring-primary" : "opacity-60 hover:opacity-100"
            }`}
          >
            <div className="font-bold text-xs">{pl.name}</div>
            <div className="text-[10px] text-base-content/60">{pl.role}</div>
          </button>
        ))}
      </div>

      <div className="p-3 rounded-lg border border-base-300 bg-base-200/50 space-y-2">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-success">
            Money in
          </span>
          <p className="text-xs text-base-content/80">{p.moneyIn}</p>
        </div>
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-error">
            Money out
          </span>
          <p className="text-xs text-base-content/80">{p.moneyOut}</p>
        </div>
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-info">
            Data it generates
          </span>
          <p className="text-xs text-base-content/80">{p.data}</p>
        </div>
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-primary">
            ML built on it
          </span>
          <p className="text-xs text-base-content/80">{p.ml}</p>
        </div>
      </div>
    </DemoCard>
  );
};

export default MoneyFlowExplorerDemo;
