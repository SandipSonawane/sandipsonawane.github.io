import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Speculative decoding as a scripted animation: a draft model proposes
// chunks, the target model verifies them in one pass each round.
const ROUNDS = [
  {
    draft: ["The", "report", "is", "done"],
    accepted: 3,
    correction: "due",
  },
  {
    draft: ["on", "Friday", "at", "noon"],
    accepted: 4,
    correction: null,
  },
  {
    draft: ["sharp", "."],
    accepted: 0,
    correction: ".",
  },
];

const SpeculativeDemo = () => {
  const [round, setRound] = useState(0);

  const done = round >= ROUNDS.length;
  const played = ROUNDS.slice(0, round);
  const tokensOut = played.reduce(
    (n, r) => n + r.accepted + (r.correction ? 1 : 0),
    0
  );

  return (
    <DemoCard
      title="Speculative decoding, round by round"
      caption="Each verification round costs the big model roughly one normal generation lap, but can emit several tokens: the accepted draft prefix plus its own correction. Easy stretches fly; the one mispredicted word costs exactly one correction — and the output is identical to what the big model would have written alone."
    >
      <div className="font-mono text-base leading-loose mb-4 min-h-16">
        {played.map((r, i) => (
          <span key={i}>
            {r.draft.slice(0, r.accepted).map((t, j) => (
              <span key={j} className="px-1 py-0.5 mx-0.5 rounded bg-emerald-500/20 text-emerald-700 dark:text-emerald-400">
                {t}
              </span>
            ))}
            {r.accepted < r.draft.length && (
              <span className="px-1 py-0.5 mx-0.5 rounded bg-rose-500/20 text-rose-600 line-through">
                {r.draft[r.accepted]}
              </span>
            )}
            {r.correction && (
              <span className="px-1 py-0.5 mx-0.5 rounded bg-blue-500/20 text-blue-700 dark:text-blue-400 font-bold">
                {r.correction}
              </span>
            )}
          </span>
        ))}
        {!done && <span className="inline-block w-2.5 h-5 ml-1 bg-primary animate-pulse align-middle" />}
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        {!done ? (
          <button
            onClick={() => setRound((r) => Math.min(r + 1, ROUNDS.length))}
            className="px-4 py-1.5 text-xs font-bold rounded-full bg-primary text-primary-content hover:opacity-90"
          >
            Draft 🏃 + verify round {round + 1}
          </button>
        ) : (
          <span className="text-xs font-semibold text-emerald-600">✓ sentence complete</span>
        )}
        {round > 0 && (
          <button
            onClick={() => setRound(0)}
            className="px-3 py-1.5 text-xs font-semibold rounded-full bg-base-200 hover:bg-base-300 text-base-content"
          >
            ↺ Reset
          </button>
        )}
        {round > 0 && (
          <span className="font-mono text-xs text-base-content/70">
            {tokensOut} tokens from {round} big-model {round === 1 ? "pass" : "passes"}
            {" "}(vs {tokensOut} without speculation) —{" "}
            <span className="font-bold text-emerald-600">
              {(tokensOut / round).toFixed(1)}× per pass
            </span>
          </span>
        )}
      </div>

      <div className="mt-3 flex gap-4 flex-wrap text-[11px] text-base-content/60">
        <span><span className="inline-block w-2.5 h-2.5 rounded-sm bg-emerald-500/40 mr-1" />draft accepted</span>
        <span><span className="inline-block w-2.5 h-2.5 rounded-sm bg-rose-500/40 mr-1" />draft rejected</span>
        <span><span className="inline-block w-2.5 h-2.5 rounded-sm bg-blue-500/40 mr-1" />big model&apos;s correction</span>
      </div>
    </DemoCard>
  );
};

export default SpeculativeDemo;
