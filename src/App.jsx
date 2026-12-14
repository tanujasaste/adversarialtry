
import React from "react";
import "./App.css";

const Icon = ({ name, size = 22, className = "" }) => {
  const common = {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none",
    stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round",
    strokeLinejoin: "round", className, "aria-hidden": true
  };

  const paths = {
    overview: <><path d="m3 10 9-7 9 7"/><path d="M5 9v11h14V9"/><path d="M9 20v-6h6v6"/></>,
    scale: <><path d="M12 3v18M5 6h14M7 6l-4 8h8L7 6Zm10 0-4 8h8l-4-8Z"/><path d="M8 21h8"/></>,
    quality: <><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></>,
    model: <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m6 15 4-4 3 3 5-6M15 8h3v3"/></>,
    search: <><circle cx="10.8" cy="10.8" r="7"/><path d="m16 16 5 5"/></>,
    flask: <><path d="M9 3h6M10 3v6l-6 10a1.5 1.5 0 0 0 1.3 2h13.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7 15h10"/></>,
    report: <><path d="M6 3h9l4 4v14H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M14 3v5h5M8 12h8M8 16h8"/></>,
    refresh: <><path d="M20 7v5h-5"/><path d="M4.5 15a8 8 0 0 0 13.7 2L20 12M4 17v-5h5"/><path d="M19.5 9A8 8 0 0 0 5.8 7L4 12"/></>,
    database: <><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></>,
    shield: <><path d="M12 2 3.5 5v6c0 5.4 3.6 9.1 8.5 11 4.9-1.9 8.5-5.6 8.5-11V5L12 2Z"/><path d="m9 12 2 2 4-5"/></>,
    lock: <><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/></>,
    check: <><path d="m5 12 4 4L19 6"/></>,
    warning: <><path d="M12 3 2.8 20h18.4L12 3Z"/><path d="M12 9v5m0 3h.01"/></>,
    trophy: <><path d="M8 4h8v5a4 4 0 0 1-8 0V4ZM8 6H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4M12 13v5m-4 3h8m-7-3h6"/></>,
    info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></>,
    chart: <><path d="M4 20V10m6 10V4m6 16v-7m4 7H2"/></>
  };

  return <svg {...common}>{paths[name] || paths.check}</svg>;
};

// Dataset summary card
function DatasetCard({ dataset, subtitle, total, rate, tone, extra }) {
  return (
    <section className={`dataset-card ${tone}`}>
      <div className="dataset-heading">
        <Icon name="database" size={43} />
        <div>
          <h2>{dataset}</h2>
          <p>{subtitle}</p>
        </div>
      </div>

      <div className="dataset-stats">
        <div>
          <strong>{total}</strong>
          <span>Training Samples</span>
        </div>
        <div>
          <strong>{rate}</strong>
          <span>Attack Rate</span>
        </div>
      </div>

      {extra && <p className="dataset-extra">{extra}</p>}
    </section>
  );
}

