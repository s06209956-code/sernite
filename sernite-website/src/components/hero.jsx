import './hero.css';

const HERO_STATS = [
  { value: '10+', label: 'Technology Services' },
  { value: '100%', label: 'Commitment to Quality' },
  { value: '24/7', label: 'Digital Innovation' },
];

const VISUAL_PILLARS = [
  'Web Development',
  'AI Solutions',
  'Cloud Technology',
];

function Hero() {
  return (
    <section className="hero-section" id="home" aria-labelledby="hero-heading">
      <div className="hero-content">
        <span className="hero-tag">
          INNOVATION • TECHNOLOGY • GROWTH
        </span>

        <h1 id="hero-heading">
          Transforming Ideas Into
          <span> Digital Excellence.</span>
        </h1>

        <p>
          Sernite helps businesses grow with innovative
          technology solutions, modern web applications
          and powerful digital experiences.
        </p>

        <div className="hero-buttons">
          <a href="#services" className="hero-primary-btn">
            Explore Our Services →
          </a>

          <a href="#contact" className="hero-secondary-btn">
            Let&apos;s Discuss Your Project
          </a>
        </div>

        <dl className="hero-stats" aria-label="Key highlights">
          {HERO_STATS.map((stat) => (
            <div className="hero-stat-item" key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="hero-visual" aria-hidden="true">
        <div className="visual-card">
          <div className="visual-top">
            <span className="visual-spark">✦</span>
            <span className="visual-badge">Digital Innovation</span>
          </div>

          <div className="visual-circle">
            <div className="visual-inner">
              <span>✧</span>
            </div>
          </div>

          <h2>Build. Innovate. Grow.</h2>
          <p>Technology that moves businesses forward.</p>

          <ul className="visual-bottom">
            {VISUAL_PILLARS.map((pillar) => (
              <li key={pillar}>{pillar}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Hero;