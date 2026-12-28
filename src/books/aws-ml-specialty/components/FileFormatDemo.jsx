import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Compare file formats on the axes the exam tests, and watch how many bytes
// an analytical query has to scan in row vs columnar storage.
const FORMATS = [
  {
    name: "CSV / JSON",
    layout: "row",
    compress: "none by default",
    bestFor: "Human-readable interchange; small data; quick exports",
    examLine:
      "Universally accepted, never 'optimal'. A 3-column query still scans all 50 columns — you pay Athena for every byte.",
  },
  {
    name: "Parquet / ORC",
    layout: "columnar",
    compress: "built-in, excellent",
    bestFor: "Data lakes, Athena, Redshift Spectrum, Spark — anything analytical",
    examLine:
      "The default right answer for lake analytics: queries read only the columns they touch, often cutting scanned bytes (and cost) by 10×.",
  },
  {
    name: "Avro",
    layout: "row",
    compress: "binary + schema",
    bestFor: "Record-at-a-time pipelines, Kafka payloads, schema evolution",
    examLine:
      "Row-oriented but binary and self-describing. Good on the wire; wrong answer for 'speed up analytical scans'.",
  },
  {
    name: "RecordIO-protobuf",
    layout: "row (packed)",
    compress: "binary, dense",
    bestFor: "SageMaker built-in algorithm training, especially Pipe mode",
    examLine:
      "SageMaker's optimized training format — streams straight from S3 into the algorithm without a disk copy.",
  },
];

const TOTAL_COLS = 50;
const QUERY_COLS = 3;

const FileFormatDemo = () => {
  const [idx, setIdx] = useState(1);
  const f = FORMATS[idx];
  const scanned = f.layout === "columnar" ? QUERY_COLS / TOTAL_COLS : 1;

  return (
    <DemoCard
      title="Row vs columnar, in scanned bytes"
      caption="The scenario: a 50-column clickstream table, and an Athena query that touches 3 columns. Athena bills per byte scanned — columnar formats are a cost answer, not just a speed answer."
    >
      <div className="flex flex-wrap gap-1 mb-3">
        {FORMATS.map((fmt, i) => (
          <button
            key={fmt.name}
            onClick={() => setIdx(i)}
            className={`btn btn-xs ${i === idx ? "btn-primary" : "btn-ghost border border-base-300"}`}
          >
            {fmt.name}
          </button>
        ))}
      </div>

      <div className="mb-3">
        <div className="flex justify-between text-xs font-semibold mb-0.5">
          <span>Bytes scanned by the 3-column query</span>
          <span className="font-mono text-base-content/60">
            {Math.round(scanned * 100)}% of table
          </span>
        </div>
        <div className="h-3 rounded-full bg-base-200 overflow-hidden">
          <div
            className={`h-full rounded-full ${scanned < 0.5 ? "bg-success" : "bg-warning"}`}
            style={{ width: `${scanned * 100}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs mb-3">
        <div className="p-2 rounded bg-base-200/60">
          <span className="text-base-content/50">Layout:</span>{" "}
          <span className="font-mono">{f.layout}</span>
        </div>
        <div className="p-2 rounded bg-base-200/60">
          <span className="text-base-content/50">Compression:</span>{" "}
          <span className="font-mono">{f.compress}</span>
        </div>
      </div>

      <div className="p-3 rounded-lg border border-base-300 bg-base-200/50 text-sm">
        <div className="text-xs text-base-content/50 mb-1">Best for: {f.bestFor}</div>
        <p className="text-xs text-base-content/80">{f.examLine}</p>
      </div>
    </DemoCard>
  );
};

export default FileFormatDemo;
