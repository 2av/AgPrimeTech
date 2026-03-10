import companyLogo from '../assets/company-logo.png';

const Logo = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="logo" onClick={scrollToTop} style={{ cursor: 'pointer' }}>
      <img src={companyLogo} alt="AG Prime Tech" className="logo-image" />
    </div>
  );
};

export default Logo;

