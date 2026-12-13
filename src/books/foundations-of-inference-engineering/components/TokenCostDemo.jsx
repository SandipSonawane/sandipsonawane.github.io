import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Cost-per-million-tokens calculator: the whole book's throughput work,
// expressed in dollars.
const PRESETS = [
  { name: "dedicated batch-1", tokS: 25, note: "one user, one H100" },
  { name: "well-batched", tokS: 1500, note: "continuous batching near the goodput peak" },
  { name: "batched + FP8 + spec", tokS: 4000, note: "Chapters 5–8 stacked" },
];

const TokenCostDemo = () => {
  const [price, setPrice] = useState(2.5); // $/GPU-hr
  const [tokS, setTokS] = useState(1500); // output tokens/s per GPU
  const [util, setUtil] = useState(60); // % of the hour spent serving

  const costPerM = (price / (tokS * 3600 * (util / 100))) * 1e6;

  return (
    <DemoCard
      title="What does a token cost?"
      caption="$/M output tokens = GPU-hour price ÷ (tokens/sec × 3600 × utilization). The three presets span this book: the same GPU produces $46-per-million tokens at batch 1 and under $0.30 with Chapters 5–8 applied. The hundredfold spread between providers' prices and hobbyists' bills is this formula, not magic."
    >
      <div className="flex gap-2 flex-wrap mb-4">
        {PRESETS.map((p) => (
          <button key={p.name} onClick={() => setTokS(p.tokS)}
            className={`px-3 py-1 rounded-full text-xs font-mono ${
              tokS === p.tokS ? "bg-primary text-primary-content" : "bg-base-200 hover:bg-base-300 text-base-content"
            }`}
            title={p.note}>
            {p.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-3">
        <div>
          <label className="block text-xs font-semibold mb-1">
            GPU price ={" "}
            <span className="font-mono text-primary">${price.toFixed(2)}/hr</span>
          </label>
          <input type="range" min="0.5" max="10" step="0.25" value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="range range-xs range-primary w-full" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">
            throughput ={" "}
            <span className="font-mono text-primary">{tokS.toLocaleString()} tok/s</span>
          </label>
          <input type="range" min="1.2" max="4" step="0.05" value={Math.log10(tokS)}
            onChange={(e) => setTokS(Math.round(10 ** Number(e.target.value)))}
            className="range range-xs range-primary w-full" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">
            utilization ={" "}
            <span className="font-mono text-primary">{util}%</span>
          </label>
          <input type="range" min="10" max="95" step="5" value={util}
            onChange={(e) => setUtil(Number(e.target.value))}
            className="range range-xs range-primary w-full" />
        </div>
      </div>

      <div className="mt-4 p-4 rounded-lg bg-base-200 text-center">
        <div className="text-xs text-base-content/60 font-mono mb-1">
          cost per million output tokens
        </div>
        <div className={`font-mono font-bold text-3xl ${
          costPerM < 1 ? "text-emerald-600" : costPerM < 5 ? "text-amber-600" : "text-rose-600"
        }`}>
          ${costPerM < 10 ? costPerM.toFixed(2) : costPerM.toFixed(0)}
        </div>
        <div className="text-[10px] text-base-content/50 font-mono mt-2">
          for reference (2026): frontier APIs charge ~$2–15 /M output · open-model APIs ~$0.1–2 /M (DeepSeek-V4-Pro: $0.87) · H100 rents for $1.49–3.29/hr at specialist clouds
        </div>
      </div>
    </DemoCard>
  );
};

export default TokenCostDemo;
