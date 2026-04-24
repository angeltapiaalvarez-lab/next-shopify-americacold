'use client';

import { useLanguage } from '@/context/LanguageContext';

export function HeroBanner() {
  const { t } = useLanguage();
  const h = t.hero;

  return (
    <section className="hero-section">
      <div className="hero-inner container-shell">
        {/* Badge */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <span className="hero-badge">🧀 {h.badge}</span>
        </div>

        {/* Heading */}
        <h1 className="hero-title">
          {h.title.split('artesanales').length > 1 ? (
            <>
              {h.title.split('artesanales')[0]}
              <em>artesanales</em>
              {h.title.split('artesanales')[1]}
            </>
          ) : (
            h.title
          )}
        </h1>

        {/* Subtitle */}
        <p className="hero-subtitle">{h.subtitle}</p>

        {/* CTAs */}
        <div className="hero-ctas">
          <a href="#store-tabs" className="btn-accent">
            {h.cta.primary}
          </a>
          <a href="#store-tabs" className="btn-outline-light">
            {h.cta.secondary}
          </a>
        </div>
      </div>

      {/* Stats strip */}
      <div className="hero-stats">
        <div className="hero-stats-grid">
          {h.stats.map((stat) => (
            <div key={stat.label} className="hero-stat-item">
              <span className="hero-stat-value">{stat.value}</span>
              <span className="hero-stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
