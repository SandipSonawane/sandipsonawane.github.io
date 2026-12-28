import React, { useState } from "react";
import DemoCard from "./DemoCard";

// DRIFT search: start like Local search, but fold in the community layer
// so entity-shaped questions can still surface topically related facts
// that sit outside the entity's immediate 1-hop neighborhood.
const STEPS = [
  {
    lane: "start",
    title: "Question",
    body: '"How does the NimbleParts acquisition fit into Acme Robotics\' broader M&A strategy?"',
  },
  {
    lane: "local",
    title: "Local fan-out (same as plain Local search)",
    body: "Start at \"Acme Robotics\" → 1-hop neighbors: NimbleParts, Raj Patel.",
    note: "This alone answers the acquisition's facts, but nothing here says \"broader strategy.\"",
  },
  {
    lane: "drift",
    title: "DRIFT's addition: pull the community report",
    body: 'The Level-1 community covering Acme\'s "Corporate Development" cluster is retrieved too — its summary mentions two other 2025 acquisitions, ChipWorks and SensorAI, neither directly connected to NimbleParts by any edge.',
    note: "Plain Local search would never reach these — they're outside NimbleParts' neighborhood entirely. The community layer is what surfaces them.",
  },
  {
    lane: "drift",
    title: "Follow-up local search",
    body: "DRIFT generates a targeted follow-up query into the ChipWorks and SensorAI entities to confirm dates and deal size, the same way the original question was answered.",
    note: "This is the \"iterative deepening\" part: DRIFT can spawn further local searches based on what the community layer surfaced.",
  },
  {
    lane: "final",
    title: "Answer",
    body: "NimbleParts is the third of three 2025 acquisitions (with ChipWorks and SensorAI) forming a pattern: Acme is buying component suppliers to vertically integrate its supply chain.",
    note: "A Local-search-only answer would have described the NimbleParts deal correctly and missed the pattern entirely.",
  },
];

const LANE_STYLE = {
  start: "border-base-300 bg-base-200/40",
  local: "border-info/50 bg-info/10",
  drift: "border-secondary/50 bg-secondary/10",
  final: "border-success/50 bg-success/10",
};

const DriftSearchDemo = () => {
  const [shown, setShown] = useState(1);

  return (
    <DemoCard
      title="DRIFT: Local search with a community layer folded in"
      caption="DRIFT costs more than plain Local search — it adds the community lookup and, sometimes, a follow-up search — but far less than a full Global search map-reduce, since it only ever touches the communities near the question's starting entity."
    >
      {STEPS.slice(0, shown).map((s, i) => (
        <div key={i} className={`p-2.5 mb-2 rounded-lg border text-sm ${LANE_STYLE[s.lane]}`}>
          <div className="text-[10px] uppercase tracking-wider font-bold text-base-content/50">{s.title}</div>
          <div className="text-[12.5px]">{s.body}</div>
          {s.note && <div className="text-xs text-base-content/60 mt-1">{s.note}</div>}
        </div>
      ))}

      <div className="flex items-center gap-3 mt-2">
        <button onClick={() => setShown(Math.min(STEPS.length, shown + 1))} disabled={shown >= STEPS.length} className="btn btn-xs btn-primary">
          Next step
        </button>
        <button onClick={() => setShown(1)} className="btn btn-xs btn-ghost">Reset</button>
        <span className="text-xs text-base-content/50">step {shown}/{STEPS.length}</span>
      </div>
    </DemoCard>
  );
};

export default DriftSearchDemo;
