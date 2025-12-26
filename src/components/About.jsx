const About = () => {
  return (
    <section id="about" className="about section">
      <div className="container">
        <div className="section-header">
          <h2>About Us</h2>
          <p className="section-subtitle">Learn more about AG Prime Tech</p>
        </div>
        <div className="about-content">
          <div className="about-text">
            <h3>Who We Are</h3>
            <p>
              AG Prime Tech is an IT service provider specializing in delivering 
              high-quality digital solutions for businesses of all sizes. We operate with 
              a distributed remote team, bringing together talented professionals from 
              around the world to work on your projects.
            </p>
            <h3>Our Mission</h3>
            <p>
              To provide flexible, cost-effective, and innovative IT solutions that help 
              businesses grow and succeed in the digital age. We believe in building 
              long-term partnerships with our clients through transparent communication 
              and exceptional service delivery.
            </p>
            <h3>Our Vision</h3>
            <p>
              To become a trusted partner for businesses seeking reliable IT 
              services, known for our expertise, flexibility, and commitment to excellence.
            </p>
           
          </div>
          <div className="about-features">
            <div className="feature-card">
              <div className="feature-icon">🌐</div>
              <h4>Remote-First</h4>
              <p>Fully distributed team working from anywhere</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h4>Cost-Effective</h4>
              <p>Flexible pricing models to fit your budget</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h4>Fast Delivery</h4>
              <p>Quick turnaround times without compromising quality</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🤝</div>
              <h4>Flexible Engagement</h4>
              <p>Hourly or project-based contracts available</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

