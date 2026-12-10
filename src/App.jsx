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
    chart: <><path d="M4 20V10m6 10V4m6 16v-7m4 7H2"/></>,
  };
  return <svg {...common}>{paths[name] || paths.check}</svg>;
};

function DatasetCard({ dataset, subtitle, total, rate, tone }) {
  return <section className={`dataset-card ${tone}`}>
    <div className="dataset-heading">
      <Icon name="database" size={43} />
      <div><h2>{dataset}</h2><p>{subtitle}</p></div>
    </div>
    <div className="dataset-stats">
      <div><strong>{total}</strong><span>Total Samples</span></div>
      <div><strong>{rate}</strong><span>Attack Rate</span></div>
    </div>
  </section>;
}

function ComparisonTable() {
  const rows = [
    ["Total Samples", "6,274", "8,500"],
    ["Benign", "2,538", "4,000"],
    ["Attack", "3,736", "4,500"],
    ["Missing Values", "0", "12"],
    ["Duplicate Samples", "0", "25"],
  ];
  return <section className="panel characteristics">
    <h3>Dataset Characteristics</h3>
    <table><thead><tr><th>Parameter</th><th>Dataset A</th><th>Dataset B</th></tr></thead>
      <tbody>{rows.map(r => <tr key={r[0]}>{r.map((v,i)=><td key={i}>{v}</td>)}</tr>)}</tbody>
    </table>
  </section>;
}

function DistributionChart() {
  return <section className="panel distribution">
    <div className="panel-heading"><h3>Class Distribution</h3><div className="legend"><span><i className="dot benign"/>Benign</span><span><i className="dot attack"/>Attack</span></div></div>
    <div className="bar-chart">
      <div className="y-axis"><span>5k</span><span>4k</span><span>3k</span><span>2k</span><span>1k</span><span>0</span></div>
      <div className="plot">
        {[5,4,3,2,1,0].map(n=><div className="gridline" key={n}><span>{n===0?"":""}</span></div>)}
        <div className="bar-groups">
          <div className="bar-group"><div className="bar-wrap" style={{"--bar-height":"50.76%"}}><b>2,538</b><div className="bar benign-bar" style={{height:"50.76%"}}/></div><div className="bar-wrap" style={{"--bar-height":"74.72%"}}><b>3,736</b><div className="bar attack-bar" style={{height:"74.72%"}}/></div><label>Dataset A</label></div>
          <div className="bar-group"><div className="bar-wrap" style={{"--bar-height":"80%"}}><b>4,000</b><div className="bar benign-bar" style={{height:"80%"}}/></div><div className="bar-wrap" style={{"--bar-height":"90%"}}><b>4,500</b><div className="bar attack-bar" style={{height:"90%"}}/></div><label>Dataset B</label></div>
        </div>
      </div>
    </div>
  </section>;
}

function QualityTable() {
  const rows = [
    ["ok","Empty Samples","0 found","0 found"],
    ["ok","Duplicates","0 found","25 found"],
    ["ok","Conflicting Labels","0 found","12 found"],
    ["warn","Label Consistency","✓ Good","⚠ Needs Review"],
    ["ok","Cross-split Leakage","✓ No Issues","✓ No Issues"],
  ];
  return <section className="panel quality-panel">
    <h3>Dataset Quality Comparison</h3>
    <table><thead><tr><th>Check</th><th>Dataset A</th><th>Dataset B</th></tr></thead><tbody>
      {rows.map(([kind,name,a,b])=><tr key={name}><td><span className={`status-icon ${kind}`}><Icon name={kind==="warn"?"warning":"check"} size={13}/></span>{name}</td><td className={kind==="warn"?"good":"good"}>{a}</td><td className={kind==="warn"?"warn-text":name==="Duplicates"||name==="Conflicting Labels"?"bad":"good"}>{b}</td></tr>)}
    </tbody></table>
  </section>;
}

