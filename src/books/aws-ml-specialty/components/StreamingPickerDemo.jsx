import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Scenario quiz: pick the right member of the Kinesis family.
const SCENARIOS = [
  {
    text: "Clickstream events must land in S3 as Parquet with the least infrastructure to manage. A 1–2 minute delay is acceptable.",
    options: ["Kinesis Data Streams", "Kinesis Data Firehose", "Kinesis Data Analytics", "Kinesis Video Streams"],
    answer: 1,
    why: "‘Land in S3, least management, near-real-time is fine’ is Firehose's exact job — it even converts JSON to Parquet on the fly. Data Streams would need a consumer you build and manage.",
  },
  {
    text: "IoT sensors emit readings that three different applications must consume within one second, with the ability to replay the last 7 days.",
    options: ["Kinesis Data Streams", "Kinesis Data Firehose", "Amazon MSK", "S3 event notifications"],
    answer: 0,
    why: "Sub-second delivery, multiple consumers, and replay (retention up to 365 days) are Data Streams features. Firehose buffers ~60s, stores nothing, and delivers to fixed destinations only.",
  },
  {
    text: "Detect anomalous transactions in a live stream using SQL, without training or hosting any model.",
    options: ["SageMaker Random Cut Forest endpoint", "Kinesis Data Analytics with RANDOM_CUT_FOREST", "AWS Glue streaming job", "Amazon Athena"],
    answer: 1,
    why: "Kinesis Data Analytics has a built-in RANDOM_CUT_FOREST SQL function — streaming anomaly detection with zero model management. A SageMaker RCF endpoint works but violates ‘without hosting any model’.",
  },
  {
    text: "A team already operates Apache Kafka on-premises and wants to move the pipeline to AWS with minimal application changes.",
    options: ["Kinesis Data Streams", "Kinesis Data Firehose", "Amazon MSK", "Amazon SQS"],
    answer: 2,
    why: "Existing Kafka code + minimal changes → MSK, the managed Kafka service that speaks the Kafka protocol. Kinesis would mean rewriting producers and consumers.",
  },
  {
    text: "Producers will send 8 MB/s of events into Kinesis Data Streams. How many shards are required at minimum?",
    options: ["1", "4", "8", "16"],
    answer: 2,
    why: "Each shard ingests 1 MB/s (or 1,000 records/s). 8 MB/s ÷ 1 MB/s per shard = 8 shards. Egress is 2 MB/s per shard and isn't the constraint here.",
  },
  {
    text: "Camera feeds from delivery robots must stream to the cloud for ML-based obstacle analysis.",
    options: ["Kinesis Data Streams", "Kinesis Video Streams", "Kinesis Data Firehose", "AWS IoT Core"],
    answer: 1,
    why: "Video from devices → Kinesis Video Streams, which integrates with Rekognition Video and custom SageMaker inference. Data Streams handles records, not media.",
  },
];

const StreamingPickerDemo = () => {
  const [qi, setQi] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState({ right: 0, total: 0 });
  const q = SCENARIOS[qi];

  const choose = (i) => {
    if (picked !== null) return;
    setPicked(i);
    setScore((s) => ({ right: s.right + (i === q.answer ? 1 : 0), total: s.total + 1 }));
  };

  const next = () => {
    setQi((qi + 1) % SCENARIOS.length);
    setPicked(null);
  };

  return (
    <DemoCard
      title="Pick the streaming service"
      caption="Six scenarios in the exact style the exam uses. The tell is almost always one qualifier: real-time vs near-real-time, replay, SQL-on-stream, Kafka, or video."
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

      <button className="btn btn-primary btn-sm" onClick={next} disabled={picked === null}>
        Next scenario →
      </button>
    </DemoCard>
  );
};

export default StreamingPickerDemo;
