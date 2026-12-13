import React, { useState } from "react";
import DemoCard from "./DemoCard";

// The attention mask as a clickable T×T grid: who may look at whom, under
// the four masking regimes used by real models. Click a row (query) to
// highlight exactly which keys it can see.
const T = 8;
const WINDOW = 3;
const TOKENS = ["The", "cat", "sat", "on", "the", "mat", "and", "purred"];

const MODES = {
  bidirectional: {
    label: "Bidirectional (BERT)",
    allowed: (i, j) => true,
    note: "every token sees everything — great for reading, useless for next-token prediction",
  },
  causal: {
    label: "Causal (GPT)",
    allowed: (i, j) => j <= i,
    note: "each token sees only its past — the open-book exam stays honest",
  },
  window: {
    label: `Sliding window (w=${WINDOW})`,
    allowed: (i, j) => j <= i && i - j < WINDOW,
    note: "a causal band — compute stays linear in length; depth extends the reach",
  },
  sink: {
    label: "Window + attention sinks",
    allowed: (i, j) => (j <= i && i - j < WINDOW) || (j <= i && j < 2),
    note: "the window plus the first tokens, kept forever — the streaming-LLM recipe",
  },
};

const MaskExplorerDemo = ({ initialMode = "causal" }) => {
  const [mode, setMode] = useState(initialMode);
  const [row, setRow] = useState(5);

  const { allowed, note } = MODES[mode];
  const visibleCount = TOKENS.filter((_, j) => allowed(row, j)).length;

  return (
    <DemoCard
      title="Who may look at whom?"
      caption="Rows are queries, columns are keys; filled cells are allowed attention. Click a row to ask: standing at this token, what can I see? Switch regimes to compare the four masks used in production models."
    >
      <div className="flex gap-2 flex-wrap mb-4">
        {Object.entries(MODES).map(([key, m]) => (
          <button
            key={key}
            onClick={() => setMode(key)}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
              mode === key
                ? "bg-primary text-primary-content"
                : "bg-base-200 text-base-content hover:bg-base-300"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto">
        <div className="inline-block">
          {/* header row */}
          <div className="flex">
            <div className="w-16 shrink-0" />
            {TOKENS.map((t, j) => (
              <div key={j} className="w-9 text-center font-mono text-[9px] text-base-content/60 truncate px-0.5">
                {t}
              </div>
            ))}
          </div>
          {TOKENS.map((t, i) => (
            <div
              key={i}
              className={`flex items-center cursor-pointer group ${i === row ? "" : "opacity-80"}`}
              onClick={() => setRow(i)}
            >
              <div
                className={`w-16 shrink-0 text-right pr-2 font-mono text-[10px] truncate ${
                  i === row ? "font-bold text-primary" : "text-base-content/60 group-hover:text-base-content"
                }`}
              >
                {t}
              </div>
              {TOKENS.map((_, j) => {
                const ok = allowed(i, j);
                const active = i === row;
                return (
                  <div key={j} className="w-9 h-7 p-0.5">
                    <div
                      className={`w-full h-full rounded-sm transition-colors duration-200 ${
                        ok
                          ? active
                            ? "bg-primary"
                            : "bg-primary/30"
                          : active
                            ? "bg-base-300"
                            : "bg-base-200"
                      }`}
                    />
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <p className="mt-3 text-sm text-base-content/70">
        <span className="font-mono font-bold text-base-content">“{TOKENS[row]}”</span>{" "}
        (position {row + 1}) sees{" "}
        <span className="font-bold text-primary">{visibleCount} of {T}</span>{" "}
        tokens — <span className="italic">{note}</span>.
      </p>
    </DemoCard>
  );
};

export default MaskExplorerDemo;
