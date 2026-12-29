
import './Hero.css';

function Hero() {
  return (
    <section className="hero-section" id="home">

      <div className="hero-content">

        <span className="hero-tag">
          INNOVATION • TECHNOLOGY • GROWTH
        </span>

        <h1>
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
            Let's Discuss Your Project
          </a>
        </div>

        <div className="hero-stats">
          <div>
            <h3>10+</h3>
            <span>Technology Services</span>
          </div>

          <div>
            <h3>100%</h3>
            <span>Commitment to Quality</span>
          </div>

          <div>
            <h3>24/7</h3>
            <span>Digital Innovation</span>
          </div>
        </div>

      </div>

      <div className="hero-visual">
        <div className="visual-card">
          <div className="visual-top">
            <span>✦</span>
            <span>Digital Innovation</span>
          </div>

          <div className="visual-circle">
            <div className="visual-inner">
              <span>✧</span>
            </div>
          </div>

          <h2>Build. Innovate. Grow.</h2>
          <p>Technology that moves businesses forward.</p>

          <div className="visual-bottom">
            <span>Web Development</span>
            <span>AI Solutions</span>
            <span>Cloud Technology</span>
          </div>
        </div>
      </div>

    </section>
  );
}

export default Hero;
