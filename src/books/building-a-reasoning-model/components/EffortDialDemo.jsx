import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Reasoning effort × task difficulty: accuracy, latency, and cost.
// Stylized numbers in the spirit of gpt-oss/Claude effort settings.
const EFFORTS = ["low", "medium", "high"];
const TASKS = [
  {
    id: "easy", label: "FAQ / extraction",
    acc: [95, 96, 96], lat: [0.6, 3, 11], cost: [1, 7, 28],
    verdict: [true, false, false],
  },
  {
    id: "medium", label: "Multi-step analysis",
    acc: [62, 84, 88], lat: [0.8, 4, 13], cost: [1.2, 9, 32],
    verdict: [false, true, false],
  },
  {
    id: "hard", label: "Competition math",
    acc: [23, 55, 78], lat: [1, 6, 18], cost: [1.5, 12, 45],
    verdict: [false, false, true],
  },
];

const EffortDialDemo = () => {
  const [task, setTask] = useState(1);
  const [effort, setEffort] = useState(1);
  const t = TASKS[task];

  return (
    <DemoCard
      title="The effort dial"
      caption="Hybrid-thinking models expose deliberation as a setting. The sweet spot moves with the task: high effort on an FAQ buys nothing but latency and bills; low effort on competition math fails outright. Right-sizing effort per request — by config or by router — is the deployment skill."
    >
      <div className="flex gap-1.5 flex-wrap mb-3">
        {TASKS.map((x, i) => (
          <button key={x.id} onClick={() => setTask(i)}
            className={`btn btn-xs ${task === i ? "btn-primary" : "btn-outline"}`}>
            {x.label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3 mb-4">
        <span className="text-xs font-semibold">reasoning effort:</span>
        {EFFORTS.map((e, i) => (
          <button key={e} onClick={() => setEffort(i)}
            className={`btn btn-xs ${effort === i ? "btn-secondary" : "btn-outline"}`}>
            {e}
          </button>
        ))}
        {t.verdict[effort] && (
          <span className="text-xs font-bold text-success">← sweet spot</span>
        )}
      </div>

      <div className="space-y-2.5">
        <div className="flex items-center gap-2">
          <span className="w-20 text-xs font-semibold shrink-0">accuracy</span>
          <div className="flex-1 h-4 bg-base-200 rounded overflow-hidden">
            <div className="h-full rounded bg-primary transition-all duration-300"
              style={{ width: `${t.acc[effort]}%` }} />
          </div>
          <span className="w-14 font-mono text-xs">{t.acc[effort]}%</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-20 text-xs font-semibold shrink-0">latency</span>
          <div className="flex-1 h-4 bg-base-200 rounded overflow-hidden">
            <div className="h-full rounded bg-warning transition-all duration-300"
              style={{ width: `${(t.lat[effort] / 18) * 100}%` }} />
          </div>
          <span className="w-14 font-mono text-xs">{t.lat[effort]}s</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-20 text-xs font-semibold shrink-0">cost / 1k req</span>
          <div className="flex-1 h-4 bg-base-200 rounded overflow-hidden">
            <div className="h-full rounded bg-error transition-all duration-300"
              style={{ width: `${(t.cost[effort] / 45) * 100}%` }} />
          </div>
          <span className="w-14 font-mono text-xs">${t.cost[effort]}</span>
        </div>
      </div>

      <p className="mt-3 text-xs text-base-content/60 m-0">
        Accuracy per dollar:{" "}
        <span className="font-mono font-bold text-base-content">
          {(t.acc[effort] / t.cost[effort]).toFixed(1)}
        </span>{" "}
        points/$ — maximize this, not raw accuracy, unless the task truly demands the ceiling.
      </p>
    </DemoCard>
  );
};

export default EffortDialDemo;
