import { useState } from 'react';
import { useInView } from '../../hooks/useAnimations';
import { FAQ_DATA } from '../../services/mockData';
import { Link } from 'react-router-dom';
import './Landing.css';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);
  const [ref, inView] = useInView({ threshold: 0.1 });

  return (
    <section className="faq-section section" id="faq" ref={ref}>
      <div className="container">
        <div className={`section-header ${inView ? 'animate-fade-in-up' : ''}`}>
          <span className="section-label">FAQ</span>
          <h2 className="section-title">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="section-subtitle">
            Everything you need to know about CivicAI and how it works.
          </p>
        </div>

        <div className="faq-list">
          {FAQ_DATA.map((faq, i) => (
            <div key={i} className={`faq-item ${openIndex === i ? 'faq-item-open' : ''} ${inView ? 'animate-fade-in-up' : ''}`} style={{ animationDelay: `${i * 80}ms` }}>
              <button className="faq-question" onClick={() => setOpenIndex(openIndex === i ? -1 : i)}>
                <span>{faq.q}</span>
                <svg className="faq-chevron" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </button>
              <div className="faq-answer">
                <p>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className={`cta-section ${inView ? 'animate-fade-in-up' : ''}`} style={{ animationDelay: '400ms' }}>
          <div className="cta-card">
            <div className="cta-content">
              <h3>Ready to Transform Your City?</h3>
              <p>Join thousands of citizens making their communities better through AI-powered governance.</p>
            </div>
            <div className="cta-actions">
              <Link to="/register" className="btn btn-primary btn-lg">Get Started Free</Link>
              <Link to="/report" className="btn btn-outline-primary btn-lg">Report an Issue</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
