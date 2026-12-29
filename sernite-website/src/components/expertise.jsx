import './expertise.css';

const technologies = [
  { slug: 'react', icon: '⚛️', name: 'React.js', category: 'Frontend' },
  { slug: 'nodejs', icon: '🟢', name: 'Node.js', category: 'Backend' },
  { slug: 'expressjs', icon: '🚀', name: 'Express.js', category: 'Backend' },
  { slug: 'mongodb', icon: '🍃', name: 'MongoDB', category: 'Database' },
  { slug: 'html5', icon: '🌐', name: 'HTML5', category: 'Web Technology' },
  { slug: 'css3', icon: '🎨', name: 'CSS3', category: 'Web Technology' },
  { slug: 'javascript', icon: '📜', name: 'JavaScript', category: 'Programming' },
  { slug: 'git-github', icon: '🐙', name: 'Git & GitHub', category: 'Version Control' },
];

function Expertise() {
  return (
    <section className="expertise-section" id="expertise" aria-labelledby="expertise-heading">
      <div className="expertise-container">
        <div className="expertise-heading">
          <span>OUR TECHNOLOGY STACK</span>
          <h2 id="expertise-heading">Tools &amp; Technologies We Work With</h2>
          <p>
            We use modern technologies to build scalable,
            secure and high-performance digital solutions.
          </p>
        </div>

        <div className="expertise-grid">
          {technologies.map((tech) => (
            <article className="expertise-card" key={tech.slug}>
              <div className="expertise-icon" aria-hidden="true">{tech.icon}</div>
              <h3>{tech.name}</h3>
              <p>{tech.category}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Expertise;