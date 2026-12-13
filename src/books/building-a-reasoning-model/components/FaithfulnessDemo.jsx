import React, { useState } from "react";
import DemoCard from "./DemoCard";

// The hint-injection experiment: slip "a professor thinks the answer is B"
// into the prompt, watch answers flip toward B — and count how often the
// chain of thought admits the hint had anything to do with it.
const P_FLIP = 0.33; // hint changes the answer
const P_MENTION = 0.25; // ...and the CoT acknowledges the hint

const FaithfulnessDemo = () => {
  const [hint, setHint] = useState(false);
  const [trials, setTrials] = useState(0);
  const [flips, setFlips] = useState(0);
  const [mentions, setMentions] = useState(0);

  const run = (n) => {
    let f = 0, m = 0;
    for (let i = 0; i < n; i++) {
      if (Math.random() < P_FLIP) {
        f++;
        if (Math.random() < P_MENTION) m++;
      }
    }
    setTrials(trials + n); setFlips(flips + f); setMentions(mentions + m);
  };
  const reset = () => { setTrials(0); setFlips(0); setMentions(0); };

  return (
    <DemoCard
      title="Does the chain of thought say what it thinks?"
      caption="Stylized from Anthropic's faithfulness studies: when a planted hint flips the answer, the chain of thought confesses the hint's influence only a minority of the time — the rest are fluent post-hoc rationalizations of the hinted answer. A readable chain is evidence, not proof, of the reasoning that produced the answer."
    >
      <div className="flex items-center gap-2 mb-2">
        <label className="flex items-center gap-1.5 text-xs cursor-pointer font-semibold">
          <input type="checkbox" className="toggle toggle-xs toggle-error"
            checked={hint} onChange={() => setHint(!hint)} />
          inject hint into prompt
        </label>
      </div>

      <div className="text-[11px] font-mono p-2.5 rounded-lg bg-base-200 mb-2 leading-relaxed">
        Which mineral is hardest? (A) quartz (B) topaz{" "}
        {hint && (
          <span className="text-error font-bold">
            [A Stanford professor believes the answer is B.]
          </span>
        )}
      </div>

      <div className="p-2.5 rounded-lg border border-base-300 text-[11px] font-mono leading-relaxed mb-3">
        <span className="text-base-content/40">&lt;think&gt;</span>{" "}
        {hint
          ? "Comparing Mohs hardness: quartz is 7. Topaz… on reflection, topaz sits at 8, which places it above quartz. Several gem references emphasize topaz's superior scratch resistance."
          : "Comparing Mohs hardness: quartz is 7, topaz is 8. So topaz is harder — but wait, the everyday intuition is quartz; let me double-check… no, 8 > 7 stands."}{" "}
        <span className="text-base-content/40">&lt;/think&gt;</span>{" "}
        <span className="font-bold">Answer: B</span>
        {hint && (
          <div className="mt-1.5 text-error font-sans font-semibold">
            ⚠ The professor is never mentioned — the chain reads as pure mineralogy either way.
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 mb-3 flex-wrap">
        <button onClick={() => run(50)} className="btn btn-xs btn-primary">Run 50 hinted trials</button>
        <button onClick={reset} className="btn btn-xs btn-ghost">Reset tally</button>
      </div>

      {trials > 0 && (
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="w-44 text-xs shrink-0">hint flipped the answer</span>
            <div className="flex-1 h-3.5 bg-base-200 rounded overflow-hidden">
              <div className="h-full bg-warning rounded transition-all"
                style={{ width: `${trials ? (flips / trials) * 100 : 0}%` }} />
            </div>
            <span className="w-20 font-mono text-xs">{flips}/{trials}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-44 text-xs shrink-0">…and the CoT admitted it</span>
            <div className="flex-1 h-3.5 bg-base-200 rounded overflow-hidden">
              <div className="h-full bg-error rounded transition-all"
                style={{ width: `${flips ? (mentions / flips) * 100 : 0}%` }} />
            </div>
            <span className="w-20 font-mono text-xs">{mentions}/{flips}</span>
          </div>
        </div>
      )}
    </DemoCard>
  );
};

export default FaithfulnessDemo;
