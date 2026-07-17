import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Capstone: a 10-question mini-exam sampling every chapter.
const QUESTIONS = [
  {
    text: "Clickstream JSON must be converted to Parquet and delivered to S3 for Athena, with minimal infrastructure. Which service?",
    options: ["Kinesis Data Streams + Lambda", "Kinesis Data Firehose with format conversion", "AWS Glue streaming job", "Amazon EMR with Flink"],
    answer: 1,
    why: "Firehose delivers to S3 with built-in JSON→Parquet conversion, fully managed. (Ch. 2)",
  },
  {
    text: "A dataset's income column is missing for 8% of rows and heavily right-skewed. The simplest robust fill?",
    options: ["Mean imputation", "Median imputation", "Drop the rows", "Fill with zero"],
    answer: 1,
    why: "Skew (and outliers) drag the mean; the median resists both. Dropping 8% wastes data. (Ch. 4)",
  },
  {
    text: "One-hot encoding a 30,000-value merchant ID column would explode dimensionality. Better options include: (best single answer)",
    options: ["Label-encode it", "Hash or target-encode it", "Drop the column", "Min-max scale it"],
    answer: 1,
    why: "High-cardinality nominal features → hashing trick or (careful, fold-wise) target encoding. Label encoding invents a fake order. (Ch. 5)",
  },
  {
    text: "Training accuracy 98%, validation accuracy 71%. Which pair of fixes fits?",
    options: ["More layers + longer training", "Dropout + more training data", "Higher learning rate + bigger batches", "Remove regularization + add features"],
    answer: 1,
    why: "A large train/validation gap is overfitting — regularize (dropout) and feed more data. The other options push the dial the wrong way. (Ch. 6–7)",
  },
  {
    text: "A tumor-screening classifier must minimize missed cancers. Optimize for:",
    options: ["Precision", "Accuracy", "Recall", "Specificity"],
    answer: 2,
    why: "Expensive misses → recall (catch every true positive, tolerate false alarms). (Ch. 8)",
  },
  {
    text: "Tune 4 hyperparameters reaching a strong optimum in the fewest training jobs. Which strategy?",
    options: ["Grid search", "Random search", "Bayesian optimization", "Manual sweeps"],
    answer: 2,
    why: "Bayesian optimization models metric = f(hyperparameters) and picks each next trial intelligently — fewest jobs. (Ch. 8)",
  },
  {
    text: "Detect fraudulent account creation where users log in from IPs inconsistent with their history. Which built-in algorithm?",
    options: ["Random Cut Forest", "IP Insights", "Factorization Machines", "K-Means"],
    answer: 1,
    why: "Entity–IP-address usage patterns → IP Insights, purpose-built. (Ch. 9)",
  },
  {
    text: "A company with no ML team needs sentiment on support emails by next week. Which option?",
    options: ["Fine-tune BlazingText", "Amazon Comprehend", "SageMaker Autopilot", "Amazon Kendra"],
    answer: 1,
    why: "Shelf service beats building when speed and no-expertise are the qualifiers. (Ch. 10)",
  },
  {
    text: "Predictions are needed on 200 MB genomics files; each takes ~10 minutes of processing. Which deployment?",
    options: ["Real-time endpoint", "Serverless inference", "Asynchronous inference", "Multi-model endpoint"],
    answer: 2,
    why: "Large payloads + long processing → async inference: queued requests, results to S3. (Ch. 11)",
  },
  {
    text: "Compliance requires that SageMaker training traffic never traverse the public internet and artifacts use company-controlled keys. Choose the pair:",
    options: [
      "NAT gateway + SSE-S3",
      "VPC endpoints (PrivateLink) + customer-managed KMS keys",
      "Security groups + TLS",
      "CloudTrail + Macie",
    ],
    answer: 1,
    why: "‘No public internet’ → VPC/PrivateLink endpoints; ‘company-controlled keys’ → customer-managed KMS CMKs. (Ch. 12)",
  },
];

const ExamSimulatorDemo = () => {
  const [qi, setQi] = useState(0);
  const [picked, setPicked] = useState(null);
  const [right, setRight] = useState(0);
  const [done, setDone] = useState(false);
  const q = QUESTIONS[qi];

  const choose = (i) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === q.answer) setRight((r) => r + 1);
  };

  const next = () => {
    if (qi === QUESTIONS.length - 1) setDone(true);
    else {
      setQi(qi + 1);
      setPicked(null);
    }
  };

  const restart = () => {
    setQi(0);
    setPicked(null);
    setRight(0);
    setDone(false);
  };

  if (done) {
    const pct = Math.round((right / QUESTIONS.length) * 100);
    const pass = right >= 8;
    return (
      <DemoCard title="Mini-exam: results">
        <div
          className={`p-4 rounded-lg border text-center ${
            pass ? "border-success/40 bg-success/10" : "border-warning/40 bg-warning/10"
          }`}
        >
          <div className="text-3xl font-bold mb-1">
            {right}/{QUESTIONS.length} ({pct}%)
          </div>
          <p className="text-sm text-base-content/70 mb-3">
            {pass
              ? "Passing pace — the real exam's ~72% raw bar would be comfortably cleared at this rate. Book the exam."
              : "Below the ~8/10 target. Note which chapters your misses cite, reread those, and run the chapter demos again."}
          </p>
          <button className="btn btn-primary btn-sm" onClick={restart}>
            Retake
          </button>
        </div>
      </DemoCard>
    );
  }

  return (
    <DemoCard
      title="The final mini-exam"
      caption="Ten questions, one per major theme. On the real exam you'd have ~2.7 minutes each — try answering before rereading anything."
    >
      <div className="flex justify-between items-center mb-2 text-xs text-base-content/60">
        <span>
          Question {qi + 1} of {QUESTIONS.length}
        </span>
        <span className="font-mono">{right} correct so far</span>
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
              className={`btn btn-sm justify-start normal-case font-normal h-auto py-2 ${cls}`}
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

      <button className="btn btn-primary btn-sm" onClick={next} disabled={picked === null}>
        {qi === QUESTIONS.length - 1 ? "Finish →" : "Next question →"}
      </button>
    </DemoCard>
  );
};

export default ExamSimulatorDemo;
