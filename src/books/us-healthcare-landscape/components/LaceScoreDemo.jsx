import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Build a LACE readmission risk score interactively — the classic
// pre-ML clinical risk index (van Walraven et al., CMAJ 2010).
const LOS_OPTS = [
  { label: "<1 day", pts: 0 },
  { label: "1 day", pts: 1 },
  { label: "2 days", pts: 2 },
  { label: "3 days", pts: 3 },
  { label: "4–6 days", pts: 4 },
  { label: "7–13 days", pts: 5 },
  { label: "14+ days", pts: 7 },
];
const ED_OPTS = [
  { label: "0 visits", pts: 0 },
  { label: "1 visit", pts: 1 },
  { label: "2 visits", pts: 2 },
  { label: "3 visits", pts: 3 },
  { label: "4+ visits", pts: 4 },
];
const CHARLSON_OPTS = [
  { label: "0", pts: 0 },
  { label: "1", pts: 1 },
  { label: "2", pts: 2 },
  { label: "3", pts: 3 },
  { label: "4+", pts: 5 },
];

const Picker = ({ label, opts, val, setVal }) => (
  <div>
    <div className="text-xs font-bold mb-1">{label}</div>
    <div className="flex flex-wrap gap-1">
      {opts.map((o, i) => (
        <button
          key={o.label}
          onClick={() => setVal(i)}
          className={`text-[11px] px-2 py-1 rounded-full border transition-all ${
            i === val
              ? "bg-primary text-primary-content border-primary"
              : "border-base-300 hover:border-primary"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  </div>
);

const LaceScoreDemo = () => {
  const [los, setLos] = useState(3);
  const [acute, setAcute] = useState(true);
  const [charlson, setCharlson] = useState(1);
  const [ed, setEd] = useState(1);

  const score =
    LOS_OPTS[los].pts +
    (acute ? 3 : 0) +
    CHARLSON_OPTS[charlson].pts +
    ED_OPTS[ed].pts;

  const band =
    score >= 10
      ? { label: "High risk", cls: "text-error", advice: "Typical trigger for transition-of-care programs: follow-up call in 48h, med reconciliation, PCP visit within 7 days." }
      : score >= 5
      ? { label: "Moderate risk", cls: "text-warning", advice: "Standard discharge planning plus follow-up scheduling." }
      : { label: "Low risk", cls: "text-success", advice: "Routine discharge." };

  return (
    <DemoCard
      title="LACE: a readmission score you can compute by hand"
      caption="L + A + C + E, max 19 points. Modern gradient-boosted models beat LACE on AUC — but LACE runs with four facts and zero infrastructure, which is why it still ships inside EHRs."
    >
      <div className="space-y-3">
        <Picker label="L — Length of stay" opts={LOS_OPTS} val={los} setVal={setLos} />
        <div>
          <div className="text-xs font-bold mb-1">A — Acuity of admission</div>
          <div className="flex gap-1">
            <button
              onClick={() => setAcute(true)}
              className={`text-[11px] px-2 py-1 rounded-full border ${
                acute
                  ? "bg-primary text-primary-content border-primary"
                  : "border-base-300 hover:border-primary"
              }`}
            >
              Emergent (+3)
            </button>
            <button
              onClick={() => setAcute(false)}
              className={`text-[11px] px-2 py-1 rounded-full border ${
                !acute
                  ? "bg-primary text-primary-content border-primary"
                  : "border-base-300 hover:border-primary"
              }`}
            >
              Elective (+0)
            </button>
          </div>
        </div>
        <Picker
          label="C — Charlson comorbidity index"
          opts={CHARLSON_OPTS}
          val={charlson}
          setVal={setCharlson}
        />
        <Picker
          label="E — ED visits in prior 6 months"
          opts={ED_OPTS}
          val={ed}
          setVal={setEd}
        />
      </div>

      <div className="mt-4 p-3 rounded-lg border border-base-300 bg-base-200/50 flex items-center gap-4">
        <div className="text-3xl font-bold">{score}</div>
        <div>
          <div className={`text-sm font-bold ${band.cls}`}>{band.label}</div>
          <p className="text-xs text-base-content/70">{band.advice}</p>
        </div>
      </div>
    </DemoCard>
  );
};

export default LaceScoreDemo;
