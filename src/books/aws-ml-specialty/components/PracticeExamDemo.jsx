import React, { useState } from "react";
import DemoCard from "./DemoCard";

// A 50-question practice bank tagged by exam domain, with domain filtering
// and a per-domain score breakdown — so readers see WHERE they're weak,
// not just whether they passed.
const DOMAINS = {
  1: "Data Engineering",
  2: "Exploratory Data Analysis",
  3: "Modeling",
  4: "ML Implementation & Ops",
};

const BANK = [
  // ---- Domain 1: Data Engineering (10) ----
  {
    d: 1,
    text: "By default, how long does Kinesis Data Streams retain records?",
    options: ["1 hour", "24 hours", "7 days", "365 days"],
    answer: 1,
    why: "Default retention is 24 hours, configurable up to 365 days. Firehose, by contrast, retains nothing — it delivers and forgets.",
  },
  {
    d: 1,
    text: "Records flowing through Kinesis Data Firehose must be enriched with a lookup value before landing in S3. What performs the transformation?",
    options: ["A Glue crawler", "A Lambda function attached to the delivery stream", "Kinesis Data Analytics", "An EMR step"],
    answer: 1,
    why: "Firehose supports in-flight record transformation via an attached Lambda function (and separately, built-in JSON→Parquet conversion).",
  },
  {
    d: 1,
    text: "A pipeline writes new date-partitioned files to S3 daily, but Athena queries don't see the new day's data. The most likely fix?",
    options: ["Restart Athena", "Run a scheduled Glue crawler to register new partitions", "Convert the files to CSV", "Enable S3 versioning"],
    answer: 1,
    why: "Athena reads partitions from the Glue Data Catalog; new partitions must be registered by a crawler (or MSCK REPAIR TABLE / ALTER TABLE ADD PARTITION).",
  },
  {
    d: 1,
    text: "Producers send 3,000 records per second, each 1 KB, into Kinesis Data Streams. Minimum shards required?",
    options: ["1", "2", "3", "6"],
    answer: 2,
    why: "Each shard accepts 1,000 records/s and 1 MB/s. Both constraints give 3,000 rec/s ÷ 1,000 = 3 MB/s ÷ 1 MB/s = 3 shards.",
  },
  {
    d: 1,
    text: "A 10 TB CSV data lake should be converted to Parquet with the least code and no clusters to manage. Which service?",
    options: ["EMR with Spark", "AWS Glue ETL job", "Athena SELECT *", "AWS DMS"],
    answer: 1,
    why: "Glue is serverless Spark with built-in format conversion — no cluster management. EMR works but violates 'no clusters'.",
  },
  {
    d: 1,
    text: "Redshift analysts occasionally need to join warehouse tables against raw data in S3 without loading it. Which feature?",
    options: ["Redshift COPY", "Redshift Spectrum", "DynamoDB Streams", "Athena federated query"],
    answer: 1,
    why: "Spectrum lets Redshift query S3 data in place through the Glue Catalog — no loading. COPY is the opposite: it loads.",
  },
  {
    d: 1,
    text: "Compliance archives are accessed at most once a year, and a 12-hour retrieval window is acceptable. The cheapest storage class?",
    options: ["S3 Standard-IA", "S3 Intelligent-Tiering", "S3 Glacier Flexible Retrieval", "S3 Glacier Deep Archive"],
    answer: 3,
    why: "Deep Archive is the cheapest tier, with retrieval up to 12 hours — exactly the stated tolerance.",
  },
  {
    d: 1,
    text: "An EMR cluster needs cheap burst capacity for a heavy job without risking HDFS data loss if instances disappear. Add:",
    options: ["Core nodes on spot", "Task nodes on spot", "A larger master node", "More EBS volumes"],
    answer: 1,
    why: "Task nodes run computation but hold no HDFS blocks, so spot interruptions cost only work in flight. Spot core nodes risk data.",
  },
  {
    d: 1,
    text: "Live camera feeds from retail stores must be streamed to AWS for ML-based foot-traffic analysis. The ingestion service?",
    options: ["Kinesis Data Streams", "Kinesis Data Firehose", "Kinesis Video Streams", "AWS DataSync"],
    answer: 2,
    why: "Video from devices → Kinesis Video Streams, which feeds Rekognition Video or custom models. Data Streams carries records, not media.",
  },
  {
    d: 1,
    text: "A SageMaker training job on a 5 TB dataset spends 40 minutes copying data before training starts and sometimes fills the disk. The fix?",
    options: ["A bigger EBS volume", "Pipe mode with RecordIO-protobuf", "Gzip the CSVs", "Train on the notebook instance"],
    answer: 1,
    why: "Pipe mode streams data from S3 directly into the algorithm — no upfront copy, minimal disk. Bigger disks treat the symptom.",
  },

  // ---- Domain 2: EDA (13) ----
  {
    d: 2,
    text: "An income column is right-skewed with large outliers and 5% missing values. The simplest robust fill?",
    options: ["Mean imputation", "Median imputation", "Fill with zero", "Drop the column"],
    answer: 1,
    why: "The median resists both skew and outliers; the mean is dragged upward by the tail and would overfill every hole.",
  },
  {
    d: 2,
    text: "Which imputation approach is generally the MOST accurate, using relationships between features?",
    options: ["Mode imputation", "KNN imputation", "Mean imputation", "Dropping incomplete rows"],
    answer: 1,
    why: "KNN (and MICE) predict the missing value from similar rows — more accurate than any single-column fill, at higher compute cost.",
  },
  {
    d: 2,
    text: "Best visualization for spotting which of 20 features are strongly correlated with each other?",
    options: ["A heatmap of the correlation matrix", "20 histograms", "A pie chart", "A line chart"],
    answer: 0,
    why: "A correlation-matrix heatmap shows all pairwise relationships at a glance — bright off-diagonal cells are the correlated pairs.",
  },
  {
    d: 2,
    text: "Which outlier rule is robust for skewed, non-normal data?",
    options: ["Flag beyond 3 standard deviations", "Flag beyond 1.5 × IQR from the quartiles", "Flag the top 1% by value", "Flag anything above the mean"],
    answer: 1,
    why: "The IQR rule uses quartiles, which ignore tail values; the 3σ rule assumes roughly normal data, which skew violates.",
  },
  {
    d: 2,
    text: "T-shirt sizes S / M / L / XL should be encoded for a model as:",
    options: ["One-hot columns", "Ordinal integers (1, 2, 3, 4)", "TF-IDF vectors", "Random hashes"],
    answer: 1,
    why: "Sizes are ordinal — the order carries information. One-hot would discard it; ordinal integers preserve it.",
  },
  {
    d: 2,
    text: "One-hot encoding a merchant-ID column with 40,000 unique values would primarily cause:",
    options: ["Target leakage", "A dimensionality explosion (curse of dimensionality)", "Vanishing gradients", "Data drift"],
    answer: 1,
    why: "40,000 new sparse columns invite the curse of dimensionality. Hashing or (careful, fold-wise) target encoding are the standard escapes.",
  },
  {
    d: 2,
    text: "A TF-IDF vectorizer with n-gram range (1, 2) runs over 3 documents containing 10 unique unigrams and 8 unique bigrams. Matrix dimensions?",
    options: ["(3, 10)", "(3, 8)", "(3, 18)", "(10, 8)"],
    answer: 2,
    why: "Rows = documents; columns = unique unigrams + unique bigrams = 10 + 8 = 18. So (3, 18).",
  },
  {
    d: 2,
    text: "A model with 5,000 highly correlated features trains slowly and overfits. Which preprocessing step addresses both?",
    options: ["Min-max scaling", "PCA", "One-hot encoding", "Binning"],
    answer: 1,
    why: "PCA projects correlated features onto a few uncorrelated components, cutting dimensionality (speed) and noise (overfitting).",
  },
  {
    d: 2,
    text: "The team wants a 2-D picture of how high-dimensional customer embeddings cluster, for a slide deck. The tool?",
    options: ["t-SNE", "PCA into the model pipeline", "L1 regularization", "K-fold cross-validation"],
    answer: 0,
    why: "t-SNE is built for visualizing high-dimensional structure in 2–3 dimensions. PCA is for reducing features before training.",
  },
  {
    d: 2,
    text: "SMOTE handles class imbalance by:",
    options: ["Deleting majority rows", "Duplicating minority rows exactly", "Interpolating new synthetic minority examples between neighbors", "Reweighting the loss function"],
    answer: 2,
    why: "SMOTE synthesizes new minority points along the line between a real minority point and its nearest minority neighbors — new examples, not copies.",
  },
  {
    d: 2,
    text: "Where should SMOTE be applied?",
    options: ["The full dataset before splitting", "Training set only, after the split", "Validation set only", "Training and test sets equally"],
    answer: 1,
    why: "Resampling before splitting leaks synthetic near-copies across the split; validation/test must keep the real-world class balance.",
  },
  {
    d: 2,
    text: "The number of support calls arriving per hour is best modeled by which distribution?",
    options: ["Normal", "Binomial", "Poisson", "Uniform"],
    answer: 2,
    why: "Counts of events per fixed interval → Poisson. Binomial counts successes in a fixed number of trials.",
  },
  {
    d: 2,
    text: "A team must label 500,000 images at the lowest cost. Which Ground Truth feature matters most?",
    options: ["Private workforce", "Automated data labeling (active learning)", "Built-in task UIs", "Vendor workforce"],
    answer: 1,
    why: "Automated labeling trains a model on collected labels and auto-labels confident examples, sending only ambiguous ones to humans — up to ~70% cheaper.",
  },

  // ---- Domain 3: Modeling (17) ----
  {
    d: 3,
    text: "Training accuracy 99%, validation accuracy 68%. Which pair of changes is most appropriate?",
    options: ["Add layers and train longer", "Add dropout and gather more training data", "Raise the learning rate and batch size", "Remove regularization and add features"],
    answer: 1,
    why: "A huge train/validation gap is overfitting: regularize (dropout) and add data. The other options increase capacity or speed — the wrong direction.",
  },
  {
    d: 3,
    text: "You suspect most of a model's 900 features are irrelevant and want the model itself to zero them out. Use:",
    options: ["L2 regularization", "L1 regularization", "Dropout", "Batch normalization"],
    answer: 1,
    why: "L1 penalizes absolute weights and drives some exactly to zero — built-in feature selection. L2 shrinks but keeps everything.",
  },
  {
    d: 3,
    text: "Training loss oscillates wildly and then diverges. The most likely cause?",
    options: ["Learning rate too low", "Learning rate too high", "Too much dropout", "Vanishing gradients"],
    answer: 1,
    why: "Oscillation and divergence mean each step overshoots the minimum — the classic too-high learning rate signature.",
  },
  {
    d: 3,
    text: "A plain RNN fails to learn dependencies more than ~20 tokens apart in long documents. The standard fix?",
    options: ["More epochs", "Switch to an LSTM (or GRU)", "A larger batch size", "Min-max scaling"],
    answer: 1,
    why: "Plain RNN gradients vanish over long sequences; LSTM/GRU gating preserves long-range information.",
  },
  {
    d: 3,
    text: "A network must classify each image as exactly one of 12 animal species. The output layer?",
    options: ["12 sigmoid units", "One softmax over 12 units", "One linear unit", "12 ReLU units"],
    answer: 1,
    why: "Mutually exclusive classes → softmax (probabilities summing to 1). Per-class sigmoids are for multilabel problems.",
  },
  {
    d: 3,
    text: "A movie tagger can assign several genres to one film. The output layer?",
    options: ["Softmax over genres", "One sigmoid unit per genre", "One tanh unit", "Argmax layer"],
    answer: 1,
    why: "Labels are not mutually exclusive, so each genre gets its own independent sigmoid probability.",
  },
  {
    d: 3,
    text: "With only 1,500 labeled product photos, the fastest route to a good image classifier is:",
    options: ["Train a CNN from scratch", "Fine-tune a pre-trained network on the 1,500 images", "Use K-Means on pixels", "Label more data first, always"],
    answer: 1,
    why: "Transfer learning: reuse ImageNet-learned features, replace the head, fine-tune. Training from scratch needs orders of magnitude more data.",
  },
  {
    d: 3,
    text: "Which XGBoost hyperparameter directly counteracts class imbalance?",
    options: ["max_depth", "eta", "scale_pos_weight", "num_round"],
    answer: 2,
    why: "scale_pos_weight upweights the positive class in the loss. eta is the learning rate; max_depth controls overfitting.",
  },
  {
    d: 3,
    text: "For a spam filter, losing a legitimate email is far worse than letting spam through. Optimize:",
    options: ["Recall", "Precision", "Accuracy", "Specificity"],
    answer: 1,
    why: "False positives (real mail flagged as spam) are the expensive error — that's precision's territory.",
  },
  {
    d: 3,
    text: "A model has precision 0.8 and recall 0.4. Its F1 score is approximately:",
    options: ["0.60", "0.53", "0.48", "0.32"],
    answer: 1,
    why: "F1 = 2·(0.8·0.4)/(0.8+0.4) = 0.64/1.2 ≈ 0.53 — the harmonic mean sits closer to the worse number.",
  },
  {
    d: 3,
    text: "For a fraud dataset with 0.5% positives, the most informative evaluation curve is:",
    options: ["ROC curve", "Precision-recall curve", "Learning curve", "Residual plot"],
    answer: 1,
    why: "With overwhelming negatives, ROC flatters (false-positive *rate* stays tiny); the PR curve exposes poor precision directly.",
  },
  {
    d: 3,
    text: "A regression target contains a few extreme outliers you don't want dominating the evaluation. Prefer:",
    options: ["RMSE", "MAE", "R²", "Log loss"],
    answer: 1,
    why: "MAE treats errors linearly; RMSE squares them, letting a few outliers dominate the score.",
  },
  {
    d: 3,
    text: "Which SageMaker tuning strategy reaches a strong optimum in the fewest training jobs?",
    options: ["Grid search", "Random search", "Bayesian optimization", "Exhaustive search"],
    answer: 2,
    why: "Bayesian optimization models the metric as a function of hyperparameters and picks each next trial intelligently.",
  },
  {
    d: 3,
    text: "A new tuning job should exploit what last month's tuning job already learned. Use:",
    options: ["Warm start", "Hyperband", "Early stopping", "Checkpointing"],
    answer: 0,
    why: "Warm start seeds a tuning job with parent jobs' trial results instead of starting the search cold.",
  },
  {
    d: 3,
    text: "TP = 40, FP = 10, FN = 20. Precision and recall are:",
    options: ["0.80 and 0.67", "0.67 and 0.80", "0.80 and 0.80", "0.57 and 0.67"],
    answer: 0,
    why: "Precision = 40/(40+10) = 0.80; recall = 40/(40+20) ≈ 0.67.",
  },
  {
    d: 3,
    text: "Mid-training, validation loss starts rising while training loss keeps falling. The direct remedy?",
    options: ["Raise the learning rate", "Early stopping at the inflection", "Remove dropout", "Add more layers"],
    answer: 1,
    why: "That inflection is where overfitting begins; early stopping keeps the checkpoint from just before it.",
  },
  {
    d: 3,
    text: "How should a demand-forecasting dataset be split for validation?",
    options: ["Random 80/20 shuffle", "Train on the past, validate on the most recent period", "Stratified by product", "Leave-one-out"],
    answer: 1,
    why: "Time series must respect chronology — a random shuffle lets the model peek at the future, inflating validation scores.",
  },

  // ---- Domain 4: ML Implementation & Ops (10) ----
  {
    d: 4,
    text: "Propensity scores for 20 million customers are needed once a month; no application waits on the results. Cheapest option?",
    options: ["Real-time endpoint with autoscaling", "Serverless inference", "Batch transform", "Multi-model endpoint"],
    answer: 2,
    why: "Periodic offline bulk scoring → batch transform: instances exist only while the job runs, and results land in S3.",
  },
  {
    d: 4,
    text: "An internal API gets bursts of predictions a few times a day and nothing in between; slight cold-start latency is fine. Choose:",
    options: ["Real-time endpoint", "Serverless inference", "Batch transform", "EMR"],
    answer: 1,
    why: "Serverless inference scales to zero between bursts and bills per request — built for intermittent traffic.",
  },
  {
    d: 4,
    text: "Route 10% of live traffic to a new model version, compare metrics, and roll back instantly if needed. Use:",
    options: ["Two endpoints and DNS weighting", "Production variants with traffic weights on one endpoint", "Batch transform on both models", "SageMaker Neo"],
    answer: 1,
    why: "Production variants split one endpoint's traffic by weight, expose per-variant CloudWatch metrics, and re-weight without downtime.",
  },
  {
    d: 4,
    text: "A managed spot training job was interrupted and lost all progress. What was missing?",
    options: ["A bigger instance", "Checkpointing to S3", "Pipe mode", "Network isolation"],
    answer: 1,
    why: "Spot capacity can vanish at any time; checkpointing saves state to S3 so the job resumes instead of restarting.",
  },
  {
    d: 4,
    text: "A vision model must run on factory-floor devices that are often offline. The deployment path?",
    options: ["Real-time endpoint over VPN", "Compile with SageMaker Neo, deploy via IoT Greengrass", "Asynchronous inference", "Batch transform on a schedule"],
    answer: 1,
    why: "Edge + offline → Neo compiles the model for the device hardware; Greengrass manages fleet deployment. Endpoints need connectivity.",
  },
  {
    d: 4,
    text: "Six months after deployment, input feature distributions have shifted from the training baseline. Which service detects this automatically?",
    options: ["SageMaker Debugger", "SageMaker Model Monitor", "CloudTrail", "AWS Config"],
    answer: 1,
    why: "Model Monitor baselines training data and alerts on data-quality drift in captured endpoint traffic. Debugger watches *training*, not production.",
  },
  {
    d: 4,
    text: "A regulator asks which features drove an individual loan denial. The AWS tool?",
    options: ["SageMaker Clarify (SHAP)", "SageMaker Autopilot", "CloudWatch Logs", "Amazon Macie"],
    answer: 0,
    why: "Clarify produces SHAP attributions for individual predictions (and bias metrics). That's the explainability answer.",
  },
  {
    d: 4,
    text: "Security requires that SageMaker training instances have no route to the public internet while still reading S3. Configure:",
    options: ["A NAT gateway", "Training in a VPC with an S3 gateway endpoint and network isolation", "An internet gateway with strict security groups", "S3 Transfer Acceleration"],
    answer: 1,
    why: "VPC-attached training + VPC endpoints keeps all traffic on the AWS network; network isolation blocks other outbound calls. NAT/internet gateways are routes to the internet.",
  },
  {
    d: 4,
    text: "Model artifacts in S3 must be encrypted with keys the company controls and can audit. Use:",
    options: ["SSE-S3", "A customer-managed KMS key (CMK)", "Client-side base64", "S3 bucket versioning"],
    answer: 1,
    why: "'Company-controlled and auditable' → customer-managed KMS keys, passed to the training job and S3. SSE-S3 keys are AWS-managed.",
  },
  {
    d: 4,
    text: "A SageMaker training job fails with AccessDenied reading its S3 input channel. What needs fixing?",
    options: ["The data scientist's IAM user", "The SageMaker execution role's S3 permissions", "The S3 storage class", "The VPC route table"],
    answer: 1,
    why: "Jobs access S3 through the execution role they assume — not the user who launched them. Scope that role to the bucket.",
  },
];

