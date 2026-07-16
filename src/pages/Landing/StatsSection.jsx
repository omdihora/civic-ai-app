import { useInView, useCountUp } from '../../hooks/useAnimations';
import './Landing.css';

const STATS = [
  { value: 50000, suffix: '+', label: 'Complaints Resolved', icon: '✅' },
  { value: 2300, suffix: '+', label: 'Active Cases', icon: '📋' },
  { value: 120, suffix: '+', label: 'Connected Departments', icon: '🏛️' },
  { value: 98, suffix: '%', label: 'Citizen Satisfaction', icon: '⭐' },
  { value: 12000, suffix: '+', label: 'Registered Citizens', icon: '👥' },
  { value: 96, suffix: '%', label: 'AI Accuracy', icon: '🤖' },
];

function StatCard({ stat, inView }) {
  const count = useCountUp(stat.value, 2000, 0, inView);
  const formatted = stat.value >= 1000 ? `${(count / 1000).toFixed(count >= stat.value ? 0 : 1)}K` : count;

  return (
    <div className="stat-item">
      <span className="stat-icon">{stat.icon}</span>
      <div className="stat-value">
        {stat.value >= 10000 ? `${Math.floor(count/1000)}K` : count}
        <span className="stat-suffix">{stat.suffix}</span>
      </div>
      <div className="stat-label">{stat.label}</div>
    </div>
  );
}

export default function StatsSection() {
  const [ref, inView] = useInView({ threshold: 0.2 });

  return (
    <section className="stats-section" id="stats" ref={ref}>
      <div className="stats-bg"></div>
      <div className="container">
        <div className={`section-header section-header-light ${inView ? 'animate-fade-in-up' : ''}`}>
          <span className="section-label section-label-light">Impact</span>
          <h2 className="section-title section-title-light">
            Making Cities <span className="gradient-text">Smarter</span>, One Complaint at a Time
          </h2>
        </div>
        <div className="stats-grid">
          {STATS.map((stat, i) => (
            <StatCard key={i} stat={stat} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
