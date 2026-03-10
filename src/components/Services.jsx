const Services = () => {
  const services = [
    {
      icon: '🌐',
      title: 'Web Application Development',
      description: 'We design and develop secure, scalable, and high-performance web applications tailored to your business goals—from dashboards to enterprise platforms.'
    },
    {
      icon: '📱',
      title: 'Mobile App Development',
      description: 'Custom Android and iOS mobile applications built for usability, speed, and long-term scalability.'
    },
    {
      icon: '🧩',
      title: 'Product Development (SaaS & Custom Products)',
      description: 'End-to-end product development services to turn ideas into market-ready software. We support MVPs, SaaS platforms, and long-term product evolution.'
    },
    {
      icon: '⚙️',
      title: 'Backend & API Development',
      description: 'Powerful backend systems and APIs that ensure smooth communication between applications, high performance, and secure data handling.'
    },
    {
      icon: '☁️',
      title: 'Cloud & Deployment Solutions',
      description: 'Cloud-ready architecture, deployment, and scaling solutions to keep your applications reliable, secure, and cost-optimized.'
    },
    {
      icon: '🤝',
      title: 'IT Outsourcing & Dedicated Teams',
      description: 'Scale your team with skilled developers, designers, and QA engineers on a full-time, part-time, or project basis. Our remote outsourcing model reduces costs while maintaining high-quality delivery and transparent communication.'
    },
    {
      icon: '🔐',
      title: 'Maintenance & Support',
      description: 'Continuous monitoring, bug fixes, performance improvements, and feature enhancements to keep your systems stable and up to date.'
    },
    {
      icon: '🧠',
      title: 'IT Consulting & System Design',
      description: 'Expert guidance on architecture, technology selection, product strategy, and system optimization for long-term success.'
    }
  ];

  return (
    <section id="services" className="services section">
      <div className="container">
        <div className="section-header">
          <h2>🚀 Our Services</h2>
          <p className="section-subtitle">Comprehensive IT services tailored to your needs</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">
                {service.icon}
              </div>
              <h3>{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

