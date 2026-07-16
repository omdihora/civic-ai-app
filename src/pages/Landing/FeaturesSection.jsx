import { useInView } from '../../hooks/useAnimations';
import './Landing.css';

const FEATURES = [
  {
    icon: '🤖', title: 'AI Complaint Detection',
    desc: 'Advanced NLP and Computer Vision automatically classify complaints, detect severity levels, and identify issue categories from text and images.',
    color: '#2563EB', gradient: 'linear-gradient(135deg, #EFF6FF, #DBEAFE)',
  },
  {
    icon: '🔀', title: 'Smart Department Routing',
    desc: 'AI-powered intelligent routing assigns complaints to the most appropriate department with 96% accuracy, reducing response time by 60%.',
    color: '#7C3AED', gradient: 'linear-gradient(135deg, #F5F3FF, #EDE9FE)',
  },
  {
    icon: '📡', title: 'Real-Time Tracking',
    desc: 'Monitor your complaint lifecycle with live WebSocket updates. Get instant notifications at every stage from submission to resolution.',
    color: '#0D9488', gradient: 'linear-gradient(135deg, #F0FDFA, #CCFBF1)',
  },
  {
    icon: '📈', title: 'Predictive Analytics',
    desc: 'Machine learning models analyze historical data to forecast future infrastructure issues, enabling proactive governance and maintenance.',
    color: '#F59E0B', gradient: 'linear-gradient(135deg, #FFFBEB, #FEF3C7)',
  },
  {
    icon: '👥', title: 'Citizen Engagement',
    desc: 'Community-driven platform where citizens can upvote issues, track community impact, earn achievements, and collaborate for civic improvement.',
    color: '#EC4899', gradient: 'linear-gradient(135deg, #FDF2F8, #FCE7F3)',
  },
  {
    icon: '🏛️', title: 'Transparent Governance',
    desc: 'Complete visibility into complaint processing, department performance metrics, resolution rates, and citizen satisfaction scores.',
    color: '#10B981', gradient: 'linear-gradient(135deg, #ECFDF5, #D1FAE5)',
  },
];

export default function FeaturesSection() {
  const [ref, inView] = useInView({ threshold: 0.1 });

  return (
    <section className="features-section section" id="features" ref={ref}>
      <div className="container">
        <div className={`section-header ${inView ? 'animate-fade-in-up' : ''}`}>
          <span className="section-label">Features</span>
          <h2 className="section-title">
            Powered by <span className="gradient-text">Cutting-Edge AI</span>
          </h2>
          <p className="section-subtitle">
            Our platform combines artificial intelligence, real-time tracking, and citizen engagement
            to revolutionize how civic issues are reported, managed, and resolved.
          </p>
        </div>

        <div className="features-grid">
          {FEATURES.map((feature, i) => (
            <div
              key={i}
              className={`feature-card ${inView ? 'animate-fade-in-up' : ''}`}
              style={{ animationDelay: `${i * 100}ms`, '--feature-color': feature.color, '--feature-gradient': feature.gradient }}
            >
              <div className="feature-icon-wrap">
                <span className="feature-icon">{feature.icon}</span>
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.desc}</p>
              <div className="feature-link">
                Learn more <span>→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