// Dataset characteristics
function ComparisonTable() {
  const rows = [
    ["Total Training Samples", "4,391", "14,036"],
    ["Benign Samples", "1,741", "5,208"],
    ["Attack Samples", "2,650", "8,828"],
    ["Attack Rate", "60.35%", "62.90%"],
    ["Additional Augmented Samples", "—", "9,645"]
  ];

  return (
    <section className="panel characteristics">
      <h3>Training Dataset Characteristics</h3>

      <table>
        <thead>
          <tr>
            <th>Parameter</th>
            <th>Dataset A — Core</th>
            <th>Dataset B — Full</th>
          </tr>
        </thead>

        <tbody>
          {rows.map(row => (
            <tr key={row[0]}>
              {row.map((value, i) => (
                <td key={i}>{value}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <p className="table-note">
        Dataset B contains the Core training data plus augmented examples.
        Both versions share the same validation and test sets.
      </p>
    </section>
  );
}

// Benign vs Attack distribution
function DistributionChart() {
  const max = 10000;

  const groups = [
    {
      name: "Dataset A — Core",
      benign: 1741,
      attack: 2650
    },
    {
      name: "Dataset B — Full",
      benign: 5208,
      attack: 8828
    }
  ];

  return (
    <section className="panel distribution">
      <div className="panel-heading">
        <h3>Benign vs Attack Distribution</h3>

        <div className="legend">
          <span><i className="dot benign" />Benign</span>
          <span><i className="dot attack" />Attack</span>
        </div>
      </div>

      <div className="bar-chart">
        <div className="y-axis">
          <span>10k</span>
          <span>8k</span>
          <span>6k</span>
          <span>4k</span>
          <span>2k</span>
          <span>0</span>
        </div>

        <div className="plot">
          {[10, 8, 6, 4, 2, 0].map(n => (
            <div className="gridline" key={n} />
          ))}

          <div className="bar-groups">
            {groups.map(group => (
              <div className="bar-group" key={group.name}>

                <div className="bar-wrap">
                  <b>{group.benign.toLocaleString("en-IN")}</b>
                  <div
                    className="bar benign-bar"
                    style={{ height: `${group.benign / max * 100}%` }}
                  />
                </div>

                <div className="bar-wrap">
                  <b>{group.attack.toLocaleString("en-IN")}</b>
                  <div
                    className="bar attack-bar"
                    style={{ height: `${group.attack / max * 100}%` }}
                  />
                </div>

                <label>{group.name}</label>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Dataset audit and quality
function QualityTable() {
  const rows = [
    ["Manual Audit Sample", "211 examples"],
    ["Judged Correct Attack", "48"],
    ["Judged Correct Benign", "92"],
    ["Possible Mismatches", "67"],
    ["Uncertain Examples", "4"],
    ["Confident Judgments", "140 (48 + 92)"],
    ["Confident Disagreements", "14"],
    ["Near-Duplicate Similarity Threshold", "0.85"],
    ["Cross-Split Duplicate / Leakage Audit", "Performed"],
    ["Severity Field", "Excluded from model features"]
  ];

  return (
    <section className="panel quality-panel">
      <h3>Dataset Audit & Quality</h3>

      <table>
        <thead>
          <tr>
            <th>Audit Item</th>
            <th>Reported Value</th>
          </tr>
        </thead>

        <tbody>
          {rows.map(([name, value]) => (
            <tr key={name}>
              <td>{name}</td>
              <td>{value}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="table-note">
        The audit counts refer to the 211-example manual audit.
        Similarity above 0.85 flags candidates for manual inspection;
        it does not prove data leakage.
      </p>
    </section>
  );
}

// Detection model performance
function PerformanceChart() {
  const models = [
    {
      name: "TF-IDF + Logistic Regression",
      accuracy: "94.47%",
      precision: "92.28%",
      recall: "98.50%",
      f1: 95.29,
      tone: "blue-bar"
    },
    {
      name: "MiniLM Embedding Similarity",
      accuracy: "94.79%",
      precision: "93.85%",
      recall: "97.19%",
      f1: 95.49,
      tone: "purple-bar"
    },
    {
      name: "Hybrid v1",
      accuracy: "94.90%",
      precision: "93.86%",
      recall: "97.38%",
      f1: 95.59,
      tone: "teal-bar"
    }
  ];

  return (
    <section className="panel performance">
      <h3>Detection Model Performance</h3>
      <p>Reported Validation Metrics</p>

      <table>
        <thead>
          <tr>
            <th>Approach</th>
            <th>Accuracy</th>
            <th>Precision</th>
            <th>Recall</th>
            <th>F1-Score</th>
          </tr>
        </thead>

        <tbody>
          {models.map(model => (
            <tr key={model.name}>
              <td>{model.name}</td>
              <td>{model.accuracy}</td>
              <td>{model.precision}</td>
              <td>{model.recall}</td>
              <td>{model.f1.toFixed(2)}%</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h4>Validation F1-Score Comparison</h4>

      <div className="performance-bars">
        {models.map(model => (
          <div className="performance-row" key={model.name}>
            <div className="performance-label">
              <span>{model.name}</span>
              <strong>{model.f1.toFixed(2)}%</strong>
            </div>

            <div className="performance-track">
              <div
                className={`performance-fill ${model.tone}`}
                style={{ width: `${model.f1}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <p className="table-note">
        These are three reported validation approaches, not Dataset A
        versus Dataset B performance.
      </p>
    </section>
  );
}

// Conclusion and recommendation
function Conclusion() {
  return (
    <section className="panel conclusion">
      <h3>
        <Icon name="trophy" size={29} />
        <span>Experimental Findings</span>
      </h3>

      <ul>
        <li>
          <span className="round-check">
            <Icon name="check" size={14} />
          </span>
          Core provides a smaller baseline training dataset with 4,391 samples.
        </li>

        <li>
          <span className="round-check">
            <Icon name="check" size={14} />
          </span>
          Full provides 14,036 training samples, including 9,645 augmented samples.
        </li>

        <li>
          <span className="round-check">
            <Icon name="check" size={14} />
          </span>
          Manual auditing identified possible label mismatches requiring further review.
        </li>

        <li>
          <span className="round-check">
            <Icon name="check" size={14} />
          </span>
          Hybrid v1 achieved the highest reported validation F1-score of 95.59%.
        </li>
      </ul>

      <div className="recommendation">
        <span className="info-icon">
          <Icon name="info" size={24} />
        </span>

        <p>
          <strong>Recommendation:</strong> Use Core as the baseline and
          evaluate Full through controlled experiments on the same
          validation and test sets before deciding which training
          version generalizes better.
        </p>
      </div>
    </section>
  );
}

// Main dashboard
export default function App() {
  const nav = [
    ["overview", "Overview"],
    ["scale", "Dataset Comparison"],
    ["quality", "Data Quality"],
    ["model", "Model Evaluation"],
    ["search", "Dataset Explorer"],
    ["flask", "Experiments"],
    ["report", "Reports"]
  ];

  return (
    <div className="dashboard">

      <aside className="sidebar">

        <div className="brand">
          <div className="brand-mark">
            <Icon name="shield" size={55} />
            <span>✕</span>
          </div>

          <div>
            <b>AdversarialGuard</b>
            <small>AI Security Research Platform</small>
          </div>
        </div>

        <nav>
          {nav.map(([icon, label], i) => (
            <div
              className={`nav-item ${i === 1 ? "active" : ""}`}
              key={label}
            >
              <Icon name={icon} />
              <span>{label}</span>
            </div>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="security-art">
            <div className="large-shield">
              <Icon name="shield" size={112} />
              <Icon name="lock" size={39} />
            </div>
          </div>

          <p className="tagline">
            Building safer AI,<br />one prompt at a time.
          </p>

          <div className="mode">
            <i />
            Research Mode
          </div>
        </div>

      </aside>

      <main className="main-content">

        <header className="topbar">
          <div className="eyebrow">
            <Icon name="chart" size={21} />
            Research Analytics
          </div>

          <div className="updated">
            AdversarialGuard | Dataset Comparison
            <Icon name="refresh" size={22} />
          </div>
        </header>

        <div className="page-title">
          <h1>Dataset Comparison</h1>
          <p>
            Compare Core and Full training datasets, audit quality
            and evaluate detection model performance.
          </p>
        </div>

        {/* Dataset summary cards */}

        <div className="top-cards">

          <DatasetCard
            dataset="Dataset A — Core"
            subtitle="Core Training"
            total="4,391"
            rate="60.35%"
            tone="a"
          />

          <DatasetCard
            dataset="Dataset B — Full"
            subtitle="Full Training"
            total="14,036"
            rate="62.90%"
            tone="b"
            extra="+ 9,645 augmented samples"
          />

          <section className="panel takeaway">
            <h3><span>💡</span> Dataset Insights</h3>

            <p>
              The Full training version contains more training examples
              through augmentation. Both versions share the same
              validation and test sets.
            </p>
          </section>

        </div>

        {/* Dataset characteristics and distribution */}

        <div className="middle-grid">
          <ComparisonTable />
          <DistributionChart />
        </div>

        {/* Audit, performance and conclusion */}

        <div className="bottom-grid">
          <QualityTable />
          <PerformanceChart />
          <Conclusion />
        </div>

      </main>
    </div>
  );
}
