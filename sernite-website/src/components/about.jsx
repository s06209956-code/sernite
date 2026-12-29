import './about.css';

const ABOUT_PILLARS = [
  {
    id: 'mission',
    title: 'Our Mission',
    description:
      'To empower businesses with reliable, innovative and user-friendly technology solutions.',
  },
  {
    id: 'vision',
    title: 'Our Vision',
    description:
      'To become a trusted technology partner driving digital transformation and business growth.',
  },
];

const ABOUT_TAGS = ['Innovation', 'Technology', 'Growth'];

function About() {
  return (
    <section className="about-section" id="about" aria-labelledby="about-heading">
      <div className="about-container">
        <div className="about-content">
          <span className="about-label">ABOUT SERNITE</span>

          <h2 id="about-heading">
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
            {ABOUT_PILLARS.map((pillar) => (
              <article className="about-card" key={pillar.id}>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </article>
            ))}
          </div>

          <a href="#services" className="about-button">
            Explore Our Services →
          </a>
        </div>

        <div className="about-visual" aria-hidden="true">
          <div className="about-visual-card">
            <div className="about-icon">✦</div>
            <h3>Technology Meets Innovation</h3>
            <p>Creating smarter digital experiences.</p>

            <ul className="about-tags">
              {ABOUT_TAGS.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;