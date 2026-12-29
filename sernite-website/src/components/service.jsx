import { useMemo, useState } from 'react';
import './services.css';

const services = [
  {
    slug: 'web-development',
    category: 'Engineering',
    icon: '🌐',
    title: 'Web Development',
    description: 'Modern, responsive and user-friendly websites for businesses.'
  },
  {
    slug: 'app-development',
    category: 'Engineering',
    icon: '📱',
    title: 'App Development',
    description: 'Powerful mobile applications designed for better experiences.'
  },
  {
    slug: 'ui-ux-design',
    category: 'Engineering',
    icon: '🎨',
    title: 'UI/UX Design',
    description: 'Creative and intuitive designs focused on user experience.'
  },
  {
    slug: 'ai-ml',
    category: 'Engineering',
    icon: '🤖',
    title: 'AI & Machine Learning',
    description: 'Intelligent solutions that automate tasks and improve decisions.'
  },
  {
    slug: 'cloud-solutions',
    category: 'Growth & Security',
    icon: '☁️',
    title: 'Cloud Solutions',
    description: 'Scalable cloud infrastructure and modern cloud services.'
  },
  {
    slug: 'cybersecurity',
    category: 'Growth & Security',
    icon: '🔒',
    title: 'Cybersecurity',
    description: 'Security solutions to protect business systems and data.'
  },
  {
    slug: 'data-analytics',
    category: 'Growth & Security',
    icon: '📊',
    title: 'Data Analytics',
    description: 'Transform business data into meaningful insights.'
  },
  {
    slug: 'ecommerce-solutions',
    category: 'Engineering',
    icon: '🛒',
    title: 'E-Commerce Solutions',
    description: 'Online shopping platforms for growing digital businesses.'
  },
  {
    slug: 'software-development',
    category: 'Engineering',
    icon: '⚙️',
    title: 'Software Development',
    description: 'Custom software solutions built around business requirements.'
  },
  {
    slug: 'digital-marketing',
    category: 'Growth & Security',
    icon: '📈',
    title: 'Digital Marketing',
    description: 'Digital strategies to improve online visibility and growth.'
  }
];

const filters = ['All', 'Engineering', 'Growth & Security'];

function Services() {
  const [activeFilter, setActiveFilter] = useState('All');

  const visibleServices = useMemo(() => {
    if (activeFilter === 'All') return services;
    return services.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  return (
    <section className="services-section" id="services">
      <div className="services-container">
        <div className="services-heading">
          <span className="services-eyebrow">WHAT WE DO</span>
          <h2>Our Technology Services</h2>
          <p>
            We deliver innovative technology solutions to help
            businesses grow, innovate and succeed in the digital world.
          </p>

          <div className="services-filters" role="tablist" aria-label="Filter services">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                className={`service-filter-btn ${activeFilter === filter ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="services-grid">
          {visibleServices.map((service) => (
            <article className="service-card" key={service.slug}>
              <div className="service-card-top">
                <div className="service-icon" aria-hidden="true">
                  {service.icon}
                </div>
                <span className="service-tag">{service.category}</span>
              </div>

              <h3>{service.title}</h3>
              <p>{service.description}</p>

              <a href="#contact" className="service-link">
                Learn More →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;