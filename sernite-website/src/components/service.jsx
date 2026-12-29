

import './services.css';

const services = [
  {
    icon: '🌐',
    title: 'Web Development',
    description: 'Modern, responsive and user-friendly websites for businesses.'
  },
  {
    icon: '📱',
    title: 'App Development',
    description: 'Powerful mobile applications designed for better experiences.'
  },
  {
    icon: '🎨',
    title: 'UI/UX Design',
    description: 'Creative and intuitive designs focused on user experience.'
  },
  {
    icon: '🤖',
    title: 'AI & Machine Learning',
    description: 'Intelligent solutions that automate tasks and improve decisions.'
  },
  {
    icon: '☁️',
    title: 'Cloud Solutions',
    description: 'Scalable cloud infrastructure and modern cloud services.'
  },
  {
    icon: '🔒',
    title: 'Cybersecurity',
    description: 'Security solutions to protect business systems and data.'
  },
  {
    icon: '📊',
    title: 'Data Analytics',
    description: 'Transform business data into meaningful insights.'
  },
  {
    icon: '🛒',
    title: 'E-Commerce Solutions',
    description: 'Online shopping platforms for growing digital businesses.'
  },
  {
    icon: '⚙️',
    title: 'Software Development',
    description: 'Custom software solutions built around business requirements.'
  },
  {
    icon: '📈',
    title: 'Digital Marketing',
    description: 'Digital strategies to improve online visibility and growth.'
  }
];

function Services() {
  return (
    <section className="services-section" id="services">
      <div className="services-container">

        <div className="services-heading">
          <span>WHAT WE DO</span>
          <h2>Our Technology Services</h2>
          <p>
            We deliver innovative technology solutions to help
            businesses grow, innovate and succeed in the digital world.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">
                {service.icon}
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <a href="#contact">
                Learn More →
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Services;
