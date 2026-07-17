import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Walk one real drug up the coding ladder: NDC → GCN/GPI → ingredient →
// class → ATC, and see what each level is good for.
const LEVELS = [
  {
    name: "NDC — the package",
    example: "00071-0156-23",
    meaning:
      "Labeler 00071 (Parke-Davis/Pfizer) · product 0156 (Lipitor 20mg tablet) · package 23 (bottle of 90). A different bottle size or a generic maker = a different NDC.",
    use: "Pharmacy claims, inventory, billing. Tens of thousands of NDCs can map to one clinical drug — never model at this level.",
  },
  {
    name: "GCN / GPI — the clinical formulation",
    example: "GCN 42631 ≈ GPI 39-40-00-10-10-03-20",
    meaning:
      "Atorvastatin · oral tablet · 20mg — regardless of manufacturer or package. First Databank's GCN (a lookup key, with GCN_SEQNO as the stable version) and Medi-Span's GPI (a readable 14-digit hierarchy) both live at this level.",
    use: "The workhorse for adherence: brand Lipitor and six generic makers' bottles all collapse to one formulation, so refill sequences stitch together correctly.",
  },
  {
    name: "HICL / ingredient — the molecule",
    example: "HICL for atorvastatin ≈ RxNorm ingredient 83367",
    meaning:
      "First Databank's Hierarchical Ingredient Code List: one ID for the active ingredient across every strength and dose form. RxNorm's 'ingredient' concept is the public equivalent.",
    use: "Drug-interaction checking, allergy screening, 'is this member on atorvastatin at any dose?' phenotypes.",
  },
  {
    name: "Therapeutic class",
    example: "HMG-CoA reductase inhibitors (statins)",
    meaning:
      "All statins: atorvastatin, rosuvastatin, simvastatin… Available via FDB/Medi-Span class systems, USP classes, or ATC level 4.",
    use: "Formulary design, class-level switching analyses, features like 'on any statin' — usually the right granularity for ML features.",
  },
  {
    name: "ATC — the WHO's world map",
    example: "C10AA05",
    meaning:
      "C (cardiovascular) → C10 (lipid modifying) → C10A (plain) → C10AA (HMG-CoA reductase inhibitors) → C10AA05 (atorvastatin). Five levels, anatomical → chemical.",
    use: "International research and epidemiology. US claims don't carry ATC natively — you cross-walk via RxNorm. Beware: some drugs hold multiple ATC codes (aspirin: pain vs. antiplatelet).",
  },
];

const DrugHierarchyDemo = () => {
  const [idx, setIdx] = useState(0);
  const l = LEVELS[idx];

  return (
    <DemoCard
      title="One drug, five altitudes: atorvastatin"
      caption="Rule of thumb: bill at NDC, dispense at GCN/GPI, check safety at ingredient, model at class, publish internationally at ATC."
    >
      <div className="flex flex-col gap-1 mb-3">
        {LEVELS.map((lvl, i) => (
          <button
            key={lvl.name}
            onClick={() => setIdx(i)}
            className={`text-left p-2 rounded-lg border transition-all flex items-center gap-2 ${
              i === idx
                ? "border-primary ring-2 ring-primary bg-primary/10"
                : "border-base-300 opacity-60 hover:opacity-100"
            }`}
            style={{ marginLeft: `${i * 10}px` }}
          >
            <span className="text-xs font-bold">{lvl.name}</span>
          </button>
        ))}
      </div>

      <div className="p-3 rounded-lg border border-base-300 bg-base-200/50">
        <div className="font-mono text-sm font-bold text-primary mb-1">
          {l.example}
        </div>
        <p className="text-xs text-base-content/80 mb-2">{l.meaning}</p>
        <div className="text-[10px] font-bold uppercase tracking-widest text-info">
          What it's for
        </div>
        <p className="text-xs text-base-content/70">{l.use}</p>
      </div>
    </DemoCard>
  );
};

export default DrugHierarchyDemo;
