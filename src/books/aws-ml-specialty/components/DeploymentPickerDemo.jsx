import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Scenario quiz over SageMaker's deployment options and endpoint features.
const SCENARIOS = [
  {
    text: "A mobile app needs fraud scores on every purchase, 24/7, in under 100 ms.",
    options: ["Batch transform", "Real-time endpoint", "Asynchronous inference", "Serverless inference"],
    answer: 1,
    why: "Steady traffic + strict latency → an always-on real-time endpoint (with autoscaling). Serverless cold starts would blow the 100 ms budget.",
  },
  {
    text: "Score the entire 50M-row customer table for churn every Sunday night. Nobody waits for results interactively.",
    options: ["Real-time endpoint", "Serverless inference", "Batch transform", "Multi-model endpoint"],
    answer: 2,
    why: "Periodic bulk scoring with no online consumer → batch transform: instances spin up, score S3 data, write to S3, and disappear. An always-on endpoint would idle six days a week.",
  },
  {
    text: "An internal tool gets a few hundred prediction requests a day at unpredictable times; the team wants to stop paying for idle instances.",
    options: ["Serverless inference", "Real-time endpoint on spot", "Batch transform", "Elastic Inference"],
    answer: 0,
    why: "Intermittent, spiky, latency-tolerant traffic → serverless inference: scales to zero, pay per request. (Endpoints can't run on spot — spot is for training.)",
  },
  {
    text: "Requests carry 500 MB medical images and inference takes 4 minutes — synchronous calls keep timing out.",
    options: ["Real-time endpoint, bigger instance", "Asynchronous inference", "Batch transform", "SageMaker Neo"],
    answer: 1,
    why: "Large payloads + long processing per individual request → async inference: requests queue, results land in S3, callers get notified. Bigger instances don't fix a timeout model.",
  },
  {
    text: "A SaaS company has one model per customer — 3,000 models, each invoked a few times an hour, all XGBoost.",
    options: ["3,000 real-time endpoints", "One multi-model endpoint", "Batch transform per customer", "3,000 serverless endpoints"],
    answer: 1,
    why: "Many same-framework, individually cold models → a multi-model endpoint that lazy-loads each model from S3. Thousands of dedicated endpoints is the cartoonishly expensive distractor.",
  },
  {
    text: "Roll out model v2 to production with the ability to compare it against v1 on live traffic and roll back instantly.",
    options: ["Replace the endpoint over the weekend", "Two production variants with weighted traffic", "A second endpoint + client-side switch", "Batch transform both models"],
    answer: 1,
    why: "Production variants on one endpoint split traffic by weight (e.g., 90/10), expose per-variant CloudWatch metrics, and shift or roll back without downtime.",
  },
  {
    text: "Run a trained model on battery-powered cameras in the field with no reliable connectivity.",
    options: ["Real-time endpoint over 4G", "SageMaker Neo + IoT Greengrass", "Asynchronous inference", "AWS Batch"],
    answer: 1,
    why: "Edge + offline → compile with Neo for the device's hardware and deploy the fleet via Greengrass. Any endpoint answer fails the ‘no connectivity’ clause.",
  },
  {
    text: "Cut the cost of a 20-hour, non-urgent nightly training job as much as possible.",
    options: ["Managed spot training + checkpointing", "Smaller instance type", "Pipe mode", "Serverless inference"],
    answer: 0,
    why: "Spot capacity is up to ~90% cheaper; checkpointing to S3 makes interruptions survivable. The exam pairing is rigid: spot → checkpoints.",
  },
];

const DeploymentPickerDemo = () => {
  const [qi, setQi] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState({ right: 0, total: 0 });
  const q = SCENARIOS[qi];

  const choose = (i) => {
    if (picked !== null) return;
    setPicked(i);
    setScore((s) => ({ right: s.right + (i === q.answer ? 1 : 0), total: s.total + 1 }));
  };

  return (
    <DemoCard
      title="Pick the deployment"
      caption="Eight Domain-4 scenarios. Anchor on four axes: latency, traffic shape, payload size, and who's waiting."
    >
      <div className="flex justify-between items-center mb-2 text-xs text-base-content/60">
        <span>
          Scenario {qi + 1} of {SCENARIOS.length}
        </span>
        <span className="font-mono">
          {score.right}/{score.total} correct
        </span>
      </div>

      <p className="text-sm mb-3 p-3 rounded-lg bg-base-200/60 border border-base-300">
        {q.text}
      </p>

      <div className="grid gap-1.5 mb-3">
        {q.options.map((opt, i) => {
          let cls = "btn-ghost border border-base-300";
          if (picked !== null) {
            if (i === q.answer) cls = "btn-success";
            else if (i === picked) cls = "btn-error";
            else cls = "btn-ghost border border-base-300 opacity-50";
          }
          return (
            <button
              key={opt}
              onClick={() => choose(i)}
              className={`btn btn-sm justify-start normal-case font-normal ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="p-3 rounded-lg border border-base-300 bg-base-200/50 text-xs text-base-content/80 mb-2">
          {q.why}
        </div>
      )}

      <button
        className="btn btn-primary btn-sm"
        onClick={() => {
          setQi((qi + 1) % SCENARIOS.length);
          setPicked(null);
        }}
        disabled={picked === null}
      >
        Next scenario →
      </button>
    </DemoCard>
  );
};

export default DeploymentPickerDemo;
