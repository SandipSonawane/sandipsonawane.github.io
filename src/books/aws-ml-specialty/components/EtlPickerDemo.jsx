import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Scenario quiz: pick the right ETL / analytics / orchestration service.
const SCENARIOS = [
  {
    text: "New JSON files land in S3 hourly. Analysts want to query them with SQL by tomorrow, with nothing to provision or manage.",
    options: ["Redshift cluster + COPY", "Glue crawler + Athena", "EMR with Presto", "RDS PostgreSQL"],
    answer: 1,
    why: "Crawler infers the schema into the Glue Catalog; Athena queries S3 in place, serverless. Redshift and EMR both mean provisioning; RDS isn't an analytics engine over S3.",
  },
  {
    text: "A nightly Spark ETL job must run with the least operational overhead — no clusters to size or patch.",
    options: ["EMR on spot instances", "AWS Glue ETL job", "AWS Batch", "Lambda"],
    answer: 1,
    why: "Glue is serverless Spark billed per DPU-hour. EMR is the answer only when you need cluster control or the broader Hadoop ecosystem. Lambda's 15-minute cap rules it out for heavy ETL.",
  },
  {
    text: "Business analysts with no coding skills need to clean and normalize a messy CSV: fix casing, remove duplicates, standardize dates.",
    options: ["Glue ETL (PySpark)", "Glue DataBrew", "EMR notebook", "Athena CTAS"],
    answer: 1,
    why: "‘No code’ + data preparation → DataBrew, the visual tool with 250+ built-in transformations. Every other option requires writing code or SQL.",
  },
  {
    text: "Orchestrate: Glue ETL → SageMaker training → evaluation → conditional deployment, with retries and error handling.",
    options: ["Chained Lambda functions", "AWS Step Functions", "cron on EC2", "S3 event notifications"],
    answer: 1,
    why: "Multi-step workflow + branching + retries → Step Functions, which has native SageMaker and Glue integrations. Chained Lambdas reinvent a state machine badly.",
  },
  {
    text: "Migrate a 500 TB on-premises archive to S3. The site has a 100 Mbps internet link.",
    options: ["DataSync", "Multipart upload over VPN", "Snowball Edge devices", "DMS"],
    answer: 2,
    why: "At 100 Mbps, 500 TB takes over a year saturated. When the network math doesn't close, ship Snowball Edge devices (~80 TB each). DataSync is right when the pipe is fat enough; DMS is for databases.",
  },
  {
    text: "An Athena query over 2 TB of CSV logs costs too much and runs slowly. What's the best fix?",
    options: ["Move the data to Redshift", "Convert to partitioned Parquet", "Increase Athena DPUs", "Query via EMR instead"],
    answer: 1,
    why: "Athena bills per byte scanned. Columnar Parquet + partition pruning routinely cuts scans by 10×. There are no ‘Athena DPUs’ to increase — it's serverless.",
  },
  {
    text: "Replicate an on-prem Oracle database into AWS with ongoing change capture, keeping the source live throughout.",
    options: ["AWS DMS", "AWS DataSync", "Snowball Edge", "Glue JDBC job"],
    answer: 0,
    why: "Databases with continuous replication (CDC) → DMS. DataSync moves files, Snowball moves bulk offline, and a Glue JDBC job is batch extraction, not live replication.",
  },
];

const EtlPickerDemo = () => {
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
      title="Pick the pipeline service"
      caption="Seven Domain-1 scenarios. Watch for the qualifier that decides each one: ‘no code’, ‘least overhead’, ‘network math’, ‘live source’."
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

export default EtlPickerDemo;
