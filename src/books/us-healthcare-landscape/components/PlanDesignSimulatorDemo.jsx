import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Drag a member's annual allowed cost and see how deductible, coinsurance,
// and the out-of-pocket max split the bill between member and plan.
const PLANS = [
  { name: "HDHP", deductible: 3200, coins: 0.2, oopMax: 8050 },
  { name: "PPO", deductible: 1000, coins: 0.2, oopMax: 5000 },
  { name: "Rich HMO", deductible: 250, coins: 0.1, oopMax: 3000 },
];

const split = (cost, plan) => {
  const dedPart = Math.min(cost, plan.deductible);
  const afterDed = Math.max(0, cost - plan.deductible);
  let member = dedPart + afterDed * plan.coins;
  member = Math.min(member, plan.oopMax);
  return { member, plan: cost - member };
};

const fmt = (n) =>
  "$" + Math.round(n).toLocaleString("en-US");

const PlanDesignSimulatorDemo = () => {
  const [cost, setCost] = useState(12000);
  const [planIdx, setPlanIdx] = useState(0);
  const plan = PLANS[planIdx];
  const { member, plan: planPays } = split(cost, plan);
  const memberPct = cost > 0 ? (member / cost) * 100 : 0;

  return (
    <DemoCard
      title="Cost-sharing: who pays the bill?"
      caption="Drag past the deductible and watch the plan take over; hit the out-of-pocket max and the member's share stops growing entirely. Actuaries call the overall plan share the 'actuarial value.'"
    >
      <div className="flex gap-1 mb-3">
        {PLANS.map((p, i) => (
          <button
            key={p.name}
            onClick={() => setPlanIdx(i)}
            className={`flex-1 p-2 rounded-lg border text-left transition-all ${
              i === planIdx
                ? "border-primary ring-2 ring-primary bg-primary/10"
                : "border-base-300 opacity-60 hover:opacity-100"
            }`}
          >
            <div className="font-bold text-xs">{p.name}</div>
            <div className="text-[10px] text-base-content/60">
              Ded {fmt(p.deductible)} · {p.coins * 100}% coins · OOP max{" "}
              {fmt(p.oopMax)}
            </div>
          </button>
        ))}
      </div>

      <label className="block text-xs font-bold mb-1">
        Member's annual allowed cost: {fmt(cost)}
      </label>
      <input
        type="range"
        min="0"
        max="100000"
        step="500"
        value={cost}
        onChange={(e) => setCost(Number(e.target.value))}
        className="range range-primary range-sm w-full"
      />

      <div className="mt-3 h-8 w-full rounded-lg overflow-hidden flex border border-base-300">
        <div
          className="bg-error/70 h-full transition-all"
          style={{ width: `${memberPct}%` }}
        />
        <div
          className="bg-success/70 h-full transition-all"
          style={{ width: `${100 - memberPct}%` }}
        />
      </div>
      <div className="flex justify-between mt-2 text-xs">
        <span>
          <span className="font-bold text-error">Member pays {fmt(member)}</span>{" "}
          ({memberPct.toFixed(0)}%)
        </span>
        <span>
          <span className="font-bold text-success">Plan pays {fmt(planPays)}</span>{" "}
          ({(100 - memberPct).toFixed(0)}%)
        </span>
      </div>
      {member >= plan.oopMax && (
        <p className="mt-2 text-xs text-info">
          Out-of-pocket max reached — every additional dollar is 100% on the
          plan. This is the "insurance" part of insurance.
        </p>
      )}
    </DemoCard>
  );
};

export default PlanDesignSimulatorDemo;
