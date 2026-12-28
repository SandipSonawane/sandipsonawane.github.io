import React, { useState } from "react";
import DemoCard from "./DemoCard";

// REINFORCE on a 4-armed "answer the question" bandit. Answer C is
// correct (reward 1). Update: z_i += lr·(R−b)·(1{i=a} − p_i), the exact
// policy-gradient for a softmax policy.
const ANSWERS = ["A: 42", "B: 56", "C: 24", "D: 31"];
const CORRECT = 2;
const LR = 0.6;

const softmax = (z) => {
  const m = Math.max(...z);
  const e = z.map((v) => Math.exp(v - m));
  const s = e.reduce((a, b) => a + b, 0);
  return e.map((v) => v / s);
};

const PolicyGradientDemo = () => {
  const [z, setZ] = useState([0, 0, 0, 0]);
  const [baseline, setBaseline] = useState(0);
  const [useBaseline, setUseBaseline] = useState(true);
  const [steps, setSteps] = useState(0);
  const [history, setHistory] = useState([]);

  const p = softmax(z);

  const doSteps = (n) => {
    let zz = [...z], b = baseline, st = steps;
    const hist = [...history];
    for (let t = 0; t < n; t++) {
      const probs = softmax(zz);
      let r = Math.random(), a = 3, acc = 0;
      for (let i = 0; i < 4; i++) { acc += probs[i]; if (r <= acc) { a = i; break; } }
      const R = a === CORRECT ? 1 : 0;
      const adv = R - (useBaseline ? b : 0);
      zz = zz.map((v, i) => v + LR * adv * ((i === a ? 1 : 0) - probs[i]));
      b = 0.9 * b + 0.1 * R;
      st++;
      hist.push(R);
    }
    setZ(zz); setBaseline(b); setSteps(st);
    setHistory(hist.slice(-40));
  };

  const reset = () => { setZ([0, 0, 0, 0]); setBaseline(0); setSteps(0); setHistory([]); };

  return (
    <DemoCard
      title="REINFORCE: learning from a 0-or-1 grade"
      caption="No one ever shows the model the right answer — it only ever hears 'that scored 1' or 'that scored 0' about its own samples. With the baseline ON, wrong answers get actively pushed DOWN (negative advantage); turn it off and zero-reward samples teach nothing, so learning crawls. That asymmetry is why every practical policy-gradient method subtracts a baseline."
    >
      <div className="space-y-1.5 mb-3">
        {ANSWERS.map((a, i) => (
          <div key={a} className="flex items-center gap-2">
            <span className={`w-16 text-xs font-mono ${i === CORRECT ? "text-success font-bold" : ""}`}>
              {a} {i === CORRECT && "✓"}
            </span>
            <div className="flex-1 h-4 bg-base-200 rounded overflow-hidden">
              <div className="h-full rounded transition-all duration-200"
                style={{ width: `${p[i] * 100}%`, backgroundColor: i === CORRECT ? "#10b981" : "#9ca3af" }} />
            </div>
            <span className="w-12 font-mono text-xs text-base-content/60">{(p[i] * 100).toFixed(1)}%</span>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 mb-3 flex-wrap">
        <button onClick={() => doSteps(1)} className="btn btn-xs btn-primary">Sample & update ×1</button>
        <button onClick={() => doSteps(25)} className="btn btn-xs btn-secondary">×25</button>
        <button onClick={reset} className="btn btn-xs btn-ghost">Reset</button>
        <label className="flex items-center gap-1.5 text-xs cursor-pointer ml-auto">
          <input type="checkbox" className="toggle toggle-xs toggle-primary"
            checked={useBaseline} onChange={() => setUseBaseline(!useBaseline)} />
          baseline b = {baseline.toFixed(2)}
        </label>
      </div>

      <div className="flex items-center gap-2 text-xs font-mono">
        <span className="text-base-content/50">updates: {steps}</span>
        <span className="text-base-content/50">·</span>
        <span className="flex gap-px">
          {history.map((R, i) => (
            <span key={i} className={`inline-block w-1.5 h-3.5 rounded-sm ${R ? "bg-success" : "bg-error/40"}`} />
          ))}
        </span>
      </div>
      <p className="mt-2 text-[11px] font-mono text-base-content/60 m-0">
        z<sub>i</sub> ← z<sub>i</sub> + η·(R − b)·(𝟙[i = a] − p<sub>i</sub>)
      </p>
    </DemoCard>
  );
};

export default PolicyGradientDemo;