const PracticeExamDemo = () => {
  const [filter, setFilter] = useState(0); // 0 = all
  const [qi, setQi] = useState(0);
  const [picked, setPicked] = useState(null);
  const [results, setResults] = useState([]); // {d, right}
  const [done, setDone] = useState(false);

  const questions = filter === 0 ? BANK : BANK.filter((q) => q.d === filter);
  const q = questions[qi];

  const reset = (f) => {
    setFilter(f);
    setQi(0);
    setPicked(null);
    setResults([]);
    setDone(false);
  };

  const choose = (i) => {
    if (picked !== null) return;
    setPicked(i);
    setResults((r) => [...r, { d: q.d, right: i === q.answer }]);
  };

  const next = () => {
    if (qi === questions.length - 1) setDone(true);
    else {
      setQi(qi + 1);
      setPicked(null);
    }
  };

  const right = results.filter((r) => r.right).length;

  const filterChips = (
    <div className="flex flex-wrap gap-1 mb-3">
      {[0, 1, 2, 3, 4].map((f) => (
        <button
          key={f}
          onClick={() => reset(f)}
          className={`btn btn-xs ${filter === f ? "btn-primary" : "btn-ghost border border-base-300"}`}
        >
          {f === 0 ? `All (${BANK.length})` : `D${f}: ${DOMAINS[f]} (${BANK.filter((x) => x.d === f).length})`}
        </button>
      ))}
    </div>
  );

  if (done) {
    const pct = results.length ? right / results.length : 0;
    const pass = pct >= 0.72;
    const byDomain = [1, 2, 3, 4]
      .map((d) => {
        const rs = results.filter((r) => r.d === d);
        return { d, total: rs.length, right: rs.filter((r) => r.right).length };
      })
      .filter((x) => x.total > 0);

    return (
      <DemoCard title="Question bank: results">
        {filterChips}
        <div
          className={`p-4 rounded-lg border text-center mb-3 ${
            pass ? "border-success/40 bg-success/10" : "border-warning/40 bg-warning/10"
          }`}
        >
          <div className="text-3xl font-bold mb-1">
            {right}/{results.length} ({Math.round(pct * 100)}%)
          </div>
          <p className="text-sm text-base-content/70">
            {pass
              ? "At or above the ~72% raw-score passing proxy. Solid."
              : "Below the ~72% passing proxy — check the domain bars below for where to reread."}
          </p>
        </div>

        {byDomain.map(({ d, total, right: dr }) => (
          <div key={d} className="mb-2">
            <div className="flex justify-between text-xs font-semibold mb-0.5">
              <span>
                D{d}: {DOMAINS[d]}
              </span>
              <span className="font-mono text-base-content/60">
                {dr}/{total}
              </span>
            </div>
            <div className="h-2 rounded-full bg-base-200 overflow-hidden">
              <div
                className={`h-full rounded-full ${dr / total >= 0.72 ? "bg-success" : "bg-warning"}`}
                style={{ width: `${(dr / total) * 100}%` }}
              />
            </div>
          </div>
        ))}

        <button className="btn btn-primary btn-sm mt-2" onClick={() => reset(filter)}>
          Retake this set
        </button>
      </DemoCard>
    );
  }

  return (
    <DemoCard
      title="The 50-question bank"
      caption="Filter by exam domain to drill a weak spot, or run all 50 straight through for a readiness check. The results screen breaks your score down by domain."
    >
      {filterChips}

      <div className="flex justify-between items-center mb-2 text-xs text-base-content/60">
        <span>
          Question {qi + 1} of {questions.length}
          <span className="ml-2 px-1.5 py-0.5 rounded bg-base-200 font-mono">D{q.d}</span>
        </span>
        <span className="font-mono">
          {right}/{results.length} correct
        </span>
      </div>

      <p className="text-sm mb-3 p-3 rounded-lg bg-base-200/60 border border-base-300">{q.text}</p>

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
              className={`btn btn-sm justify-start normal-case font-normal h-auto py-2 text-left ${cls}`}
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
        {qi === questions.length - 1 ? "Finish →" : "Next question →"}
      </button>
    </DemoCard>
  );
};

export default PracticeExamDemo;
