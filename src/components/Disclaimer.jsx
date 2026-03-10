import { useEffect } from 'react';

const Disclaimer = ({ onClose }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <section className="policy-page section">
      <div className="container">
        <div className="policy-content">
          <button className="back-button" onClick={onClose}>
            ← Back to Home
          </button>
          <h1>Disclaimer</h1>
          <p className="last-updated">Last Updated: {new Date().toLocaleDateString()}</p>

          <div className="policy-section">
            <h2>1. General Information</h2>
            <p>
              The information contained on this website (the "Service") is for general information purposes only. 
              AG Prime Tech assumes no responsibility for errors or omissions in the contents of the Service.
            </p>
          </div>

          <div className="policy-section">
            <h2>2. No Warranty</h2>
            <p>
              In no event shall AG Prime Tech be liable for any special, direct, indirect, consequential, or 
              incidental damages or any damages whatsoever, whether in an action of contract, negligence, or other 
              tort, arising out of or in connection with the use of the Service or the contents of the Service. 
              AG Prime Tech reserves the right to make additions, deletions, or modifications to the contents of 
              the Service at any time without prior notice.
            </p>
          </div>

          <div className="policy-section">
            <h2>3. External Links</h2>
            <p>
              The Service may contain links to external websites that are not provided or maintained by or in any 
              way affiliated with AG Prime Tech. Please note that AG Prime Tech does not guarantee the accuracy, 
              relevance, timeliness, or completeness of any information on these external websites.
            </p>
          </div>

          <div className="policy-section">
            <h2>4. Professional Advice</h2>
            <p>
              The information provided on this website does not constitute professional advice. While we strive 
              to provide accurate and up-to-date information, you should not rely solely on the information 
              provided on this website. For specific advice tailored to your situation, please consult with a 
              qualified professional.
            </p>
          </div>

          <div className="policy-section">
            <h2>5. Service Availability</h2>
            <p>
              AG Prime Tech does not warrant that the Service will be available at all times or that access to 
              the Service will be uninterrupted, timely, secure, or error-free. We reserve the right to modify, 
              suspend, or discontinue the Service at any time without notice.
            </p>
          </div>

          <div className="policy-section">
            <h2>6. Technology and Tools</h2>
            <p>
              The technologies, tools, and services mentioned on this website are subject to change. AG Prime Tech 
              does not guarantee the availability, compatibility, or performance of any specific technology, tool, 
              or service. Actual results may vary based on individual circumstances and requirements.
            </p>
          </div>

          <div className="policy-section">
            <h2>7. Project Outcomes</h2>
            <p>
              While we strive to deliver high-quality services, AG Prime Tech does not guarantee specific outcomes 
              or results for any project. Project success depends on various factors including client requirements, 
              timelines, budgets, and external circumstances beyond our control.
            </p>
          </div>

          <div className="policy-section">
            <h2>8. Third-Party Services</h2>
            <p>
              Our services may integrate with or rely on third-party services, platforms, or tools. AG Prime Tech 
              is not responsible for the availability, functionality, or terms of service of any third-party 
              services. Use of third-party services is subject to their respective terms and conditions.
            </p>
          </div>

          <div className="policy-section">
            <h2>9. Intellectual Property</h2>
            <p>
              All content, logos, trademarks, and intellectual property displayed on this website are the property of 
              AG Prime Tech or their respective owners. Unauthorized use, reproduction, or distribution of any 
              content from this website is prohibited.
            </p>
          </div>

          <div className="policy-section">
            <h2>10. Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by applicable law, AG Prime Tech shall not be liable for any indirect, 
              incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether 
              incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses resulting 
              from your use of the Service.
            </p>
          </div>

          <div className="policy-section">
            <h2>11. Jurisdiction</h2>
            <p>
              This Disclaimer shall be governed by and construed in accordance with applicable laws. Any disputes 
              arising from or related to this Disclaimer or the use of the Service shall be subject to the exclusive 
              jurisdiction of the courts in the applicable jurisdiction.
            </p>
          </div>

          <div className="policy-section">
            <h2>12. Contact Information</h2>
            <p>If you have any questions about this Disclaimer, please contact us:</p>
            <ul>
              <li>Email: info@agprimetech.com</li>
              <li>Phone: +91 8127196328</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Disclaimer;
