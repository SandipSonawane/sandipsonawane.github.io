import React, { useState } from "react";
import DemoCard from "./DemoCard";

// The STaR / rejection-sampling flywheel: sample K attempts per problem,
// keep verifier-approved chains, fine-tune on them, repeat. With
// "rationalization" on, unsolved problems get hint-conditioned rationales,
// raising coverage further.
const K = 4;
const stepAcc = (a, rationalize) => {
  const coverage = 1 - Math.pow(1 - a, K);
  const target = rationalize ? Math.min(0.97, coverage + 0.12) : coverage;
  return Math.min(0.95, a + 0.55 * (target - a));
};

const StarLoopDemo = () => {
  const [rationalize, setRationalize] = useState(false);
  const [rounds, setRounds] = useState([0.3]);

  const a = rounds[rounds.length - 1];
  const coverage = 1 - Math.pow(1 - a, K);
  const examples = Math.round(coverage * 1000);

  const runRound = () =>
    rounds.length <= 6 && setRounds([...rounds, stepAcc(a, rationalize)]);
  const reset = () => setRounds([0.3]);

  return (
    <DemoCard
      title="The STaR flywheel: the model writes its own textbook"
      caption="1,000 training problems, 4 attempts each, verifier keeps only correct chains, fine-tune, repeat. The model bootstraps: each round's improved policy generates better training data for the next. Rationalization (showing the answer as a hint for unsolved problems, then keeping the backfilled chain) extends coverage to problems the model can't yet crack alone — at the risk of teaching rationalization itself."
    >
      <div className="flex items-end gap-1.5 mb-3" style={{ height: 110 }}>
        {rounds.map((r, i) => (
          <div key={i} className="flex-1 flex flex-col items-center justify-end h-full">
            <span className="text-[10px] font-mono font-bold text-primary mb-0.5">
              {(r * 100).toFixed(0)}%
            </span>
            <div className="w-full rounded-t bg-primary transition-all duration-500"
              style={{ height: `${r * 100 * 0.82}%` }} />
            <span className="text-[10px] text-base-content/50 mt-0.5">
              {i === 0 ? "start" : `R${i}`}
            </span>
          </div>
        ))}
        {Array.from({ length: 7 - rounds.length }).map((_, i) => (
          <div key={`e${i}`} className="flex-1 h-full flex flex-col justify-end">
            <div className="w-full rounded-t bg-base-200" style={{ height: "4%" }} />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2 text-center mb-3">
        <div className="p-2 rounded-lg bg-base-200">
          <div className="text-base font-bold font-mono text-primary">{(a * 100).toFixed(0)}%</div>
          <div className="text-[10px] uppercase tracking-wider text-base-content/50">pass@1 now</div>
        </div>
        <div className="p-2 rounded-lg bg-base-200">
          <div className="text-base font-bold font-mono text-secondary">{(coverage * 100).toFixed(0)}%</div>
          <div className="text-[10px] uppercase tracking-wider text-base-content/50">coverage @ {K} tries</div>
        </div>
        <div className="p-2 rounded-lg bg-base-200">
          <div className="text-base font-bold font-mono text-success">~{examples}</div>
          <div className="text-[10px] uppercase tracking-wider text-base-content/50">kept chains next round</div>
        </div>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <button onClick={runRound} disabled={rounds.length > 6} className="btn btn-xs btn-primary">
          Run round {rounds.length}: sample → filter → fine-tune
        </button>
        <button onClick={reset} className="btn btn-xs btn-ghost">Reset</button>
        <label className="flex items-center gap-1.5 text-xs cursor-pointer ml-auto">
          <input type="checkbox" className="toggle toggle-xs toggle-secondary"
            checked={rationalize} onChange={() => { setRationalize(!rationalize); }} />
          rationalization
        </label>
      </div>
    </DemoCard>
  );
};

export default StarLoopDemo;