function PerformanceChart() {
  return <section className="panel performance">
    <h3>Model Performance Comparison</h3><p>F1-Score (Higher is Better)</p>
    <div className="legend performance-legend"><span><i className="dot blue"/>Dataset A</span><span><i className="dot purple"/>Dataset B</span></div>
    <div className="performance-chart">
      <div className="perf-y">{["100%","80%","60%","40%","20%","0%"].map(x=><span key={x}>{x}</span>)}</div>
      <div className="perf-plot"><div className="perf-grid">{[0,1,2,3,4,5].map(x=><i key={x}/>)}</div>
        <div className="perf-bars"><div style={{"--score":"95.59%"}}><b>95.59%</b><i className="perf-bar blue-bar" style={{height:"95.59%"}}/><label>Dataset A</label></div><div style={{"--score":"92.4%"}}><b>92.40%</b><i className="perf-bar purple-bar" style={{height:"92.4%"}}/><label>Dataset B</label></div></div>
      </div>
    </div>
  </section>;
}

function Conclusion() {
  return <section className="panel conclusion">
    <h3><Icon name="trophy" size={29}/> <span>Conclusion</span></h3>
    <ul>
      <li><span className="round-check"><Icon name="check" size={14}/></span>Dataset A demonstrates stronger performance metrics.</li>
      <li><span className="round-check"><Icon name="check" size={14}/></span>Dataset B contains more diversity but requires further quality checks.</li>
      <li><span className="round-check"><Icon name="check" size={14}/></span>Both datasets are valuable for comprehensive evaluation.</li>
    </ul>
    <div className="recommendation"><span className="info-icon"><Icon name="info" size={24}/></span><p>We recommend using Dataset A for primary experiments, while exploring Dataset B with additional cleaning.</p></div>
  </section>;
}

export default function App() {
  const nav = [
    ["overview","Overview"],["scale","Dataset Comparison"],["quality","Data Quality"],
    ["model","Model Evaluation"],["search","Dataset Explorer"],["flask","Experiments"],["report","Reports"]
  ];
  return <div className="dashboard">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><Icon name="shield" size={55}/><span>✕</span></div><div><b>AdversarialGuard</b><small>AI Security Research Platform</small></div></div>
      <nav>{nav.map(([icon,label],i)=><div className={`nav-item ${i===1?"active":""}`} key={label}><Icon name={icon}/><span>{label}</span></div>)}</nav>
      <div className="sidebar-bottom">
        <div className="security-art"><div className="large-shield"><Icon name="shield" size={112}/><Icon name="lock" size={39}/></div></div>
        <p className="tagline">Building safer AI,<br/>one prompt at a time.</p>
        <div className="mode"><i/>Research Mode</div>
      </div>
    </aside>
    <main className="main-content">
      <header className="topbar"><div className="eyebrow"><Icon name="chart" size={21}/>Research Analytics</div><div className="updated">Last Updated: Apr 24, 2025 • 14:32 <Icon name="refresh" size={22}/></div></header>
      <div className="page-title"><h1>Dataset Comparison</h1><p>Compare dataset characteristics, quality and suitability.</p></div>
      <div className="top-cards">
        <DatasetCard dataset="Dataset A" subtitle="Core Dataset (e.g. WildGuard)" total="6,274" rate="59.5%" tone="a"/>
        <DatasetCard dataset="Dataset B" subtitle="JudgeComparison" total="8,500" rate="52.9%" tone="b"/>
        <section className="panel takeaway"><h3><span>💡</span>Key Takeaway</h3><p>Dataset A shows a higher attack ratio and cleaner quality, making it more suitable for prompt-injection detection in our experiments.</p></section>
      </div>
      <div className="middle-grid"><ComparisonTable/><DistributionChart/></div>
      <div className="bottom-grid"><QualityTable/><PerformanceChart/><Conclusion/></div>
    </main>
  </div>;
}
