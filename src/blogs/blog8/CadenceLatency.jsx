import React from "react";
import FigureFrame from "./FigureFrame";

// What cadence actually buys: the longest a new problem can sit unheard
// before it reaches you. One missed biweekly quietly doubles the window.
const ROWS = [
  { label: "Weekly", days: 7, cls: "bg-primary", note: "worst case: 7 days" },
  { label: "Biweekly", days: 14, cls: "bg-primary/60", note: "worst case: 14 days" },
  {
    label: "Biweekly + one miss",
    days: 28,
    cls: "bg-error",
    note: "a month of silence",
  },
];

const MAX = 28;

const CadenceLatency = () => (
  <FigureFrame caption="Cadence is really latency: the longest a problem can wait before it has a guaranteed place to be heard. Rogelberg's research found weekly 1:1s produced the best engagement and retention outcomes, biweekly close behind — then a sharp drop-off. Skip one biweekly and a solvable problem gets a month to become a decision.">
    <div className="flex flex-col gap-3">
      {ROWS.map((r) => (
        <div key={r.label}>
          <div className="flex justify-between items-baseline text-xs font-semibold mb-1">
            <span className="text-base-content/80">{r.label}</span>
            <span className="font-mono text-base-content/60">{r.note}</span>
          </div>
          <div className="h-3 rounded-full bg-base-200 overflow-hidden">
            <div
              className={`h-full rounded-full ${r.cls}`}
              style={{ width: `${(r.days / MAX) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
    <div className="flex justify-between text-[10px] font-mono text-base-content/40 mt-2">
      <span>0 days</span>
      <span>28 days</span>
    </div>
  </FigureFrame>
);

export default CadenceLatency;
