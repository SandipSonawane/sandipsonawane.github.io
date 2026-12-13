import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Two 2-D "word vectors" whose directions the reader controls. Shows the
// live dot product and cosine similarity so geometric closeness becomes
// tangible.
const toRad = (deg) => (deg * Math.PI) / 180;

const PRESETS = [
  { label: "king · queen", a: 35, b: 50 },
  { label: "king · banana", a: 35, b: 150 },
  { label: "hot · cold", a: 20, b: 200 },
];

const VectorSimilarityDemo = () => {
  const [angleA, setAngleA] = useState(35);
  const [angleB, setAngleB] = useState(50);

  const len = 1.0;
  const ax = Math.cos(toRad(angleA)) * len;
  const ay = Math.sin(toRad(angleA)) * len;
  const bx = Math.cos(toRad(angleB)) * len;
  const by = Math.sin(toRad(angleB)) * len;

  const dot = ax * bx + ay * by;
  const cos = dot / (len * len);

  // SVG coordinates: origin at center-bottom-ish, y flipped.
  const cx = 130;
  const cy = 130;
  const scale = 100;
  const tip = (x, y) => [cx + x * scale, cy - y * scale];
  const [axp, ayp] = tip(ax, ay);
  const [bxp, byp] = tip(bx, by);

  const simColor =
    cos > 0.7 ? "text-emerald-600" : cos > 0.2 ? "text-amber-600" : "text-rose-600";
  const simWord =
    cos > 0.7 ? "very similar" : cos > 0.2 ? "loosely related" : "unrelated / opposite";

  return (
    <DemoCard
      title="Similarity is an angle"
      caption="Drag the sliders (or pick a preset) to rotate the two word vectors. The closer their directions, the higher the cosine similarity — that single number is how models compare meanings."
    >
      <div className="flex flex-col sm:flex-row gap-6 items-center">
        <svg viewBox="0 0 260 170" className="w-64 shrink-0">
          {/* axes */}
          <line x1="10" y1={cy} x2="250" y2={cy} stroke="currentColor" strokeOpacity="0.2" />
          <line x1={cx} y1="10" x2={cx} y2="160" stroke="currentColor" strokeOpacity="0.2" />
          {/* angle arc between vectors */}
          <path
            d={`M ${cx + 30 * Math.cos(toRad(angleA))} ${cy - 30 * Math.sin(toRad(angleA))}
                A 30 30 0 ${Math.abs(angleB - angleA) > 180 ? 1 : 0} ${angleB > angleA ? 0 : 1}
                ${cx + 30 * Math.cos(toRad(angleB))} ${cy - 30 * Math.sin(toRad(angleB))}`}
            fill="none"
            stroke="#f59e0b"
            strokeWidth="2"
          />
          {/* vector A */}
          <line x1={cx} y1={cy} x2={axp} y2={ayp} stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" />
          <circle cx={axp} cy={ayp} r="5" fill="#3b82f6" />
          <text x={axp + 8} y={ayp} fontSize="12" fill="#3b82f6" fontWeight="700">a</text>
          {/* vector B */}
          <line x1={cx} y1={cy} x2={bxp} y2={byp} stroke="#10b981" strokeWidth="3" strokeLinecap="round" />
          <circle cx={bxp} cy={byp} r="5" fill="#10b981" />
          <text x={bxp + 8} y={byp} fontSize="12" fill="#10b981" fontWeight="700">b</text>
        </svg>

        <div className="flex-1 w-full">
          <label className="block text-xs font-semibold text-blue-500 mb-1">
            direction of a — {angleA}°
          </label>
          <input
            type="range" min="0" max="360" value={angleA}
            onChange={(e) => setAngleA(Number(e.target.value))}
            className="range range-xs range-primary w-full"
          />
          <label className="block text-xs font-semibold text-emerald-500 mt-3 mb-1">
            direction of b — {angleB}°
          </label>
          <input
            type="range" min="0" max="360" value={angleB}
            onChange={(e) => setAngleB(Number(e.target.value))}
            className="range range-xs range-success w-full"
          />

          <div className="flex gap-2 mt-3 flex-wrap">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                onClick={() => { setAngleA(p.a); setAngleB(p.b); }}
                className="px-3 py-1 rounded-full text-xs font-mono bg-base-200 hover:bg-base-300 text-base-content"
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="mt-4 p-3 rounded-lg bg-base-200 font-mono text-sm text-base-content">
            <div>a · b = {dot.toFixed(2)}</div>
            <div>
              cos(θ) = <span className={`font-bold ${simColor}`}>{cos.toFixed(2)}</span>
              <span className="ml-2 text-xs font-sans text-base-content/60">({simWord})</span>
            </div>
          </div>
        </div>
      </div>
    </DemoCard>
  );
};

export default VectorSimilarityDemo;
