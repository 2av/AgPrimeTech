import companyLogo from '../assets/company-logo.png';

const Logo = () => {
  return (
    <div className="logo">
      <img src={companyLogo} alt="AG Prime Tech" className="logo-image" />
    </div>
  );
};

export default Logo;

