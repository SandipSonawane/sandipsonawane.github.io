import React, { useState } from "react";
import DemoCard from "./DemoCard";

// The autoregressive loop, one click per token, with a running cost meter
// showing why long chains of thought are expensive — and what the KV
// cache saves. Each position offers 3 candidate tokens; greedy takes the
// top one, sampling draws from the (renormalized) trio.
const PROMPT_LEN = 12; // pretend the prompt tokenized to 12 tokens
const POSITIONS = [
  [["To", 0.5], ["Let's", 0.3], ["First", 0.2]],
  [["solve", 0.6], ["answer", 0.25], ["do", 0.15]],
  [["this", 0.8], ["it", 0.15], ["that", 0.05]],
  [[",", 0.5], ["problem", 0.35], ["step", 0.15]],
  [["I", 0.7], ["we", 0.2], ["one", 0.1]],
  [["will", 0.6], ["can", 0.3], ["must", 0.1]],
  [["add", 0.55], ["split", 0.25], ["compute", 0.2]],
  [["the", 0.75], ["both", 0.15], ["all", 0.1]],
  [["tens", 0.6], ["numbers", 0.3], ["digits", 0.1]],
  [["first", 0.65], ["together", 0.25], [".", 0.1]],
];

const GenerationLoopDemo = () => {
  const [chosen, setChosen] = useState([]);
  const [greedy, setGreedy] = useState(true);

  const step = chosen.length;
  const done = step >= POSITIONS.length;
  const cands = done ? [] : POSITIONS[step];

  const pick = () => {
    if (done) return;
    let tok;
    if (greedy) tok = cands[0][0];
    else {
      const r = Math.random();
      let acc = 0;
      tok = cands[cands.length - 1][0];
      for (const [t, p] of cands) {
        acc += p;
        if (r <= acc) { tok = t; break; }
      }
    }
    setChosen([...chosen, tok]);
  };

  // cost accounting: at step i the context holds PROMPT_LEN + i tokens.
  let pairsNoCache = 0, pairsCache = 0;
  for (let i = 0; i < step; i++) {
    const n = PROMPT_LEN + i + 1;
    pairsNoCache += (n * (n + 1)) / 2; // re-attend over everything
    pairsCache += n; // new token attends to all, rest reused
  }

  return (
    <DemoCard
      title="The generation loop, with the meter running"
      caption="Every token is one full forward pass, and its attention must touch every token before it. Without a KV cache that work is redone from scratch each step (quadratic blow-up); with the cache, past keys/values are stored and only the new token pays. Either way: thinking long = paying long."
    >
      <div className="text-sm font-mono p-3 rounded-lg bg-base-200 mb-3 leading-relaxed">
        <span className="opacity-50">[prompt: "Q: 23 + 48 = ? Think first." · {PROMPT_LEN} tokens]</span>{" "}
        {chosen.map((t, i) => (
          <span key={i} className="px-1 py-0.5 mx-0.5 rounded bg-primary/15 text-primary font-bold">
            {t}
          </span>
        ))}
        {!done && <span className="animate-pulse">▌</span>}
      </div>

      {!done ? (
        <div className="mb-3">
          <div className="text-xs font-semibold text-base-content/60 mb-1.5">
            Model's top candidates for token #{step + 1}:
          </div>
          <div className="flex gap-2 flex-wrap">
            {cands.map(([t, p]) => (
              <div key={t} className="px-2 py-1 rounded border border-base-300 text-xs font-mono">
                "{t}" <span className="text-base-content/50">{(p * 100).toFixed(0)}%</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="mb-3 text-sm text-success font-semibold">
          Done — 10 "thinking" tokens generated, 10 forward passes paid.
        </div>
      )}

      <div className="flex items-center gap-3 mb-3 flex-wrap">
        <button onClick={pick} disabled={done} className="btn btn-xs btn-primary">
          Generate next token
        </button>
        <label className="flex items-center gap-1.5 text-xs cursor-pointer">
          <input type="checkbox" className="toggle toggle-xs toggle-primary"
            checked={!greedy} onChange={() => setGreedy(!greedy)} />
          {greedy ? "greedy (argmax)" : "sampling"}
        </label>
        <button onClick={() => setChosen([])} className="btn btn-xs btn-ghost">
          Reset
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="p-2 rounded-lg bg-base-200">
          <div className="text-lg font-bold font-mono text-primary">{step}</div>
          <div className="text-[10px] uppercase tracking-wider text-base-content/50">forward passes</div>
        </div>
        <div className="p-2 rounded-lg bg-base-200">
          <div className="text-lg font-bold font-mono text-error">{pairsNoCache.toLocaleString()}</div>
          <div className="text-[10px] uppercase tracking-wider text-base-content/50">attention pairs, no cache</div>
        </div>
        <div className="p-2 rounded-lg bg-base-200">
          <div className="text-lg font-bold font-mono text-success">{pairsCache.toLocaleString()}</div>
          <div className="text-[10px] uppercase tracking-wider text-base-content/50">with KV cache</div>
        </div>
      </div>
    </DemoCard>
  );
};

export default GenerationLoopDemo;
