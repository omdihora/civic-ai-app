import { PREDICTION_DATA, MONTHLY_STATS } from '../../services/mockData';
import DashboardSidebar from '../../components/layout/DashboardSidebar';
import '../Dashboard.css';

export default function PredictiveGovernance() {
  return (
    <div className="dashboard-layout">
      <DashboardSidebar />
      <main className="dashboard-main">
        <div className="dashboard-header">
          <div>
            <h1 className="dashboard-greeting">🔮 Predictive <span className="gradient-text">Governance</span></h1>
            <p className="dashboard-subtitle">AI-powered forecasts and preventive maintenance recommendations</p>
          </div>
        </div>

        {/* Infrastructure Risk Assessment */}
        <div className="dashboard-card" style={{marginBottom: 'var(--space-6)'}}>
          <div className="dashboard-card-header">
            <h3>⚠️ Infrastructure Risk Assessment</h3>
            <span className="badge badge-violet">AI-Generated</span>
          </div>
          <div style={{display: 'flex', flexDirection: 'column', gap: 'var(--space-4)'}}>
            {PREDICTION_DATA.infrastructureRisk.map((p, i) => (
              <div key={i} style={{display:'flex', gap:'var(--space-4)', padding:'var(--space-4)', background:'var(--gray-50)', borderRadius:'var(--radius-xl)', alignItems:'flex-start'}}>
                <div style={{padding:'var(--space-1) var(--space-3)', borderRadius:'var(--radius-md)', fontSize:'var(--text-xs)', fontWeight:700, whiteSpace:'nowrap', background: p.risk==='Critical'?'#FEE2E2':p.risk==='High'?'#FFF7ED':'#FEF3C7', color: p.risk==='Critical'?'#DC2626':p.risk==='High'?'#EA580C':'#D97706'}}>
                  {p.risk}
                </div>
                <div style={{flex:1}}>
                  <strong style={{fontSize:'var(--text-sm)', display:'block', marginBottom:2}}>{p.area}</strong>
                  <p style={{fontSize:'var(--text-xs)', color:'var(--gray-500)', marginBottom:4}}>{p.prediction}</p>
                  <span style={{fontSize:'11px', color:'var(--civic-blue)', fontWeight:600}}>AI Confidence: {p.confidence}%</span>
                </div>
                <div style={{width:50, height:50, borderRadius:'var(--radius-lg)', background:`conic-gradient(${p.risk==='Critical'?'#EF4444':p.risk==='High'?'#F97316':'#F59E0B'} ${p.confidence}%, var(--gray-100) 0%)`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0}}>
                  <div style={{width:38, height:38, borderRadius:'var(--radius-md)', background:'var(--gray-50)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'var(--text-xs)', fontWeight:700}}>{p.confidence}%</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="dashboard-grid">
          {/* Future Volume Forecast */}
          <div className="dashboard-card dashboard-card-wide">
            <div className="dashboard-card-header">
              <h3>📈 Complaint Volume Forecast</h3>
              <span className="badge badge-blue">Next 6 Months</span>
            </div>
            <div className="chart-container">
              <div className="bar-chart" style={{height:180}}>
                {PREDICTION_DATA.futureVolume.map((m, i) => (
                  <div key={i} className="bar-group">
                    <div className="bar-pair">
                      <div className="bar" style={{height:`${(m.predicted/750)*100}%`, background:'var(--civic-violet)', opacity:0.8}} title={`Predicted: ${m.predicted}`}></div>
                      <div className="bar" style={{height:`${(m.upper/750)*100}%`, background:'var(--civic-violet)', opacity:0.2}} title={`Upper: ${m.upper}`}></div>
                    </div>
                    <span className="bar-label">{m.month.split(' ')[0]}</span>
                  </div>
                ))}
              </div>
              <div className="chart-legend">
                <span><span className="legend-dot" style={{background:'var(--civic-violet)'}}></span> Predicted</span>
                <span><span className="legend-dot" style={{background:'var(--civic-violet)', opacity:0.3}}></span> Confidence Range</span>
              </div>
            </div>
          </div>

          {/* Recommendations */}
          <div className="dashboard-card dashboard-card-wide">
            <div className="dashboard-card-header">
              <h3>💡 Preventive Action Recommendations</h3>
              <span className="badge badge-teal">AI Recommendations</span>
            </div>
            <div style={{display:'grid', gridTemplateColumns:'repeat(2, 1fr)', gap:'var(--space-4)'}}>
              {PREDICTION_DATA.recommendations.map((r, i) => (
                <div key={i} style={{padding:'var(--space-5)', background:'var(--gray-50)', borderRadius:'var(--radius-xl)', border:'1px solid var(--gray-100)'}}>
                  <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'var(--space-3)'}}>
                    <h4 style={{fontSize:'var(--text-sm)', fontWeight:600}}>{r.title}</h4>
                    <span className="badge" style={{background: r.priority==='Critical'?'#FEE2E2':r.priority==='High'?'#FFF7ED':'#FEF3C7', color: r.priority==='Critical'?'#DC2626':r.priority==='High'?'#EA580C':'#D97706', fontSize:11}}>{r.priority}</span>
                  </div>
                  <p style={{fontSize:'var(--text-xs)', color:'var(--gray-500)', marginBottom:'var(--space-3)', lineHeight:1.5}}>{r.description}</p>
                  <div style={{display:'flex', alignItems:'center', gap:'var(--space-2)', fontSize:'var(--text-xs)', color:'var(--success-dark)', fontWeight:600}}>
                    <span>💰</span> {r.savings}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
