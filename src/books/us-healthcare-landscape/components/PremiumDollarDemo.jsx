import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Take $100 of commercial premium apart, one layer at a time, and see which
// player ends up holding each piece — and what margin they earn on it.

const TREE = {
  id: "premium",
  label: "$100 of commercial premium",
  amount: 100,
  note: "Paid mostly by an employer, ultimately out of wages. Click any slice to break it open.",
  parts: [
    {
      id: "claims",
      label: "Medical & pharmacy claims",
      amount: 85,
      color: "#2563eb",
      who: "Out the door to providers, pharmacies, and manufacturers",
      note: "The ACA's MLR rule makes this a floor, not a target: large-group plans must spend at least 85% of premium on care and quality improvement or rebate the difference. Big carriers report ratios in the mid-to-high 80s.",
      parts: [
        {
          id: "hospital",
          label: "Hospitals & facilities",
          amount: 31,
          color: "#059669",
          who: "Providers",
          note: "The largest single destination of American health spending. Hospital operating margins still run in the low single digits — the money arrives and leaves as labor, facilities, and supplies.",
        },
        {
          id: "physician",
          label: "Physicians & clinical services",
          amount: 21,
          color: "#10b981",
          who: "Providers",
          note: "Priced off RVUs and the Medicare fee schedule, marked up by commercial contracts. Most of these physicians are now employed by systems, insurers, or private equity rather than themselves.",
        },
        {
          id: "drugs",
          label: "Prescription drugs",
          amount: 17,
          color: "#ea580c",
          who: "Manufacturers, pharmacies, PBMs",
          note: "Retail plus clinician-administered drugs. This is the only slice where the money visibly flows backward later, as rebates. Open it.",
          parts: [
            {
              id: "manufacturer",
              label: "Manufacturers, net of rebates",
              amount: 9.6,
              color: "#ea580c",
              who: "Drug manufacturers",
              note: "What actually reaches the manufacturer after rebates, 340B discounts, and Medicaid best price. Big-cap pharma net margins run 15–25% — the highest in the system, against roughly a 90% clinical failure rate.",
            },
            {
              id: "rebate",
              label: "Rebates & discounts, returned upstream",
              amount: 4.2,
              color: "#f59e0b",
              who: "Back to the PBM, then the plan sponsor",
              note: "Never a payment at the counter — a check months later. Most large contracts now pass nearly all of it back to the employer, which is why the gap between list and net keeps widening.",
            },
            {
              id: "pharmacy",
              label: "Pharmacies",
              amount: 1.9,
              color: "#0891b2",
              who: "Pharmacies",
              note: "Dispensing margin on thousands of scripts a week, minus performance fees clawed back afterward. Independent pharmacies keep closing for exactly this reason.",
            },
            {
              id: "pbm",
              label: "PBM gross profit",
              amount: 0.9,
              color: "#db2777",
              who: "PBMs",
              note: "A few dollars per adjusted script — but at billions of scripts, and increasingly earned in their own mail and specialty pharmacies rather than in the rebate.",
            },
            {
              id: "wholesaler",
              label: "Wholesalers",
              amount: 0.4,
              color: "#0e7490",
              who: "Wholesalers",
              note: "Three companies move ~90% of the country's drug volume on a margin measured in fractions of a percent. Scale is the entire business model.",
            },
          ],
        },
        {
          id: "other",
          label: "Post-acute, behavioral, labs, imaging, DME",
          amount: 12,
          color: "#0d9488",
          who: "Providers & health services companies",
          note: "The quiet quarter of the claims dollar, and the fastest-growing acquisition target: home health, skilled nursing, behavioral health, and diagnostics.",
        },
        {
          id: "svc",
          label: "Care & utilization management",
          amount: 4,
          color: "#7c3aed",
          who: "Health services companies",
          note: "Counted as a quality-improvement or medical expense — often paid to a company that shares a parent with the insurer, which is precisely why this line is contested.",
        },
      ],
    },
    {
      id: "admin",
      label: "Administration & operations",
      amount: 9,
      color: "#64748b",
      who: "Payers",
      note: "Claims systems, networks, call centers, provider contracting, actuarial, compliance. Also the analytics and data science teams — the people reading this book are paid out of this slice, not the claims slice.",
    },
    {
      id: "fees",
      label: "Taxes, assessments, broker commissions",
      amount: 3,
      color: "#a8a29e",
      who: "Governments & brokers",
      note: "Premium taxes, ACA assessments, and the broker or consultant who sold the plan to the employer — a real and rarely discussed line in every premium.",
    },
    {
      id: "profit",
      label: "Underwriting profit",
      amount: 3,
      color: "#e11d48",
      who: "Payers",
      note: "Net margins at the large public insurers run in the low single digits of revenue. This number is the reason the interesting money moved to the businesses on the other side of the MLR line.",
    },
  ],
};

