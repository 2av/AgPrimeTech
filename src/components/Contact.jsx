import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    project: ''
  });
  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Create submission data with timestamp
    const submissionData = {
      ...formData,
      timestamp: new Date().toISOString(),
      id: Date.now()
    };

    // Get existing submissions from localStorage
    const existingSubmissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
    existingSubmissions.push(submissionData);
    
    // Prepare all submissions data in JSON format matching src/data/contacts.json structure
    const contactsData = {
      totalSubmissions: existingSubmissions.length,
      lastUpdated: new Date().toISOString(),
      submissions: existingSubmissions
    };
    
    // Save to localStorage in JSON format (matching contacts.json structure)
    localStorage.setItem('contactSubmissions', JSON.stringify(existingSubmissions));
    localStorage.setItem('contactsData', JSON.stringify(contactsData));
    
    // Log the JSON data to console for verification
    console.log('Form submission saved:', JSON.stringify(contactsData, null, 2));
    console.log('Data structure matches src/data/contacts.json format');
    console.log('Access data via: localStorage.getItem("contactsData")');

    // Show confirmation popup
    setShowPopup(true);
    
    // Reset form
    setFormData({ name: '', email: '', phone: '', project: '' });
  };

  const closePopup = () => {
    setShowPopup(false);
  };

  return (
    <>
      {showPopup && (
        <div className="popup-overlay" onClick={closePopup}>
          <div className="popup-content" onClick={(e) => e.stopPropagation()}>
            <div className="popup-header">
              <div className="popup-icon">✓</div>
              <h3>Thank You!</h3>
            </div>
            <div className="popup-body">
              <p>Your message has been submitted successfully.</p>
              <p>We will get back to you soon!</p>
              <p className="popup-note">Your submission has been saved in JSON format.</p>
            </div>
            <button className="btn btn-primary" onClick={closePopup}>
              Close
            </button>
          </div>
        </div>
      )}
      <section id="contact" className="contact section">
        <div className="container">
          <div className="section-header">
            <h2>Get In Touch</h2>
            <p className="section-subtitle">Include contact form and information</p>
          </div>
          <div className="contact-content">
            <div className="contact-form-wrapper">
              <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone (optional)</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="project">Project Requirements *</label>
                <textarea
                  id="project"
                  name="project"
                  rows="5"
                  value={formData.project}
                  onChange={handleChange}
                  required
                  placeholder="Tell us about your project..."
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary">
                Send Message
              </button>
            </form>
          </div>
          <div className="contact-info">
            <h3>Contact Info</h3>
            <div className="info-item">
              <span className="info-icon">📧</span>
              <a href="mailto:info@agprimetech.com">info@agprimetech.com</a>
            </div>
            <div className="info-item">
              <span className="info-icon">📱</span>
              <a href="tel:+918127196328">+91 8127196328</a>
            </div>
            
            <div className="social-links">
              <a href="#" className="social-link" aria-label="Twitter">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
                </svg>
              </a>
              <a href="#" className="social-link" aria-label="YouTube">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
              <a href="#" className="social-link" aria-label="LinkedIn">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;

