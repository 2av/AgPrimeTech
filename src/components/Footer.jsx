const Footer = () => {
  const handleLinkClick = (e, hash) => {
    e.preventDefault();
    window.location.hash = hash;
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <p className="footer-copyright">
              © 2026 AG Prime Tech. All rights reserved.
            </p>
          </div>
          <div className="footer-links">
            <a href="#privacy" onClick={(e) => handleLinkClick(e, '#privacy')}>Privacy Policy</a>
            <span className="separator">|</span>
            <a href="#disclaimer" onClick={(e) => handleLinkClick(e, '#disclaimer')}>Disclaimer</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

