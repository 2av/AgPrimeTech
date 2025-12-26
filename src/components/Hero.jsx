const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1>IT Services for Your Business</h1>
            <p>
              AG Prime Tech is an IT service provider with a remote team, 
              offering flexible and cost-effective solutions for your digital needs. 
              We specialize in web development, mobile apps, backend services, and more. 
              No physical office location—we work entirely remotely to bring you the best talent.
            </p>
            <div className="hero-buttons">
              <button className="btn btn-primary" onClick={() => scrollToSection('contact')}>
                Request a Quote
              </button>
              <button className="btn btn-secondary" onClick={() => scrollToSection('contact')}>
                Contact Us
              </button>
            </div>
          
          </div>
          <div className="hero-visual">
            <div className="hero-placeholder">
              <div className="floating-card card-1">
                <div className="card-icon">💻</div>
                <div className="card-text">Web Development</div>
              </div>
              <div className="floating-card card-2">
                <div className="card-icon">📱</div>
                <div className="card-text">Mobile Apps</div>
              </div>
              <div className="floating-card card-3">
                <div className="card-icon">⚙️</div>
                <div className="card-text">Backend Services</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

