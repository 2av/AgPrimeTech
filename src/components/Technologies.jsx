const Technologies = () => {
  const technologyCategories = [
    {
      category: 'Frontend',
      technologies: ['React', 'Next.js',  'HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'Bootstrap']
    },
    {
      category: 'Backend',
      technologies: ['Node.js', '.NET Core', 'PHP']
    },
    {
      category: 'Mobile',
      technologies: ['React Native', 'Flutter']
    },
    {
      category: 'Database',
      technologies: ['PostgreSQL', 'MongoDB', 'MySQL', 'SQL Server']
    },
    {
      category: 'Cloud & DevOps',
      technologies: ['AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'CI/CD', 'Git', 'GitHub Actions']
    }
  ];

  return (
    <section id="technologies" className="technologies section">
      <div className="container">
        <div className="section-header">
          <h2>Technologies We Work With</h2>
          <p className="section-subtitle">Comprehensive technology stack for modern development</p>
        </div>
        <div className="technologies-grid">
          {technologyCategories.map((category, index) => (
            <div key={index} className="technology-category-card">
              <h3>{category.category}</h3>
              <div className="technology-tags">
                {category.technologies.map((tech, i) => (
                  <span key={i} className="technology-tag">{tech}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Technologies;

