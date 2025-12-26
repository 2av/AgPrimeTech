const Services = () => {
  const services = [
    {
      title: 'Web Development',
      description: 'Custom websites and web applications built with modern technologies',
      technologies: ['React', 'Next.js', 'Vue.js', 'Node.js', 'PHP'],
      engagement: 'Hourly & Project-based'
    },
    {
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile applications for iOS and Android',
      technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin'],
      engagement: 'Hourly & Project-based'
    },
    {
      title: 'Backend & API Development',
      description: 'Robust server-side solutions and RESTful APIs for your applications',
      technologies: ['Node.js', 'Python', '.NET', 'Java', 'PostgreSQL', 'MongoDB'],
      engagement: 'Hourly & Project-based'
    },
    {
      title: 'UI/UX Design',
      description: 'User-centered design solutions that enhance user experience',
      technologies: ['Figma', 'Adobe XD', 'Sketch', 'Prototyping'],
      engagement: 'Hourly & Project-based'
    },
    {
      title: 'Website Maintenance',
      description: 'Ongoing support, updates, and optimization for existing websites',
      technologies: ['WordPress', 'Custom CMS', 'Performance Optimization'],
      engagement: 'Hourly & Retainer'
    }
  ];

  return (
    <section id="services" className="services section">
      <div className="container">
        <div className="section-header">
          <h2>Our Services</h2>
          <p className="section-subtitle">Comprehensive IT services tailored to your needs</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">
                {index === 0 && '💻'}
                {index === 1 && '📱'}
                {index === 2 && '⚙️'}
                {index === 3 && '🎨'}
                {index === 4 && '🔧'}
              </div>
              <h3>{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <div className="service-details">
                <div className="service-tech">
                  <strong>Technologies We Work With:</strong>
                  <div className="tech-tags">
                    {service.technologies.map((tech, i) => (
                      <span key={i} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
                <div className="service-engagement">
                  <strong>Engagement:</strong> {service.engagement}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

