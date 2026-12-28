import React, { useState } from "react";
import DemoCard from "./DemoCard";

// The core exam skill for the algorithm menagerie: scenario → algorithm.
const SCENARIOS = [
  {
    text: "Predict customer churn from a 40-column table of account features. Best out-of-the-box accuracy on structured data.",
    options: ["Linear Learner", "XGBoost", "K-Means", "Factorization Machines"],
    answer: 1,
    why: "Tabular classification with accuracy as the goal → XGBoost, the exam's default for structured data. Linear Learner is the simpler baseline.",
  },
  {
    text: "Forecast daily demand for 800 retail products, including newly launched ones with little history.",
    options: ["Linear Learner", "ARIMA per product", "DeepAR", "Random Cut Forest"],
    answer: 2,
    why: "Many related time series + cold-start items → DeepAR, which trains one model across all series so new products borrow strength from the rest.",
  },
  {
    text: "Segment users into groups by browsing behavior. There are no labels.",
    options: ["KNN", "K-Means", "XGBoost", "LDA"],
    answer: 1,
    why: "No labels + ‘group similar things’ → clustering → K-Means. KNN is supervised (it needs labeled neighbors); LDA groups documents by topic, not users by behavior.",
  },
  {
    text: "Flag anomalous readings in a stream of server metrics, with no labeled examples of failures.",
    options: ["Random Cut Forest", "Logistic regression", "Seq2Seq", "IP Insights"],
    answer: 0,
    why: "Unsupervised anomaly detection → Random Cut Forest (also available as SQL in Kinesis Data Analytics). IP Insights is specifically for entity↔IP-address patterns.",
  },
  {
    text: "Detect logins where a user account connects from an IP address that doesn't fit its history.",
    options: ["Random Cut Forest", "IP Insights", "KNN", "K-Means"],
    answer: 1,
    why: "Entity–IP pairs → IP Insights, purpose-built for exactly this. RCF is the generic anomaly answer when IPs aren't the subject.",
  },
  {
    text: "Predict ad clicks from a user×item interaction matrix where 99.9% of cells are empty.",
    options: ["XGBoost", "Linear Learner", "Factorization Machines", "PCA"],
    answer: 2,
    why: "Extremely sparse interaction data → Factorization Machines (fed RecordIO-protobuf float32 — CSV can't represent sparse data efficiently).",
  },
  {
    text: "Translate support tickets from German to English with a model trained on parallel text.",
    options: ["BlazingText", "Seq2Seq", "Object2Vec", "NTM"],
    answer: 1,
    why: "Sequence in → sequence out (translation) → Seq2Seq, the encoder–decoder RNN. BlazingText classifies text or makes word embeddings; it doesn't translate.",
  },
  {
    text: "Classify millions of product reviews as positive/negative, as fast and cheaply as possible.",
    options: ["Seq2Seq", "BlazingText (supervised mode)", "LDA", "Image Classification"],
    answer: 1,
    why: "Fast supervised text classification is BlazingText's headline mode — remember its picky input: one sentence per line with a __label__ prefix.",
  },
  {
    text: "Discover the main themes across 100,000 uncategorized news articles.",
    options: ["BlazingText supervised", "KNN", "LDA (or NTM)", "Seq2Seq"],
    answer: 2,
    why: "Unsupervised topic modeling → LDA (classical, CPU) or NTM (neural). No labels means supervised text classification is out.",
  },
  {
    text: "From dashcam photos, identify every vehicle and pedestrian and where each one is in the frame.",
    options: ["Image Classification", "Object Detection", "Semantic Segmentation", "Rekognition Custom Labels"],
    answer: 1,
    why: "‘What and where’ with boxes → Object Detection. Whole-image label → Image Classification; per-pixel mask → Semantic Segmentation.",
  },
  {
    text: "Medical imaging: outline the exact pixels of a tumor region in each scan.",
    options: ["Image Classification", "Object Detection", "Semantic Segmentation", "K-Means"],
    answer: 2,
    why: "Pixel-level masks → Semantic Segmentation (GPU-only training). Bounding boxes wouldn't give the outline.",
  },
  {
    text: "Training XGBoost on 2 TB of data is slow to start and fills the instance disk. What should change?",
    options: ["Use a bigger GPU", "Switch to Pipe mode with RecordIO-protobuf", "Split into 100 CSV files", "Move data to EBS"],
    answer: 1,
    why: "Pipe mode streams training data from S3 instead of copying it to disk first — faster starts, less disk. A GPU doesn't fix an I/O bottleneck.",
  },
];

const AlgorithmMatcherDemo = () => {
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
      title="Match the algorithm"
      caption="Twelve scenarios spanning the whole menagerie. Anchor on the task each algorithm owns: tabular → XGBoost, many series → DeepAR, no labels → K-Means/RCF/LDA, pixels vs boxes vs labels for vision."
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

export default AlgorithmMatcherDemo;
