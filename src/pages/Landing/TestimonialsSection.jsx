import { useState } from 'react';
import { useInView } from '../../hooks/useAnimations';
import { TESTIMONIALS } from '../../services/mockData';
import './Landing.css';

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const [ref, inView] = useInView({ threshold: 0.1 });

  return (
    <section className="testimonials-section section" id="testimonials" ref={ref}>
      <div className="container">
        <div className={`section-header ${inView ? 'animate-fade-in-up' : ''}`}>
          <span className="section-label">Testimonials</span>
          <h2 className="section-title">
            What <span className="gradient-text">Citizens</span> Are Saying
          </h2>
          <p className="section-subtitle">
            Real stories from citizens who have experienced the power of AI-driven civic governance.
          </p>
        </div>

        <div className="testimonials-container">
          <div className="testimonials-carousel">
            {TESTIMONIALS.map((t, i) => (
              <div key={t.id} className={`testimonial-card glass-card ${i === active ? 'testimonial-active' : ''} ${inView ? 'animate-fade-in-up' : ''}`} style={{ animationDelay: `${i * 150}ms` }}>
                <div className="testimonial-quote">"</div>
                <p className="testimonial-text">{t.text}</p>
                <div className="testimonial-rating">
                  {'★'.repeat(t.rating)}{'☆'.repeat(5 - t.rating)}
                </div>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="testimonial-name">{t.name}</div>
                    <div className="testimonial-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="testimonial-dots">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                className={`testimonial-dot ${i === active ? 'testimonial-dot-active' : ''}`}
                onClick={() => setActive(i)}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
