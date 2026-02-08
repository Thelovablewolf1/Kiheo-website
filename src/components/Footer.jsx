import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    { icon: Facebook, url: '#', label: 'Facebook' },
    { icon: Twitter, url: '#', label: 'Twitter' },
    { icon: Instagram, url: '#', label: 'Instagram' },
    { icon: Linkedin, url: '#', label: 'LinkedIn' }
  ];

  const footerLinks = [
    { title: 'Quick Links', links: ['Home', 'About Us', 'Services', 'Portfolio', 'Contact'] },
    { title: 'Services', links: ['Web Design', 'Branding', 'Digital Marketing', 'Consulting'] },
    { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'] }
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-newsletter">
          <h3>Stay Inspired</h3>
          <p>Subscribe to our newsletter for creative insights and updates</p>
          <form className="newsletter-form">
            <input 
              type="email" 
              placeholder="Your email address" 
              required 
            />
            <button type="submit" className="btn">
              Subscribe
            </button>
          </form>
        </div>

        <div className="footer-content">
          <div className="footer-brand">
            <h3>Kiheo.com</h3>
            <p>Creating meaningful digital experiences that drive business growth and customer engagement.</p>
            <div className="social-links">
              {socialLinks.map((social) => (
                <a 
                  key={social.label}
                  href={social.url}
                  aria-label={social.label}
                  className="social-link"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {footerLinks.map((section) => (
            <div key={section.title} className="footer-section">
              <h4>{section.title}</h4>
              <ul>
                {section.links.map((link) => (
                  <li key={link}>
                    <Link to={`/${link.toLowerCase().replace(/\s+/g, '-')}`}>
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Kiheo.com. All rights reserved.</p>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: linear-gradient(135deg, var(--dark-brown) 0%, var(--chocolate-brown) 100%);
          color: var(--pure-white);
          padding: 80px 0 40px;
          margin-top: auto;
          position: relative;
          overflow: hidden;
        }

        .footer::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(90deg, var(--medium-brown), var(--accent-copper));
        }

        .footer-newsletter {
          background: rgba(255, 255, 255, 0.15);
          padding: 40px;
          border-radius: 20px;
          margin-bottom: 60px;
          text-align: center;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .footer-newsletter h3 {
          font-size: 1.8rem;
          margin-bottom: 15px;
          color: var(--pure-white);
        }

        .footer-newsletter p {
          color: var(--light-beige);
          margin-bottom: 25px;
        }

        .newsletter-form {
          display: flex;
          gap: 15px;
          max-width: 500px;
          margin: 0 auto;
        }

        .newsletter-form input {
          flex: 1;
          padding: 16px 24px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          background: rgba(255, 255, 255, 0.15);
          border-radius: 50px;
          color: var(--pure-white);
          font-size: 1rem;
          transition: all 0.3s ease;
        }

        .newsletter-form input:focus {
          outline: none;
          border-color: var(--pure-white);
          background: rgba(255, 255, 255, 0.2);
        }

        .newsletter-form input::placeholder {
          color: rgba(255, 255, 255, 0.7);
        }

        .newsletter-form .btn {
          padding: 16px 32px;
          background: var(--pure-white);
          color: var(--dark-brown);
          border: none;
        }

        .newsletter-form .btn:hover {
          background: var(--light-beige);
          color: var(--dark-brown);
        }
        
        .footer-content {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 40px;
          margin-bottom: 40px;
        }
        
        .footer-brand h3 {
          font-size: 1.8rem;
          margin-bottom: 20px;
          color: var(--pure-white);
        }
        
        .footer-brand p {
          color: var(--light-beige);
          margin-bottom: 20px;
          line-height: 1.8;
        }
        
        .social-links {
          display: flex;
          gap: 15px;
        }
        
        .social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          background-color: rgba(255, 255, 255, 0.15);
          border-radius: 50%;
          transition: all 0.3s ease;
          color: var(--pure-white);
        }
        
        .social-link:hover {
          background-color: rgba(255, 255, 255, 0.3);
          transform: translateY(-3px);
        }
        
        .footer-section h4 {
          font-size: 1.2rem;
          margin-bottom: 20px;
          color: var(--pure-white);
        }
        
        .footer-section ul {
          list-style: none;
        }
        
        .footer-section li {
          margin-bottom: 10px;
        }
        
        .footer-section a {
          color: var(--warm-beige);
          text-decoration: none;
          transition: color 0.3s ease;
        }
        
        .footer-section a:hover {
          color: var(--pure-white);
          padding-left: 5px;
        }
        
        .footer-bottom {
          padding-top: 30px;
          border-top: 1px solid rgba(255, 255, 255, 0.2);
          text-align: center;
          color: var(--light-beige);
        }
        
        @media (max-width: 768px) {
          .footer-content {
            grid-template-columns: 1fr;
            gap: 30px;
          }
          
          .footer {
            padding: 40px 0 20px;
          }
          
          .footer-newsletter {
            padding: 30px 20px;
            margin-bottom: 40px;
          }
          
          .newsletter-form {
            flex-direction: column;
          }
          
          .newsletter-form input,
          .newsletter-form .btn {
            width: 100%;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;