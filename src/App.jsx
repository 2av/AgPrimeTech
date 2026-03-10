import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
// import Technologies from './components/Technologies';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PrivacyPolicy from './components/PrivacyPolicy';
import Disclaimer from './components/Disclaimer';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    // Check URL hash for page navigation
    const hash = window.location.hash;
    if (hash === '#privacy') {
      setCurrentPage('privacy');
    } else if (hash === '#disclaimer') {
      setCurrentPage('disclaimer');
    } else {
      setCurrentPage('home');
    }

    // Listen for hash changes
    const handleHashChange = () => {
      const newHash = window.location.hash;
      if (newHash === '#privacy') {
        setCurrentPage('privacy');
      } else if (newHash === '#disclaimer') {
        setCurrentPage('disclaimer');
      } else {
        setCurrentPage('home');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleBackToHome = () => {
    window.location.hash = '';
    setCurrentPage('home');
  };

  if (currentPage === 'privacy') {
    return (
      <div className="App">
        <Header />
        <PrivacyPolicy onClose={handleBackToHome} />
        <Footer />
      </div>
    );
  }

  if (currentPage === 'disclaimer') {
    return (
      <div className="App">
        <Header />
        <Disclaimer onClose={handleBackToHome} />
        <Footer />
      </div>
    );
  }

  return (
    <div className="App">
      <Header />
      <Hero />
      <About />
      <Services />
      {/* <Technologies /> */}
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
