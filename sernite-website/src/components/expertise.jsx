
import './expertise.css';

const technologies = [
  { icon: '⚛️', name: 'React.js', category: 'Frontend' },
  { icon: '🟢', name: 'Node.js', category: 'Backend' },
  { icon: '🚀', name: 'Express.js', category: 'Backend' },
  { icon: '🍃', name: 'MongoDB', category: 'Database' },
  { icon: '🌐', name: 'HTML5', category: 'Web Technology' },
  { icon: '🎨', name: 'CSS3', category: 'Web Technology' },
  { icon: '📜', name: 'JavaScript', category: 'Programming' },
  { icon: '🐙', name: 'Git & GitHub', category: 'Version Control' }
];

function Expertise() {
  return (
    <section className="expertise-section" id="expertise">
      <div className="expertise-container">

        <div className="expertise-heading">
          <span>OUR TECHNOLOGY STACK</span>
          <h2>Tools & Technologies We Work With</h2>
          <p>
            We use modern technologies to build scalable,
            secure and high-performance digital solutions.
          </p>
        </div>

        <div className="expertise-grid">
          {technologies.map((tech, index) => (
            <div className="expertise-card" key={index}>
              <div className="expertise-icon">{tech.icon}</div>
              <h3>{tech.name}</h3>
              <p>{tech.category}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Expertise;
