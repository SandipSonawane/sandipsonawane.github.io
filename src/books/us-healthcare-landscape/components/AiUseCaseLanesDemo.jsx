import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Pick a healthcare AI use case and see which regulatory lane it drives
// in, the evidence bar, and its real-world deployment status.
const CASES = [
  {
    name: "Ambient clinical scribe",
    lane: "Mostly unregulated (documentation aid; clinician signs the note)",
    evidence: "Time-savings and burnout studies; accuracy audits of generated notes",
    status:
      "The fastest-adopted clinical AI ever: thousands of clinicians on Nuance DAX, Abridge, Ambience within two years of GPT-4-class models. The physician remains the legal author — that's what keeps it out of device territory.",
    risk: "Hallucinated findings entering the chart; automation complacency in review; downstream coding drift.",
  },
  {
    name: "Diagnostic imaging AI (e.g., stroke triage, mammography)",
    lane: "FDA-regulated medical device (SaMD, usually 510(k))",
    evidence: "Reader studies, sensitivity/specificity vs. radiologists; post-market surveillance",
    status:
      "1,200+ FDA-cleared AI/ML devices, ~75% in radiology. Viz.ai's stroke triage even earned Medicare NTAP payment. Autonomous diagnosis remains rare — IDx-DR (diabetic retinopathy, 2018) is still the landmark autonomous clearance.",
    risk: "Performance drift across scanners/populations; the FDA's PCCP framework now lets models update under a pre-agreed change plan.",
  },
  {
    name: "Payer prior-auth / coverage automation",
    lane: "CMS rules + state laws + litigation, not FDA",
    evidence: "Audit trails; CMS 2024 rule: decisions must rest on individual circumstances",
    status:
      "AI may accelerate approvals, but multiple states (and CMS guidance for MA) now require human clinician review for denials. The naviHealth/UnitedHealth litigation made 'algorithmic denial' a legal term of art.",
    risk: "Denial-rate skew by group; the reputational asymmetry — one wrongful AI denial outweighs a million fast approvals.",
  },
  {
    name: "Adherence / care-gap targeting model",
    lane: "Insurer model-governance + anti-discrimination law (Section 1557, CO SB21-169)",
    evidence: "Backtests, subgroup performance reports, intervention holdouts",
    status:
      "Business as usual — Chapter 11's world. Deployed at every major payer/PBM for years; governance formalizing fast (model inventories, bias testing attestations).",
    risk: "Label bias (the Obermeyer lesson); silent feature drift when formularies or codes change.",
  },
  {
    name: "LLM medical-coding / risk-adjustment assistant",
    lane: "Compliance-regulated (OIG/RADV exposure), not FDA",
    evidence: "Coder-agreement rates; audit-defensibility of evidence links",
    status:
      "One of the hottest enterprise LLM markets: suggest codes with linked chart evidence, human coder confirms. Fully autonomous coding of payment-relevant codes remains rare — the False Claims Act concentrates minds.",
    risk: "Confident wrong codes at scale; asymmetric incentives (finding revenue-positive codes more eagerly than deletions).",
  },
  {
    name: "Patient-facing symptom checker / triage chatbot",
    lane: "Gray zone: wellness exemption vs. device, FTC watching claims",
    evidence: "Triage-accuracy studies (historically mediocre); escalation-rate monitoring",
    status:
      "Every health system wants one; most deployments stay carefully upstream of diagnosis ('schedule with urgent care?'). LLMs improved fluency faster than the liability question improved.",
    risk: "Under-triage of emergencies; over-triage flooding EDs; privacy of chat transcripts (not HIPAA-covered in consumer apps).",
  },
];

const AiUseCaseLanesDemo = () => {
  const [idx, setIdx] = useState(0);
  const c = CASES[idx];

  return (
    <DemoCard
      title="Six AI use cases, six regulatory lanes"
      caption="The pattern: the closer AI sits to an autonomous clinical or coverage decision, the heavier the lane. Assistive + human-signed ships fastest — which is exactly why scribes and coding copilots led the LLM wave."
    >
      <div className="grid md:grid-cols-2 gap-1 mb-3">
        {CASES.map((uc, i) => (
          <button
            key={uc.name}
            onClick={() => setIdx(i)}
            className={`text-left p-2 rounded-lg border text-xs transition-all ${
              i === idx
                ? "border-primary ring-2 ring-primary bg-primary/10 font-bold"
                : "border-base-300 opacity-60 hover:opacity-100"
            }`}
          >
            {uc.name}
          </button>
        ))}
      </div>

      <div className="p-3 rounded-lg border border-base-300 bg-base-200/50 space-y-2 text-xs">
        <div>
          <span className="font-bold text-primary">Regulatory lane: </span>
          <span className="text-base-content/80">{c.lane}</span>
        </div>
        <div>
          <span className="font-bold text-info">Evidence bar: </span>
          <span className="text-base-content/80">{c.evidence}</span>
        </div>
        <div>
          <span className="font-bold text-success">Where it stands: </span>
          <span className="text-base-content/80">{c.status}</span>
        </div>
        <div>
          <span className="font-bold text-error">Failure modes to watch: </span>
          <span className="text-base-content/80">{c.risk}</span>
        </div>
      </div>
    </DemoCard>
  );
};

export default AiUseCaseLanesDemo;