const money = (n) => (n % 1 === 0 ? `$${n}` : `$${n.toFixed(2)}`);

const PremiumDollarDemo = () => {
  const [path, setPath] = useState([]);

  // Walk the id path down from the root to the currently open node.
  const trail = path.reduce(
    (acc, id) => {
      const next = acc[acc.length - 1].parts.find((p) => p.id === id);
      return next ? [...acc, next] : acc;
    },
    [TREE]
  );
  const node = trail[trail.length - 1];
  const parts = node.parts || [];

  return (
    <DemoCard
      title="Follow $100 of premium all the way down"
      caption="The 85/15 split is the MLR rule; the shares inside the claims dollar follow the national spending mix, so any particular employer's will differ. The shape, not the decimal, is the point."
    >
      <div className="flex flex-wrap items-center gap-1 mb-2 text-xs">
        {trail.map((n, i) => (
          <React.Fragment key={n.id}>
            {i > 0 && <span className="opacity-40">›</span>}
            <button
              onClick={() => setPath(path.slice(0, i))}
              className={`px-2 py-0.5 rounded font-bold ${
                i === trail.length - 1
                  ? "bg-base-300"
                  : "hover:bg-base-200 opacity-70"
              }`}
            >
              {n.label} · {money(n.amount)}
            </button>
          </React.Fragment>
        ))}
      </div>

      <div className="flex w-full h-14 rounded-lg overflow-hidden border border-base-300 mb-1">
        {parts.map((p) => (
          <button
            key={p.id}
            onClick={() => p.parts && setPath([...path, p.id])}
            title={`${p.label} — ${money(p.amount)}`}
            style={{
              width: `${(p.amount / node.amount) * 100}%`,
              background: p.color,
            }}
            className={`relative flex items-center justify-center text-white text-[10px] font-bold transition-opacity hover:opacity-80 ${
              p.parts ? "cursor-zoom-in" : "cursor-default"
            }`}
          >
            <span className="px-0.5 truncate">
              {money(p.amount)}
              {p.parts ? " ⌄" : ""}
            </span>
          </button>
        ))}
      </div>
      <p className="text-[11px] text-base-content/60 mb-3">{node.note}</p>

      <div className="space-y-1">
        {parts.map((p) => (
          <div
            key={p.id}
            className="flex gap-2 p-2 rounded-lg border border-base-300"
          >
            <div
              className="w-1.5 rounded-full shrink-0"
              style={{ background: p.color }}
            />
            <div>
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="text-xs font-bold">{p.label}</span>
                <span className="text-xs font-mono">{money(p.amount)}</span>
                <span className="text-[10px] text-base-content/50">
                  → {p.who}
                </span>
                {p.parts && (
                  <button
                    onClick={() => setPath([...path, p.id])}
                    className="text-[10px] font-bold text-primary hover:underline"
                  >
                    break it open
                  </button>
                )}
              </div>
              <p className="text-[11px] text-base-content/70">{p.note}</p>
            </div>
          </div>
        ))}
      </div>
    </DemoCard>
  );
};

export default PremiumDollarDemo;
