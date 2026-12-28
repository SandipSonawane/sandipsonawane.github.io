import React, { useMemo, useState } from "react";
import DemoCard from "./DemoCard";

// Quantize a row of weights live: choose bit-width and group size, toggle
// an outlier, and watch where the reconstruction error goes.
const BASE = [
  0.12, -0.31, 0.05, 0.44, -0.18, 0.27, -0.09, 0.36,
  -0.42, 0.21, 0.02, -0.25, 0.33, -0.14, 0.08, -0.38,
];

const QuantizeTensorDemo = () => {
  const [bits, setBits] = useState(4);
  const [groups, setGroups] = useState(1); // 1 = per-tensor, 4 = four groups
  const [outlier, setOutlier] = useState(false);

  const { recon, rmse, maxErr, scales } = useMemo(() => {
    const w = [...BASE];
    if (outlier) w[7] = 3.2; // one activation-style outlier
    const qmax = 2 ** (bits - 1) - 1;
    const gsize = w.length / groups;
    const recon = new Array(w.length);
    const scales = [];
    for (let g = 0; g < groups; g++) {
      const slice = w.slice(g * gsize, (g + 1) * gsize);
      const scale = Math.max(...slice.map(Math.abs)) / qmax;
      scales.push(scale);
      slice.forEach((x, i) => {
        const q = Math.max(-qmax - 1, Math.min(qmax, Math.round(x / scale)));
        recon[g * gsize + i] = q * scale;
      });
    }
    const errs = w.map((x, i) => Math.abs(x - recon[i]));
    return {
      recon,
      rmse: Math.sqrt(errs.reduce((a, e) => a + e * e, 0) / w.length),
      maxErr: Math.max(...errs.slice(0, 7).concat(errs.slice(8))), // err on normal weights
      scales,
    };
  }, [bits, groups, outlier]);

  const w = [...BASE];
  if (outlier) w[7] = 3.2;
  const lim = outlier ? 3.4 : 0.5;

  return (
    <DemoCard
      title="Quantize a tensor, watch the damage"
      caption="Bars: original weights. Dots: their values after quantize→dequantize. Turn the outlier on with per-tensor INT4: one big number stretches the scale so every other weight snaps to a handful of coarse levels. Shrink the group size and the damage stays quarantined in the outlier's group — that's why every practical scheme quantizes in blocks."
    >
      <div className="flex flex-wrap gap-x-6 gap-y-3 mb-4">
        <div>
          <label className="block text-xs font-semibold mb-1">bit-width</label>
          <div className="flex gap-2">
            {[8, 4, 3, 2].map((b) => (
              <button key={b} onClick={() => setBits(b)}
                className={`px-3 py-1 rounded-full text-xs font-mono ${
                  bits === b ? "bg-primary text-primary-content" : "bg-base-200 hover:bg-base-300"
                }`}>
                INT{b}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">scale granularity</label>
          <div className="flex gap-2">
            {[{ g: 1, l: "per-tensor" }, { g: 2, l: "2 groups" }, { g: 4, l: "4 groups" }].map((o) => (
              <button key={o.g} onClick={() => setGroups(o.g)}
                className={`px-3 py-1 rounded-full text-xs font-mono ${
                  groups === o.g ? "bg-primary text-primary-content" : "bg-base-200 hover:bg-base-300"
                }`}>
                {o.l}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">outlier</label>
          <button onClick={() => setOutlier((o) => !o)}
            className={`px-3 py-1 rounded-full text-xs font-bold ${
              outlier ? "bg-rose-500 text-white" : "bg-base-200 text-base-content hover:bg-base-300"
            }`}>
            {outlier ? "w₇ = 3.2 ⚠" : "off"}
          </button>
        </div>
      </div>

      <div className="flex items-end gap-1 h-36 border-b border-base-300 relative">
        {w.map((x, i) => {
          const h = (Math.abs(x) / lim) * 100;
          const rh = (Math.abs(recon[i]) / lim) * 100;
          const up = x >= 0;
          return (
            <div key={i} className="flex-1 relative h-full">
              <div
                className={`absolute left-1/4 right-1/4 ${up ? "bottom-0" : "bottom-0"} ${
                  i === 7 && outlier ? "bg-rose-500/60" : "bg-primary/40"
                } rounded-t`}
                style={{ height: `${h}%` }}
              />
              <div
                className="absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-base-content"
                style={{ bottom: `calc(${rh}% - 4px)` }}
              />
            </div>
          );
        })}
      </div>
      <div className="text-[10px] text-base-content/50 font-mono mt-1 mb-3">
        |w| of 16 weights (bars) vs dequantized values (dots) ·{" "}
        {groups > 1 && `group scales: ${scales.map((s) => s.toFixed(3)).join(", ")}`}
        {groups === 1 && `tensor scale: ${scales[0].toFixed(3)}`}
      </div>

      <div className="grid grid-cols-2 gap-2 text-center font-mono text-xs">
        <div className="p-2 rounded-lg bg-base-200">
          <div className="text-base-content/60">RMSE (all weights)</div>
          <div className="text-primary font-bold text-sm">{rmse.toFixed(4)}</div>
        </div>
        <div className="p-2 rounded-lg bg-base-200">
          <div className="text-base-content/60">worst error, normal weights</div>
          <div className={`font-bold text-sm ${maxErr > 0.08 ? "text-rose-500" : "text-emerald-600"}`}>
            {maxErr.toFixed(4)}
          </div>
        </div>
      </div>
    </DemoCard>
  );
};

export default QuantizeTensorDemo;
