import React, { useState } from "react";
import DemoCard from "./DemoCard";

// The classic coreference example: the attention pattern for "it" flips
// depending on a single word at the end of the sentence. Weights are
// hand-crafted to mirror what trained heads actually do.
const SENTENCES = {
  tired: {
    tokens: ["The", "animal", "didn't", "cross", "the", "street", "because", "it", "was", "too", "tired"],
    weights: {
      7: [0.03, 0.62, 0.02, 0.04, 0.02, 0.08, 0.03, 0.05, 0.02, 0.02, 0.07], // "it" → animal
      1: [0.18, 0.30, 0.06, 0.10, 0.04, 0.08, 0.03, 0.12, 0.03, 0.02, 0.04],
      5: [0.06, 0.10, 0.03, 0.22, 0.16, 0.28, 0.04, 0.05, 0.02, 0.02, 0.02],
      10: [0.02, 0.28, 0.03, 0.04, 0.02, 0.05, 0.04, 0.30, 0.10, 0.08, 0.04],
    },
  },
  wide: {
    tokens: ["The", "animal", "didn't", "cross", "the", "street", "because", "it", "was", "too", "wide"],
    weights: {
      7: [0.02, 0.09, 0.02, 0.04, 0.04, 0.58, 0.03, 0.05, 0.02, 0.02, 0.09], // "it" → street
      1: [0.18, 0.30, 0.06, 0.10, 0.04, 0.08, 0.03, 0.12, 0.03, 0.02, 0.04],
      5: [0.06, 0.10, 0.03, 0.22, 0.16, 0.28, 0.04, 0.05, 0.02, 0.02, 0.02],
      10: [0.02, 0.05, 0.03, 0.06, 0.03, 0.32, 0.04, 0.26, 0.08, 0.07, 0.04],
    },
  },
};

const AttentionDemo = () => {
  const [variant, setVariant] = useState("tired");
  const [selected, setSelected] = useState(7);

  const { tokens, weights } = SENTENCES[variant];
  const row = weights[selected];
  const maxW = row ? Math.max(...row) : 1;

  return (
    <DemoCard
      title="What is “it”? Attention decides"
      caption="Click an underlined word to see where its attention goes (darker = more weight). Swap the last word and watch “it” change its mind about what it refers to — same word, different context, different meaning."
    >
      <div className="flex gap-2 mb-4">
        {["tired", "wide"].map((v) => (
          <button
            key={v}
            onClick={() => setVariant(v)}
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              variant === v
                ? "bg-primary text-primary-content"
                : "bg-base-200 text-base-content hover:bg-base-300"
            }`}
          >
            “…too {v}”
          </button>
        ))}
      </div>

      <p className="leading-loose text-lg">
        {tokens.map((tok, i) => {
          const clickable = weights[i] !== undefined;
          const w = row ? row[i] : 0;
          const isSelected = i === selected;
          return (
            <span
              key={i}
              onClick={clickable ? () => setSelected(i) : undefined}
              className={`px-1.5 py-0.5 mx-0.5 rounded font-mono text-base transition-colors duration-300 ${
                clickable ? "cursor-pointer underline decoration-dotted underline-offset-4" : ""
              } ${isSelected ? "ring-2 ring-primary font-bold" : ""}`}
              style={{
                backgroundColor: isSelected
                  ? undefined
                  : `rgba(59, 130, 246, ${(w / maxW) * 0.85})`,
                color: !isSelected && w / maxW > 0.55 ? "white" : undefined,
              }}
            >
              {tok}
            </span>
          );
        })}
      </p>

      {row && (
        <p className="mt-4 text-sm text-base-content/70">
          <span className="font-mono font-bold text-base-content">
            “{tokens[selected]}”
          </span>{" "}
          pays most attention to{" "}
          <span className="font-mono font-bold text-primary">
            “{tokens[row.indexOf(maxW)]}”
          </span>{" "}
          ({(maxW * 100).toFixed(0)}% of its attention budget).
        </p>
      )}
    </DemoCard>
  );
};

export default AttentionDemo;
