
import './whychoose.css';

const reasons = [
  {
    icon: '💡',
    title: 'Innovative Solutions',
    description: 'We use modern technologies to create smart and creative solutions for businesses.'
  },
  {
    icon: '👨‍💻',
    title: 'Expert Team',
    description: 'Our skilled team focuses on delivering reliable and high-quality digital solutions.'
  },
  {
    icon: '🎯',
    title: 'Client Focused',
    description: 'We understand business requirements and build solutions around client needs.'
  },
  {
    icon: '⚡',
    title: 'On-Time Delivery',
    description: 'We value your time and work to complete projects within planned deadlines.'
  },
  {
    icon: '🔐',
    title: 'Secure Technology',
    description: 'We consider security and reliability while developing digital products.'
  },
  {
    icon: '🚀',
    title: 'Future Ready',
    description: 'We build scalable solutions that can grow with your business.'
  }
];

function WhyChoose() {
  return (
    <section className="why-section" id="why-us">
      <div className="why-container">

        <div className="why-heading">
          <span>WHY CHOOSE SERNITE</span>
          <h2>Technology That Moves Your Business Forward</h2>
          <p>
            We combine creativity, technology and expertise to
            deliver digital solutions that make a difference.
          </p>
        </div>

        <div className="why-grid">
          {reasons.map((reason, index) => (
            <div className="why-card" key={index}>
              <div className="why-icon">{reason.icon}</div>
              <h3>{reason.title}</h3>
              <p>{reason.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default WhyChoose;
