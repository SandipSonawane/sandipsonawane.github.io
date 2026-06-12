import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Loss ↔ perplexity, made physical: slide the average cross-entropy loss
// and see the "effective number of choices" the model is hedging between.
const LANDMARKS = [
  { loss: 1.7, label: "strong 2025 model" },
  { loss: 3.37, label: "GPT-2 (WikiText)" },
  { loss: 10.8, label: "untrained (50k vocab)" },
];

const PerplexityDemo = () => {
  const [loss, setLoss] = useState(3.37);

  const ppl = Math.exp(loss);
  const k = Math.round(ppl);
  const barsToShow = Math.min(k, 48);

  return (
    <DemoCard
      title="Perplexity: loss you can picture"
      caption="Perplexity = e^loss — the size of the uniform “dice” that would be exactly as surprised as the model. A loss of 3.37 sounds abstract; “hedging between ~29 next words at every step” does not. Note the exponential: small loss improvements collapse the dice dramatically."
    >
      <label className="block text-xs font-semibold text-base-content mb-1">
        average cross-entropy loss L ={" "}
        <span className="font-mono text-primary">{loss.toFixed(2)}</span> nats/token
      </label>
      <input
        type="range" min="0.5" max="10.8" step="0.01" value={loss}
        onChange={(e) => setLoss(Number(e.target.value))}
        className="range range-xs range-primary w-full"
      />
      <div className="flex gap-1.5 flex-wrap mt-2 mb-4">
        {LANDMARKS.map((m) => (
          <button key={m.label} onClick={() => setLoss(m.loss)}
            className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono ${
              Math.abs(loss - m.loss) < 0.02 ? "bg-primary text-primary-content" : "bg-base-200 text-base-content hover:bg-base-300"
            }`}>
            {m.label}
          </button>
        ))}
      </div>

      <div className="p-3 rounded-lg bg-base-200 font-mono text-sm text-base-content mb-3">
        perplexity = e<sup>{loss.toFixed(2)}</sup> ={" "}
        <span className="font-bold text-primary text-base">
          {ppl >= 1000 ? ppl.toExponential(2) : ppl.toFixed(1)}
        </span>
        <span className="font-sans text-xs text-base-content/60 ml-2">
          ≈ as confused as a fair {k >= 1000 ? k.toLocaleString() : k}-sided die over next tokens
        </span>
      </div>

      {/* the die, drawn */}
      <div className="flex items-end gap-0.5 h-16">
        {Array.from({ length: barsToShow }, (_, i) => (
          <div key={i} className="flex-1 bg-primary/60 rounded-t-sm transition-all duration-200"
            style={{ height: `${Math.max(8, 100 / Math.max(1, barsToShow / 4))}%` }} />
        ))}
        {k > 48 && (
          <span className="text-xs text-base-content/50 ml-2 self-center whitespace-nowrap">
            … ×{(k - 48).toLocaleString()} more
          </span>
        )}
      </div>
      <p className="text-[10px] text-base-content/50 mt-1">
        {k} equally-likely choices carry the same uncertainty as the model&apos;s actual (non-uniform) prediction
      </p>
    </DemoCard>
  );
};

export default PerplexityDemo;
