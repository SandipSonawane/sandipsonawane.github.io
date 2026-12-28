import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Step a medical claim through its life: encounter → 837 → clearinghouse →
// adjudication → 835 → warehouse. Each stage shows what can go wrong
// and what the data looks like from there.
const STAGES = [
  {
    name: "1 · Encounter & coding",
    what: "Visit happens. Clinician documents; coders (or the EHR) assign ICD-10 + CPT/HCPCS. Charge capture builds the claim.",
    lag: "0–14 days after service",
    fail: "Missed charges, under-specified diagnoses — revenue leaks before the claim even exists.",
    dataView: "Nothing visible to the payer yet. EHR has everything; claims world has nothing.",
  },
  {
    name: "2 · 837 submission",
    what: "The claim leaves as an X12 837P (professional, from the CMS-1500 lineage) or 837I (institutional, UB-04 lineage) EDI file.",
    lag: "Days to weeks after service",
    fail: "Format errors bounce at the gate. Timely-filing limits (often 90–180 days) mean late claims die entirely.",
    dataView: "The 837 is the richest form of the claim — some analytics shops ingest 837 feeds directly for speed.",
  },
  {
    name: "3 · Clearinghouse",
    what: "An EDI intermediary (Availity, Optum, Change Healthcare) validates, reformats, and routes to the right payer.",
    lag: "Hours to days",
    fail: "Single point of failure: the Feb 2024 Change Healthcare ransomware attack froze a third of US claims flow for weeks.",
    dataView: "Clearinghouses see cross-payer volume — their aggregated data powers several real-world-data vendors.",
  },
  {
    name: "4 · Adjudication",
    what: "Payer checks eligibility (against 834 enrollment), benefits, prior auth, applies NCCI/policy edits, prices per contract, computes member vs plan share.",
    lag: "Seconds (auto-adjudicated ~80%+) to weeks (manual review)",
    fail: "Denials: ~10–15% of claims initially (varies by payer/type). Most denials are administrative, and most appealed denials get overturned.",
    dataView: "This is where 'allowed amount' is born — the number every cost model actually uses.",
  },
  {
    name: "5 · 835 remittance & EOB",
    what: "Payment + the X12 835 explaining line-by-line: paid, adjusted, denied (CARC/RARC reason codes). Member gets the EOB.",
    lag: "2–6 weeks after service, typically",
    fail: "Underpayments vs contract — provider revenue-cycle teams run variance analytics against expected allowed amounts.",
    dataView: "835s close the loop; provider-side analysts mine denial reason codes to predict and prevent future denials.",
  },
  {
    name: "6 · Warehouse & run-out",
    what: "Claim lands in the payer warehouse, but adjustments/reversals can restate it for months. 'Paid through' vs 'incurred' dating begins.",
    lag: "Mature at ~3 months (medical); pharmacy claims mature in days",
    fail: "Analysts who train models on the most recent 1–2 months of incurred claims are training on a systematically incomplete picture (IBNR).",
    dataView: "Final analytic form: one claim = header + lines + adjustment chain. Dedupe to final-action claims before counting anything.",
  },
];

const ClaimLifecycleDemo = () => {
  const [idx, setIdx] = useState(0);
  const s = STAGES[idx];

  return (
    <DemoCard
      title="Life of a medical claim"
      caption="Pharmacy claims run this whole gauntlet in ~2 seconds over NCPDP; medical claims take weeks over X12. That speed gap shapes what each dataset is good for."
    >
      <div className="flex items-center gap-1 mb-3 flex-wrap">
        {STAGES.map((st, i) => (
          <React.Fragment key={st.name}>
            <button
              onClick={() => setIdx(i)}
              className={`w-8 h-8 rounded-full border text-xs font-bold transition-all ${
                i === idx
                  ? "bg-primary text-primary-content border-primary"
                  : i < idx
                  ? "bg-primary/20 border-primary/40"
                  : "border-base-300 hover:border-primary"
              }`}
            >
              {i + 1}
            </button>
            {i < STAGES.length - 1 && (
              <div className="w-3 h-0.5 bg-base-300" />
            )}
          </React.Fragment>
        ))}
        <div className="ml-auto flex gap-1">
          <button
            onClick={() => setIdx(Math.max(0, idx - 1))}
            className="btn btn-xs"
            disabled={idx === 0}
          >
            ←
          </button>
          <button
            onClick={() => setIdx(Math.min(STAGES.length - 1, idx + 1))}
            className="btn btn-xs btn-primary"
            disabled={idx === STAGES.length - 1}
          >
            Next →
          </button>
        </div>
      </div>

      <div className="p-3 rounded-lg border border-base-300 bg-base-200/50 space-y-2">
        <div className="font-bold text-sm">{s.name}</div>
        <p className="text-xs text-base-content/80">{s.what}</p>
        <div className="grid md:grid-cols-3 gap-2 text-xs">
          <div>
            <div className="font-bold text-info">Typical timing</div>
            <div className="text-base-content/70">{s.lag}</div>
          </div>
          <div>
            <div className="font-bold text-error">What goes wrong</div>
            <div className="text-base-content/70">{s.fail}</div>
          </div>
          <div>
            <div className="font-bold text-success">Data science view</div>
            <div className="text-base-content/70">{s.dataView}</div>
          </div>
        </div>
      </div>
    </DemoCard>
  );
};

export default ClaimLifecycleDemo;
