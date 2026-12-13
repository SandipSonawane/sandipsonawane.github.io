import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Click through the three layers of the AWS ML stack and see what lives in
// each, plus the exam keywords that point there.
const LAYERS = [
  {
    name: "AI Services",
    tagline: "Pre-trained APIs — send data, get predictions",
    color: "bg-success/15 border-success/40",
    services:
      "Rekognition · Comprehend · Transcribe · Polly · Translate · Lex · Textract · Kendra · Personalize · Forecast · Fraud Detector · A2I",
    keywords: [
      "least operational overhead",
      "no ML expertise on the team",
      "quickly add ML to an app",
    ],
    verdict:
      "Nothing to train, nothing to host. If an off-the-shelf API solves the scenario, the exam wants you to pick it — building the same thing on SageMaker is the trap option.",
  },
  {
    name: "SageMaker",
    tagline: "The managed ML platform — build, train, tune, deploy your own models",
    color: "bg-primary/15 border-primary/40",
    services:
      "Studio & Notebooks · Ground Truth · Data Wrangler · Feature Store · 17 built-in algorithms · Automatic Model Tuning · Endpoints & Batch Transform · Model Monitor · Clarify · Pipelines",
    keywords: [
      "custom model on our own data",
      "train / tune / deploy",
      "managed infrastructure",
    ],
    verdict:
      "The exam's center of gravity. Custom models with managed plumbing: you choose the algorithm and data; SageMaker provisions instances, runs training, and hosts the result.",
  },
  {
    name: "Frameworks & Infrastructure",
    tagline: "DIY — EC2 GPUs, Deep Learning AMIs, raw TensorFlow / PyTorch / MXNet",
    color: "bg-warning/15 border-warning/40",
    services:
      "EC2 P4/P3/G5 instances · Deep Learning AMIs & Containers · TensorFlow · PyTorch · MXNet · self-managed Kubernetes",
    keywords: [
      "full control over the environment",
      "existing on-prem training code",
      "exotic/custom infrastructure",
    ],
    verdict:
      "Maximum control, maximum toil. On the exam this layer is rarely the right answer — 'self-managed' usually loses to a managed option unless the question explicitly demands control.",
  },
];

const MlStackExplorerDemo = () => {
  const [idx, setIdx] = useState(1);
  const layer = LAYERS[idx];

  return (
    <DemoCard
      title="The AWS ML stack"
      caption="Most services questions are secretly asking: which layer? Match the scenario's keywords to a layer first, then pick the service inside it."
    >
      <div className="flex flex-col gap-1 mb-3">
        {LAYERS.map((l, i) => (
          <button
            key={l.name}
            onClick={() => setIdx(i)}
            className={`text-left p-2 rounded-lg border transition-all ${l.color} ${
              i === idx
                ? "ring-2 ring-primary"
                : "opacity-60 hover:opacity-100"
            }`}
          >
            <span className="font-bold text-sm">{l.name}</span>
            <span className="ml-2 text-xs text-base-content/60">
              {l.tagline}
            </span>
          </button>
        ))}
      </div>

      <div className="p-3 rounded-lg border border-base-300 bg-base-200/50">
        <div className="text-xs font-mono text-[12px] leading-relaxed mb-2">
          {layer.services}
        </div>
        <div className="flex flex-wrap gap-1 mb-2">
          {layer.keywords.map((k) => (
            <span
              key={k}
              className="text-[11px] px-2 py-0.5 rounded-full bg-base-100 border border-base-300"
            >
              “{k}”
            </span>
          ))}
        </div>
        <p className="text-xs text-base-content/70">{layer.verdict}</p>
      </div>
    </DemoCard>
  );
};

export default MlStackExplorerDemo;
