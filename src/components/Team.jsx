const Team = () => {
  const teamMembers = [
    {
      name: 'Alex Johnson',
      role: 'Full Stack Developer',
      skills: 'React, Node.js, Python',
      expertise: 'Web & API Development',
      description: '10+ years of experience building scalable web applications'
    },
    {
      name: 'Sarah Chen',
      role: 'Mobile App Developer',
      skills: 'React Native, Flutter, Swift',
      expertise: 'iOS & Android Development',
      description: 'Specialized in cross-platform mobile solutions'
    },
    {
      name: 'Michael Rodriguez',
      role: 'Backend Architect',
      skills: '.NET, Java, PostgreSQL',
      expertise: 'System Architecture & DevOps',
      description: 'Expert in designing robust backend systems'
    },
    {
      name: 'Emily Davis',
      role: 'UI/UX Designer',
      skills: 'Figma, Adobe XD, Prototyping',
      expertise: 'User Experience Design',
      description: 'Creating intuitive and beautiful user interfaces'
    }
  ];

  return (
    <section id="team" className="team section">
      <div className="container">
        <div className="section-header">
          <h2>Meet Our Remote Team</h2>
          <p className="section-subtitle">Meet our talented remote team members</p>
        </div>
        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div key={index} className="team-card">
              <div className="team-avatar">
                <div className="avatar-placeholder">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
              </div>
              <h3>{member.name}</h3>
              <p className="team-role">{member.role}</p>
              <p className="team-skills"><strong>Skills:</strong> {member.skills}</p>
              <p className="team-expertise"><strong>Expertise:</strong> {member.expertise}</p>
              <p className="team-description">{member.description}</p>
            </div>
          ))}
        </div>
       
      </div>
    </section>
  );
};

export default Team;

