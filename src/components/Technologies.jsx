const Technologies = () => {
  const technologyCategories = [
    {
      category: 'Frontend',
      technologies: ['React', 'Next.js', 'Vue.js', 'Angular', 'HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'Bootstrap']
    },
    {
      category: 'Backend',
      technologies: ['Node.js', 'Python', '.NET Core', 'Java', 'PHP', 'Express.js', 'Django', 'Flask', 'Spring Boot']
    },
    {
      category: 'Mobile',
      technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'iOS', 'Android', 'Xamarin']
    },
    {
      category: 'Database',
      technologies: ['PostgreSQL', 'MongoDB', 'MySQL', 'SQL Server', 'Firebase', 'Redis', 'Oracle']
    },
    {
      category: 'Cloud & DevOps',
      technologies: ['AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'CI/CD', 'Git', 'GitHub Actions']
    },
    {
      category: 'Design & Tools',
      technologies: ['Figma', 'Adobe XD', 'Sketch', 'Photoshop', 'Illustrator', 'Prototyping', 'UI/UX Design']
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

