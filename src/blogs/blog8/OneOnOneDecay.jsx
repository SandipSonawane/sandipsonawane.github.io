import React from "react";
import FigureFrame from "./FigureFrame";

// The quiet death of a 1:1 — value of the meeting decaying stage by stage
// as it slides from real conversation to a bumped calendar slot.
const STAGES = [
  { week: "Week 1", label: "A real conversation", value: 1.0 },
  { week: "Week 6", label: "A status update", value: 0.6 },
  { week: "Week 10", label: "“Let's go biweekly”", value: 0.38 },
  { week: "Week 16", label: "Monthly now", value: 0.22 },
  { week: "Week 20", label: "Bumped. Again.", value: 0.08 },
];

const OneOnOneDecay = () => (
  <FigureFrame caption="The quiet death of a one-on-one. Nothing dramatic happens — the meeting just loses a little purpose every week until cancelling it feels reasonable.">
    <div className="flex items-end justify-between gap-2 sm:gap-3 h-40">
      {STAGES.map((s, i) => (
        <div key={s.week} className="flex flex-col items-center flex-1 h-full justify-end min-w-0">
          <div
            className="w-full max-w-[3.5rem] rounded-t bg-primary"
            style={{ height: `${s.value * 100}%`, opacity: 1 - i * 0.19 }}
          />
        </div>
      ))}
    </div>
    <div className="border-t border-base-300 mt-0 pt-2 flex justify-between gap-2 sm:gap-3">
      {STAGES.map((s) => (
        <div key={s.week} className="flex-1 text-center min-w-0">
          <div className="text-[10px] sm:text-xs font-mono text-base-content/50">
            {s.week}
          </div>
          <div className="text-[10px] sm:text-xs font-semibold text-base-content/80 leading-tight mt-0.5">
            {s.label}
          </div>
        </div>
      ))}
    </div>
  </FigureFrame>
);

export default OneOnOneDecay;
