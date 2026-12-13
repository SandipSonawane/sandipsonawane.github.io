import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Toggle 30-day fills on a 12-month timeline and compute PDC the way
// PQA/CMS measures do — with overlapping supply carried forward.
const DAYS = 360;
const SUPPLY = 30;

const computePdc = (fills) => {
  const covered = new Array(DAYS).fill(false);
  let carry = 0; // next free day pointer per overlap-shift rule
  const fillDays = fills
    .map((on, m) => (on ? m * 30 : null))
    .filter((d) => d !== null);
  fillDays.forEach((day) => {
    const start = Math.max(day, carry);
    for (let d = start; d < Math.min(start + SUPPLY, DAYS); d++) covered[d] = true;
    carry = Math.min(start + SUPPLY, DAYS);
  });
  return covered;
};

const PRESETS = {
  "Perfect refiller": [true, true, true, true, true, true, true, true, true, true, true, true],
  "Summer gap": [true, true, true, true, false, false, true, true, true, true, true, true],
  "Fades away": [true, true, true, true, true, true, true, false, false, false, false, false],
  "Chaotic but adherent": [true, false, true, true, false, true, true, true, false, true, true, true],
};

const PdcCalculatorDemo = () => {
  const [fills, setFills] = useState(PRESETS["Summer gap"]);
  const covered = computePdc(fills);
  const coveredDays = covered.filter(Boolean).length;
  const pdc = (coveredDays / DAYS) * 100;
  const pass = pdc >= 80;

  const toggle = (i) => {
    const next = [...fills];
    next[i] = !next[i];
    setFills(next);
  };

  return (
    <DemoCard
      title="PDC: adherence, as the Star measures compute it"
      caption="PDC = covered days ÷ days in period, counting each day at most once (early refills shift forward, they don't double-count). The magic threshold is 80% — the line Medicare Star adherence measures, and most adherence-model labels, are built on."
    >
      <div className="flex flex-wrap gap-1 mb-3">
        {Object.entries(PRESETS).map(([name, pattern]) => (
          <button
            key={name}
            onClick={() => setFills(pattern)}
            className="text-[11px] px-2 py-1 rounded-full border border-base-300 hover:border-primary"
          >
            {name}
          </button>
        ))}
      </div>

      <div className="text-xs font-bold mb-1">
        Click months to add/remove a 30-day fill:
      </div>
      <div className="grid grid-cols-12 gap-1 mb-3">
        {fills.map((on, i) => (
          <button
            key={i}
            onClick={() => toggle(i)}
            className={`h-9 rounded-lg border text-[10px] font-bold transition-all ${
              on
                ? "bg-primary text-primary-content border-primary"
                : "bg-base-200 border-base-300 text-base-content/40 hover:border-primary"
            }`}
          >
            M{i + 1}
          </button>
        ))}
      </div>

      <div className="text-xs font-bold mb-1">Days covered:</div>
      <div className="flex h-5 w-full rounded overflow-hidden border border-base-300 mb-3">
        {Array.from({ length: 72 }, (_, i) => {
          const dayBlockCovered = covered[i * 5];
          return (
            <div
              key={i}
              className={`flex-1 ${
                dayBlockCovered ? "bg-success/70" : "bg-error/30"
              }`}
            />
          );
        })}
      </div>

      <div className="flex items-center gap-4">
        <div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-base-content/50">
            PDC
          </div>
          <div
            className={`text-3xl font-bold ${pass ? "text-success" : "text-error"}`}
          >
            {pdc.toFixed(0)}%
          </div>
        </div>
        <p className="text-xs text-base-content/70">
          {coveredDays} of {DAYS} days covered.{" "}
          {pass
            ? "≥80%: this member counts as adherent for the measure."
            : "Below 80%: non-adherent for the measure — and a target for the outreach models of Chapter 11."}
        </p>
      </div>
    </DemoCard>
  );
};

export default PdcCalculatorDemo;
