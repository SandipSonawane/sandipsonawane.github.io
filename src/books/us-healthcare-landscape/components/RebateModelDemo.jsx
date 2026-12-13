import React, { useState } from "react";
import DemoCard from "./DemoCard";

// One branded fill, three contract regimes, three benefit phases. Watch who
// funds the $600 list price — and notice that the manufacturer barely cares
// which regime it is.

const LIST = 600;
const SUPPLY_CHAIN = 22; // pharmacy + wholesaler margin, held constant
const REBATE = 270;
const RETAINED = 27; // PBM's share under a traditional contract
const GPO_FEE = 8; // manufacturer fee upstream of the pass-through math
const ADMIN = 2; // per-claim admin fee
const NET_PRICE = 340; // list rebuilt at net: manufacturer net + supply chain
const FLAT_FEE = 6; // per-fill equivalent of a PMPM service fee

const MODELS = [
  {
    id: "traditional",
    name: "Traditional rebate",
    era: "the model this book has described so far",
    counter: LIST,
    note: "Cost sharing is computed off the $600 list. The rebate arrives one to two quarters later, at contract level, and never touches the member's claim.",
    split: (member) => ({
      member,
      plan: LIST - member + ADMIN - (REBATE - RETAINED),
      pbm: RETAINED + ADMIN,
      manufacturer: LIST - SUPPLY_CHAIN - REBATE,
      supply: SUPPLY_CHAIN,
    }),
  },
  {
    id: "passthrough",
    name: "100% pass-through",
    era: "most large employer contracts today; mandatory from 2028",
    counter: LIST,
    note: "The plan gets every dollar of rebate — but the PBM's group purchasing organization collects a manufacturer fee upstream of the pass-through calculation, so 100% is 100% of a smaller number. The member's cost share is still computed off list.",
    split: (member) => ({
      member,
      plan: LIST - member + ADMIN - REBATE,
      pbm: GPO_FEE + ADMIN,
      manufacturer: LIST - SUPPLY_CHAIN - REBATE - GPO_FEE,
      supply: SUPPLY_CHAIN,
    }),
  },
  {
    id: "rebatefree",
    name: "Rebate-free / delinked",
    era: "Express Scripts, Optum Rx, CVS TrueCost; Part D law from 2028",
    counter: NET_PRICE,
    note: "The claim carries a price near net, so cost sharing is computed on what the drug actually costs. The PBM is paid a flat fee per member that moves with neither list price nor script volume.",
    split: (member) => ({
      member,
      plan: NET_PRICE - member + FLAT_FEE,
      pbm: FLAT_FEE,
      manufacturer: NET_PRICE - SUPPLY_CHAIN,
      supply: SUPPLY_CHAIN,
    }),
  },
];

const PHASES = [
  {
    id: "deductible",
    name: "In the deductible",
    member: (counter) => counter,
    hint: "The member pays the full negotiated price — the phase where list-vs-net hurts most.",
  },
  {
    id: "coinsurance",
    name: "25% coinsurance",
    member: (counter) => Math.round(counter * 0.25),
    hint: "The standard specialty-tier design: a percentage of whatever number the claim carries.",
  },
  {
    id: "copay",
    name: "$50 flat copay",
    member: () => 50,
    hint: "A flat copay insulates the member from list price entirely — which is why copay tiers hid this problem for decades.",
  },
];

const ROWS = [
  ["member", "Member pays", "text-error"],
  ["plan", "Plan pays, all in", "text-warning"],
  ["pbm", "PBM keeps", "text-secondary"],
  ["manufacturer", "Manufacturer keeps", "text-info"],
  ["supply", "Pharmacy & wholesaler keep", "text-success"],
];

const money = (n) =>
  `${n < 0 ? "−" : ""}$${Math.abs(Math.round(n)).toLocaleString()}`;

const RebateModelDemo = () => {
  const [modelId, setModelId] = useState("traditional");
  const [phaseId, setPhaseId] = useState("deductible");

  const model = MODELS.find((m) => m.id === modelId);
  const phase = PHASES.find((p) => p.id === phaseId);
  const member = phase.member(model.counter);
  const s = model.split(member);
  const funded = s.member + s.plan;

  return (
    <DemoCard
      title="One branded fill, three contract regimes"
      caption="A $600-list brand with a 45% rebate. The manufacturer keeps roughly $310 no matter which regime you pick — which is the single most important thing to understand about delinking."
    >
      <div className="flex flex-wrap gap-1 mb-2">
        {MODELS.map((m) => (
          <button
            key={m.id}
            onClick={() => setModelId(m.id)}
            className={`px-2 py-1 rounded-lg border text-xs font-bold transition-all ${
              m.id === modelId
                ? "bg-primary text-primary-content border-primary"
                : "border-base-300 hover:border-primary"
            }`}
          >
            {m.name}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-1 mb-3">
        {PHASES.map((p) => (
          <button
            key={p.id}
            onClick={() => setPhaseId(p.id)}
            className={`px-2 py-1 rounded-lg border text-[11px] font-bold transition-all ${
              p.id === phaseId
                ? "bg-base-300 border-base-content/30"
                : "border-base-300 opacity-60 hover:opacity-100"
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>

      <div className="p-3 rounded-lg border border-base-300 bg-base-200/50">
        <div className="flex items-baseline justify-between flex-wrap gap-2 mb-2">
          <span className="text-xs font-bold">
            Price on the claim: {money(model.counter)}
          </span>
          <span className="text-[10px] text-base-content/50">{model.era}</span>
        </div>

        {ROWS.map(([key, label, cls]) => {
          const v = s[key];
          const width = Math.min(100, (Math.abs(v) / LIST) * 100);
          return (
            <div key={key} className="mb-1.5">
              <div className="flex items-baseline justify-between text-xs">
                <span className={`font-bold ${cls}`}>{label}</span>
                <span className="font-mono">{money(v)}</span>
              </div>
              <div className="h-1.5 rounded-full bg-base-300 overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    v < 0 ? "bg-success" : "bg-base-content/40"
                  }`}
                  style={{ width: `${width}%` }}
                />
              </div>
            </div>
          );
        })}

        <div className="mt-2 pt-2 border-t border-base-300 text-xs">
          <span className="font-bold">Total funded: {money(funded)}</span>
          <span className="text-base-content/60">
            {" "}
            — split between the member and the plan sponsor.
          </span>
        </div>

        {s.plan < 0 && (
          <p className="mt-2 text-[11px] font-bold text-error">
            The plan&apos;s number is negative: the member funded the entire
            fill at list, and the rebate that arrives two quarters later leaves
            the plan {money(-s.plan)} ahead on a drug it paid nothing for. This
            is the insulin-deductible scandal in one line.
          </p>
        )}

        <p className="mt-2 text-[11px] text-base-content/70">{model.note}</p>
        <p className="mt-1 text-[11px] text-base-content/50">{phase.hint}</p>
      </div>

      <p className="mt-2 text-[11px] text-base-content/60">
        Not shown, because no reform touches it: what the PBM&apos;s own mail or
        specialty pharmacy earns dispensing this drug. That line is where the
        majority of big-PBM gross profit already sits.
      </p>
    </DemoCard>
  );
};

export default RebateModelDemo;
