import './whychoose.css';

const reasons = [
  {
    slug: 'innovative-solutions',
    icon: '💡',
    title: 'Innovative Solutions',
    description: 'We use modern technologies to create smart and creative solutions for businesses.',
  },
  {
    slug: 'expert-team',
    icon: '👨‍💻',
    title: 'Expert Team',
    description: 'Our skilled team focuses on delivering reliable and high-quality digital solutions.',
  },
  {
    slug: 'client-focused',
    icon: '🎯',
    title: 'Client Focused',
    description: 'We understand business requirements and build solutions around client needs.',
  },
  {
    slug: 'on-time-delivery',
    icon: '⚡',
    title: 'On-Time Delivery',
    description: 'We value your time and work to complete projects within planned deadlines.',
  },
  {
    slug: 'secure-technology',
    icon: '🔐',
    title: 'Secure Technology',
    description: 'We consider security and reliability while developing digital products.',
  },
  {
    slug: 'future-ready',
    icon: '🚀',
    title: 'Future Ready',
    description: 'We build scalable solutions that can grow with your business.',
  },
];

function WhyChoose() {
  return (
    <section className="why-section" id="why-us" aria-labelledby="why-heading">
      <div className="why-container">
        <div className="why-heading">
          <span>WHY CHOOSE SERNITE</span>
          <h2 id="why-heading">Technology That Moves Your Business Forward</h2>
          <p>
            We combine creativity, technology and expertise to
            deliver digital solutions that make a difference.
          </p>
        </div>

        <div className="why-grid">
          {reasons.map((reason) => (
            <article className="why-card" key={reason.slug}>
              <div className="why-icon" aria-hidden="true">{reason.icon}</div>
              <h3>{reason.title}</h3>
              <p>{reason.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChoose;