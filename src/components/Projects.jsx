const Projects = () => {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with modern UI and robust backend infrastructure',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe API'],
      category: 'Web Development',
      highlights: ['Payment Integration', 'Admin Dashboard', 'Real-time Inventory']
    },
    {
      title: 'Mobile Banking App',
      description: 'Secure mobile banking application with biometric authentication and transaction management',
      technologies: ['React Native', 'Firebase', 'Node.js', 'PostgreSQL'],
      category: 'Mobile Development',
      highlights: ['Biometric Auth', 'Transaction History', 'Push Notifications']
    },
    {
      title: 'Healthcare Management System',
      description: 'Comprehensive healthcare management platform for clinics and patient records',
      technologies: ['.NET Core', 'SQL Server', 'React', 'Azure'],
      category: 'Enterprise Solution',
      highlights: ['Patient Records', 'Appointment Scheduling', 'HIPAA Compliant']
    },
    {
      title: 'SaaS Dashboard',
      description: 'Analytics dashboard with real-time data visualization and reporting features',
      technologies: ['Vue.js', 'Python', 'PostgreSQL', 'Chart.js'],
      category: 'Web Development',
      highlights: ['Real-time Analytics', 'Custom Reports', 'Data Export']
    },
    {
      title: 'Food Delivery App',
      description: 'On-demand food delivery application with real-time tracking and order management',
      technologies: ['Flutter', 'Firebase', 'Node.js', 'MongoDB'],
      category: 'Mobile Development',
      highlights: ['Real-time Tracking', 'Order Management', 'Payment Gateway']
    },
    {
      title: 'Learning Management System',
      description: 'Educational platform for online courses with video streaming and assessments',
      technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'AWS S3'],
      category: 'Web Development',
      highlights: ['Video Streaming', 'Course Management', 'Progress Tracking']
    }
  ];

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <div className="section-header">
          <h2>Our Projects</h2>
          <p className="section-subtitle">Sample projects showcasing our expertise and capabilities</p>
        </div>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-header">
                <span className="project-category">{project.category}</span>
                <div className="project-icon">
                  {index === 0 && '🛒'}
                  {index === 1 && '🏦'}
                  {index === 2 && '🏥'}
                  {index === 3 && '📊'}
                  {index === 4 && '🍔'}
                  {index === 5 && '📚'}
                </div>
              </div>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-technologies">
                <strong>Technologies We Work With:</strong>
                <div className="tech-tags">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
              <div className="project-highlights">
                <strong>Key Features:</strong>
                <ul>
                  {project.highlights.map((highlight, i) => (
                    <li key={i}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default Projects;

