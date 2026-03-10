import { useRef } from 'react';

const Projects = () => {
  const products = [
    {
      title: 'Task Flow',
      icon: '📋',
      description: 'Streamlined task management solution for efficient workflow and productivity'
    },
    {
      title: 'Gas Management',
      icon: '⛽',
      description: 'Comprehensive gas management system for tracking, inventory, and operations'
    },
    {
      title: 'Car Booking',
      icon: '🚗',
      description: 'Easy-to-use car booking platform for seamless vehicle reservation and management'
    },
    {
      title: 'Ayodhyakashi Yatra',
      icon: '🕉️',
      description: 'Spiritual journey management platform for pilgrimage planning and booking'
    }
  ];

  const clients = [
    {
      name: 'Vakoseals',
      icon: '🏢',
      description: 'Trusted partner delivering quality solutions'
    },
    {
      name: 'Priyanka Gas Management',
      icon: '⛽',
      description: 'Reliable gas management services and solutions'
    },
    {
      name: 'Miniwebsite',
      icon: '🌐',
      description: 'Professional web solutions and digital presence'
    }
  ];

  const productsScrollRef = useRef(null);
  const clientsScrollRef = useRef(null);

  const scrollCarousel = (ref, direction) => {
    const container = ref.current;
    if (container) {
      const firstCard = container.querySelector('.project-card');
      if (firstCard) {
        const cardWidth = firstCard.offsetWidth;
        const gap = 30;
        const scrollAmount = (cardWidth + gap) * 3; // Scroll 3 cards at a time
        
        container.scrollBy({
          left: direction === 'left' ? -scrollAmount : scrollAmount,
          behavior: 'smooth'
        });
      }
    }
  };

  return (
    <section id="products" className="projects section">
      <div className="container">
        <div className="section-header">
          <h2>Our Products</h2>
          <p className="section-subtitle">Innovative solutions we've developed</p>
        </div>
        <div className="carousel-wrapper">
          {products.length > 3 && (
            <button 
              className="carousel-btn carousel-btn-left" 
              onClick={() => scrollCarousel(productsScrollRef, 'left')}
              aria-label="Previous products"
            >
              ‹
            </button>
          )}
          <div className="projects-grid" ref={productsScrollRef}>
            {products.map((product, index) => (
              <div key={index} className="project-card">
                <div className="project-header">
                  <div className="project-icon">
                    {product.icon}
                  </div>
                </div>
                <h3>{product.title}</h3>
                <p className="project-description">{product.description}</p>
              </div>
            ))}
          </div>
          {products.length > 3 && (
            <button 
              className="carousel-btn carousel-btn-right" 
              onClick={() => scrollCarousel(productsScrollRef, 'right')}
              aria-label="Next products"
            >
              ›
            </button>
          )}
        </div>

        <div className="section-header" style={{ marginTop: '80px' }}>
          <h2>Our Clients</h2>
          <p className="section-subtitle">Trusted partners we work with</p>
        </div>
        <div className="carousel-wrapper">
          {clients.length > 3 && (
            <button 
              className="carousel-btn carousel-btn-left" 
              onClick={() => scrollCarousel(clientsScrollRef, 'left')}
              aria-label="Previous clients"
            >
              ‹
            </button>
          )}
          <div className="projects-grid" ref={clientsScrollRef}>
            {clients.map((client, index) => (
              <div key={index} className="project-card">
                <div className="project-header">
                  <div className="project-icon">
                    {client.icon}
                  </div>
                </div>
                <h3>{client.name}</h3>
                <p className="project-description">{client.description}</p>
              </div>
            ))}
          </div>
          {clients.length > 3 && (
            <button 
              className="carousel-btn carousel-btn-right" 
              onClick={() => scrollCarousel(clientsScrollRef, 'right')}
              aria-label="Next clients"
            >
              ›
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default Projects;

