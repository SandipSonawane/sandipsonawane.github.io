import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Gross-to-net waterfall: start from WAC and watch rebates, discounts,
// and fees carve list price down to the manufacturer's net.
const fmt = (n) => "$" + Math.round(n).toLocaleString("en-US");

const PricingWaterfallDemo = () => {
  const [wac, setWac] = useState(600);
  const [rebatePct, setRebatePct] = useState(35);

  const rebate = (wac * rebatePct) / 100;
  const govDiscounts = wac * 0.12; // Medicaid best price, 340B, coverage-gap
  const distFees = wac * 0.06; // wholesaler + pharmacy + admin fees
  const net = Math.max(0, wac - rebate - govDiscounts - distFees);
  const netPct = wac > 0 ? (net / wac) * 100 : 0;

  const bars = [
    { label: "PBM/plan rebates", val: rebate, cls: "bg-warning/70" },
    { label: "Gov't discounts (Medicaid, 340B)", val: govDiscounts, cls: "bg-info/70" },
    { label: "Distribution & fees", val: distFees, cls: "bg-secondary/60" },
    { label: "Manufacturer net", val: net, cls: "bg-success/70" },
  ];

  return (
    <DemoCard
      title="Gross-to-net: what a list price actually yields"
      caption="Industry-wide, the gross-to-net gap exceeded $330B a year in recent Drug Channels estimates. Highly rebated categories (insulin pre-2024) ran 70%+ off list; a no-competitor specialty drug may rebate almost nothing."
    >
      <label className="block text-xs font-bold mb-1">
        WAC (list price) per month: {fmt(wac)}
      </label>
      <input
        type="range"
        min="100"
        max="5000"
        step="50"
        value={wac}
        onChange={(e) => setWac(Number(e.target.value))}
        className="range range-primary range-sm w-full"
      />

      <label className="block text-xs font-bold mb-1 mt-3">
        Rebate to PBMs/plans: {rebatePct}% of WAC{" "}
        <span className="font-normal text-base-content/60">
          (drag right for a crowded category)
        </span>
      </label>
      <input
        type="range"
        min="0"
        max="75"
        step="1"
        value={rebatePct}
        onChange={(e) => setRebatePct(Number(e.target.value))}
        className="range range-warning range-sm w-full"
      />

      <div className="mt-4 h-8 w-full rounded-lg overflow-hidden flex border border-base-300">
        {bars.map((b) => (
          <div
            key={b.label}
            className={`${b.cls} h-full transition-all`}
            style={{ width: `${(b.val / wac) * 100}%` }}
            title={b.label}
          />
        ))}
      </div>
      <div className="mt-2 grid grid-cols-2 gap-1 text-xs">
        {bars.map((b) => (
          <div key={b.label} className="flex items-center gap-1">
            <span className={`inline-block w-3 h-3 rounded ${b.cls}`} />
            <span className="text-base-content/70">
              {b.label}: <span className="font-bold">{fmt(b.val)}</span>
            </span>
          </div>
        ))}
      </div>
      <p className="mt-2 text-sm">
        Manufacturer keeps <span className="font-bold text-success">{fmt(net)}</span>{" "}
        of the {fmt(wac)} list — <span className="font-bold">{netPct.toFixed(0)}%</span>.
        Meanwhile a deductible-phase member's cost share was computed off a price
        near list. That mismatch is the gross-to-net controversy in one sentence.
      </p>
    </DemoCard>
  );
};

export default PricingWaterfallDemo;
