import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Fixed logits for the next token after "The capital of France is" —
// the reader reshapes the distribution with a temperature slider and can
// sample from it to feel the randomness change.
const CANDIDATES = [
  { token: "Paris", logit: 6.0 },
  { token: "the", logit: 3.2 },
  { token: "located", logit: 2.8 },
  { token: "a", logit: 2.1 },
  { token: "Lyon", logit: 1.4 },
  { token: "beautiful", logit: 1.0 },
];

const softmax = (logits, T) => {
  const scaled = logits.map((l) => l / T);
  const m = Math.max(...scaled);
  const exps = scaled.map((s) => Math.exp(s - m));
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map((e) => e / sum);
};

const TemperatureDemo = () => {
  const [temp, setTemp] = useState(1.0);
  const [samples, setSamples] = useState([]);

  const probs = softmax(CANDIDATES.map((c) => c.logit), temp);

  const sample = () => {
    let r = Math.random();
    let idx = 0;
    for (let i = 0; i < probs.length; i++) {
      r -= probs[i];
      if (r <= 0) { idx = i; break; }
    }
    setSamples((s) => [...s.slice(-11), CANDIDATES[idx].token]);
  };

  return (
    <DemoCard
      title="Temperature reshapes the dice"
      caption="Same model, same logits — only the temperature changes. Low T sharpens the distribution toward the favorite; high T flattens it and lets unlikely words through. Hit “Sample” a few times at each setting."
    >
      <p className="font-mono text-base mb-4 text-base-content">
        <span className="opacity-60">The capital of France is</span>
        <span className="inline-block w-2.5 h-5 ml-1 bg-primary animate-pulse align-middle" />
      </p>

      <label className="block text-xs font-semibold text-base-content mb-1">
        temperature T = <span className="font-mono text-primary">{temp.toFixed(1)}</span>
        <span className="ml-2 font-normal text-base-content/60">
          {temp <= 0.4 ? "(nearly deterministic)" : temp <= 1.2 ? "(balanced)" : "(creative / risky)"}
        </span>
      </label>
      <input
        type="range" min="0.1" max="2.5" step="0.1" value={temp}
        onChange={(e) => setTemp(Number(e.target.value))}
        className="range range-xs range-primary w-full mb-4"
      />

      <div className="flex flex-col gap-2">
        {CANDIDATES.map((c, i) => (
          <div key={c.token} className="flex items-center gap-3">
            <span className="w-24 shrink-0 text-right font-mono text-sm text-base-content">
              {c.token}
            </span>
            <div className="flex-1 h-6 rounded bg-base-200 overflow-hidden">
              <div
                className="h-full rounded bg-primary/70 transition-all duration-200"
                style={{ width: `${probs[i] * 100}%` }}
              />
            </div>
            <span className="w-14 shrink-0 font-mono text-xs text-base-content/60">
              {(probs[i] * 100).toFixed(1)}%
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-3 mt-4 flex-wrap">
        <button
          onClick={sample}
          className="px-4 py-1.5 text-xs font-bold rounded-full bg-primary text-primary-content hover:opacity-90"
        >
          🎲 Sample a token
        </button>
        {samples.length > 0 && (
          <button
            onClick={() => setSamples([])}
            className="px-3 py-1.5 text-xs font-semibold rounded-full bg-base-200 hover:bg-base-300 text-base-content"
          >
            clear
          </button>
        )}
      </div>
      {samples.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {samples.map((s, i) => (
            <span
              key={i}
              className={`px-2 py-0.5 rounded font-mono text-sm ${
                s === "Paris" ? "bg-emerald-500/20 text-emerald-700 dark:text-emerald-400" : "bg-amber-500/20 text-amber-700 dark:text-amber-400"
              }`}
            >
              {s}
            </span>
          ))}
        </div>
      )}
    </DemoCard>
  );
};

export default TemperatureDemo;
