
import './about.css';

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <div className="about-content">
          <span className="about-label">ABOUT SERNITE</span>

          <h2>
            Building Digital Solutions
            <span> That Drive Growth</span>
          </h2>

          <p>
            Sernite is a technology services company dedicated to
            helping businesses grow through innovative digital
            solutions. We combine creativity, technology and
            expertise to build modern web applications and
            meaningful digital experiences.
          </p>

          <div className="about-cards">
            <div className="about-card">
              <h3>Our Mission</h3>
              <p>
                To empower businesses with reliable, innovative
                and user-friendly technology solutions.
              </p>
            </div>

            <div className="about-card">
              <h3>Our Vision</h3>
              <p>
                To become a trusted technology partner driving
                digital transformation and business growth.
              </p>
            </div>
          </div>

          <a href="#services" className="about-button">
            Explore Our Services →
          </a>
        </div>

        <div className="about-visual">
          <div className="about-visual-card">
            <div className="about-icon">✦</div>
            <h3>Technology Meets Innovation</h3>
            <p>Creating smarter digital experiences.</p>

            <div className="about-tags">
              <span>Innovation</span>
              <span>Technology</span>
              <span>Growth</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
