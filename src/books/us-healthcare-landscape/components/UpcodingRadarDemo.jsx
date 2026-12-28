import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Shift a provider's E/M level mix and watch a simple peer-comparison
// fraud flag fire — the core move of FWA analytics.
const LEVELS = ["99211", "99212", "99213", "99214", "99215"];
const PEER = [2, 15, 48, 28, 7]; // typical office-visit mix, %

// intensity slider morphs the distribution from peer-like to top-heavy
const mix = (t) => {
  const shifted = [
    Math.max(0, 2 - t * 2),
    Math.max(2, 15 - t * 13),
    Math.max(5, 48 - t * 38),
    28 + t * 22,
    7 + t * 31,
  ];
  const sum = shifted.reduce((a, b) => a + b, 0);
  return shifted.map((v) => (v / sum) * 100);
};

const UpcodingRadarDemo = () => {
  const [t, setT] = useState(0.15);
  const provider = mix(t);
  // simple divergence score vs peers
  const divergence = provider.reduce(
    (acc, p, i) => acc + Math.abs(p - PEER[i]),
    0
  );
  const flagged = divergence > 45;
  const avgLevel =
    provider.reduce((acc, p, i) => acc + p * (i + 1), 0) / 100;

  return (
    <DemoCard
      title="Upcoding radar: a provider vs. their peers"
      caption="Real FWA systems do exactly this with more math: compare each provider's code-level mix to a specialty/region peer group, rank the outliers, send the top of the list to investigators. OIG audits of Medicare E/M billing use the same logic."
    >
      <label className="block text-xs font-bold mb-1">
        This provider's billing intensity
      </label>
      <input
        type="range"
        min="0"
        max="1"
        step="0.01"
        value={t}
        onChange={(e) => setT(Number(e.target.value))}
        className="range range-primary range-sm w-full"
      />

      <div className="mt-3 space-y-1">
        {LEVELS.map((code, i) => (
          <div key={code} className="flex items-center gap-2">
            <span className="font-mono text-[11px] w-12">{code}</span>
            <div className="flex-1 h-5 bg-base-300/50 rounded overflow-hidden relative">
              <div
                className="h-full bg-primary/70 transition-all"
                style={{ width: `${provider[i]}%` }}
              />
              <div
                className="absolute top-0 h-full border-r-2 border-error"
                style={{ width: `${PEER[i]}%` }}
                title={`Peer average: ${PEER[i]}%`}
              />
            </div>
            <span className="text-[11px] w-10 text-right">
              {provider[i].toFixed(0)}%
            </span>
          </div>
        ))}
      </div>
      <div className="mt-1 text-[10px] text-base-content/50">
        Blue bars = this provider · red ticks = peer average. 99211 (minimal)
        → 99215 (highest complexity, pays ~3x a 99213).
      </div>

      <div className="mt-3 p-3 rounded-lg border border-base-300 bg-base-200/50 flex items-center gap-4">
        <div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-base-content/50">
            Avg billed level
          </div>
          <div className="text-2xl font-bold">{avgLevel.toFixed(2)}</div>
        </div>
        <div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-base-content/50">
            Peer divergence
          </div>
          <div className="text-2xl font-bold">{divergence.toFixed(0)}</div>
        </div>
        <div
          className={`ml-auto text-sm font-bold ${
            flagged ? "text-error" : "text-success"
          }`}
        >
          {flagged ? "⚠ Flagged for review" : "Within peer norms"}
        </div>
      </div>
    </DemoCard>
  );
};

export default UpcodingRadarDemo;
