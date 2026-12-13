import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Decompose real ICD-10-CM codes character by character.
const CODES = [
  {
    code: "E11.65",
    label: "Type 2 diabetes with hyperglycemia",
    parts: [
      { chars: "E11", meaning: "Category: type 2 diabetes mellitus (E08–E13 = diabetes block; chapter E = endocrine/metabolic)" },
      { chars: ".6", meaning: "Etiology/site: with other specified complication" },
      { chars: "5", meaning: "Specific complication: hyperglycemia" },
    ],
    note: "E11.65 maps to a payment-relevant HCC; unspecified E11.9 ('without complications') maps lower. Same patient, different documentation, different risk score — Chapter 10's whole story.",
  },
  {
    code: "I21.4",
    label: "Non-ST-elevation myocardial infarction (NSTEMI)",
    parts: [
      { chars: "I21", meaning: "Category: acute myocardial infarction (chapter I = circulatory system)" },
      { chars: ".4", meaning: "Type: non-ST elevation MI" },
    ],
    note: "Acute MI codes are the backbone of cardiology outcomes research: cohort = first I21.x, outcome = readmission or subsequent I21.x within 30 days.",
  },
  {
    code: "S72.001A",
    label: "Fracture of right femoral neck, initial encounter",
    parts: [
      { chars: "S72", meaning: "Category: fracture of femur (chapter S = injury)" },
      { chars: ".0", meaning: "Site: femoral neck" },
      { chars: "01", meaning: "Laterality + specificity: unspecified fracture type, RIGHT side — laterality was new in ICD-10" },
      { chars: "A", meaning: "7th character: initial encounter (D = subsequent, S = sequela) — episode-of-care tracking built into the code" },
    ],
    note: "This is why ICD-10-CM has ~74,000 codes vs ICD-9's ~14,000: laterality x fracture type x encounter multiplies. The famous W61.62XD ('struck by duck, subsequent encounter') is this combinatorics at work.",
  },
  {
    code: "Z79.4",
    label: "Long-term (current) use of insulin",
    parts: [
      { chars: "Z79", meaning: "Category: long-term drug therapy (Z chapter = factors influencing health status — not diseases!)" },
      { chars: ".4", meaning: "Drug: insulin" },
    ],
    note: "Z-codes capture context: medication use, family history, housing instability (Z59.x), transportation insecurity. SDOH Z-codes are increasingly the substrate for social-risk features in models.",
  },
  {
    code: "F32.1",
    label: "Major depressive disorder, single episode, moderate",
    parts: [
      { chars: "F32", meaning: "Category: depressive episode (chapter F = mental & behavioral)" },
      { chars: ".1", meaning: "Severity: moderate" },
    ],
    note: "Behavioral-health codes are systematically under-recorded in claims relative to true prevalence — a known bias to remember before trusting a depression flag built from claims alone.",
  },
];

const Icd10AnatomyDemo = () => {
  const [idx, setIdx] = useState(0);
  const [hover, setHover] = useState(null);
  const c = CODES[idx];

  return (
    <DemoCard
      title="Anatomy of an ICD-10-CM code"
      caption="3–7 characters: category, then etiology/site/severity, then (sometimes) laterality and encounter type. Tap each segment."
    >
      <div className="flex flex-wrap gap-1 mb-3">
        {CODES.map((code, i) => (
          <button
            key={code.code}
            onClick={() => {
              setIdx(i);
              setHover(null);
            }}
            className={`text-[11px] px-2 py-1 rounded-full border font-mono transition-all ${
              i === idx
                ? "bg-primary text-primary-content border-primary"
                : "border-base-300 hover:border-primary"
            }`}
          >
            {code.code}
          </button>
        ))}
      </div>

      <div className="text-sm font-bold mb-2">{c.label}</div>

      <div className="flex items-end gap-1 mb-3">
        {c.parts.map((p, i) => (
          <button
            key={i}
            onClick={() => setHover(i)}
            className={`font-mono text-2xl font-bold px-2 py-1 rounded-lg border-2 transition-all ${
              hover === i
                ? "border-primary bg-primary/15 text-primary"
                : "border-base-300 hover:border-primary/50"
            }`}
          >
            {p.chars}
          </button>
        ))}
      </div>

      <div className="p-3 rounded-lg border border-base-300 bg-base-200/50 min-h-[3.5rem]">
        <p className="text-xs text-base-content/80">
          {hover !== null
            ? c.parts[hover].meaning
            : "Tap a segment of the code above to see what it encodes."}
        </p>
      </div>
      <p className="mt-2 text-xs text-base-content/70">{c.note}</p>
    </DemoCard>
  );
};

export default Icd10AnatomyDemo;
