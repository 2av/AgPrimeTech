import { useState } from 'react';
import Logo from './Logo';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="header">
      <div className="container">
        <nav className="navbar">
          <Logo />
          <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            <a href="#about" onClick={() => scrollToSection('about')}>About Us</a>
            <a href="#services" onClick={() => scrollToSection('services')}>Services</a>
            {/* <a href="#technologies" onClick={() => scrollToSection('technologies')}>Technologies</a> */}
            <a href="#products" onClick={() => scrollToSection('products')}>Products</a>
            <a href="#contact" onClick={() => scrollToSection('contact')}>Contact</a>
            <button className="btn btn-primary" onClick={() => scrollToSection('contact')}>
              Request a Quote
            </button>
          </div>
          <button 
            className="menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;

