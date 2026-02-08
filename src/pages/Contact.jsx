import React from 'react';
import ContactForm from '../components/ContactForm';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact = () => {
  const contactDetails = [
    {
      icon: MapPin,
      title: 'Our Location',
      details: ['123 Business Street', 'Gaborone', 'Botswana']
    },
    {
      icon: Phone,
      title: 'Phone Number',
      details: ['+267 3 1234 5678', '+267 400 123 456']
    },
    {
      icon: Mail,
      title: 'Email Address',
      details: ['hello@kiheo.com', 'support@kiheo.com']
    },
    {
      icon: Clock,
      title: 'Working Hours',
      details: ['Monday - Friday: 9am - 6pm', 'Saturday: 10am - 4pm', 'Sunday: Closed']
    }
  ];

  const socialLinks = [
    { platform: 'Facebook', url: '#', icon: 'Facebook' },
    { platform: 'Twitter', url: '#', icon: 'Twitter' },
    { platform: 'Instagram', url: '#', icon: 'Instagram' },
    { platform: 'LinkedIn', url: '#', icon: 'Linkedin' }
  ];

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1>Get in Touch</h1>
            <p className="hero-subtitle">
              Have a project in mind? We'd love to hear from you. Let's create something amazing together.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section contact-section">
        <div className="container">
          <div className="contact-content">
            {/* Contact Form */}
            <div className="contact-form-section">
              <h2>Send us a Message</h2>
              <p>Fill out the form below and we'll get back to you within 24 hours.</p>
              <ContactForm />
            </div>

            {/* Contact Details */}
            <div className="contact-details-section">
              <h2>Contact Information</h2>
              <p>Feel free to reach out through any of these channels</p>
              
              <div className="contact-details">
                {contactDetails.map((detail, index) => (
                  <div key={index} className="contact-detail">
                    <div className="detail-icon">
                      <detail.icon size={24} />
                    </div>
                    <div className="detail-content">
                      <h3>{detail.title}</h3>
                      {detail.details.map((item, idx) => (
                        <p key={idx}>{item}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Media */}
              <div className="social-media-section">
                <h3>Follow Us</h3>
                <div className="social-links">
                  {socialLinks.map((social, index) => (
                    <a 
                      key={index}
                      href={social.url}
                      className="social-link"
                      aria-label={`Follow us on ${social.platform}`}
                    >
                      {social.platform}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="container">
          <div className="map-placeholder">
            <div className="map-content">
              <h3>Our Location</h3>
              <p>Visit our studio in Gaborone</p>
              <div className="map-iframe">
                {/* embed Google Maps here */}
                <div className="map-fallback">
                  <MapPin size={48} />
                  <p>Map integration appears here</p>
                  <small>Google Maps integration</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section faq-section">
        <div className="container">
          <div className="section-title">
            <h2>Frequently Asked Questions</h2>
            <p>Quick answers to common questions</p>
          </div>
          <div className="faq-grid">
            <div className="faq-item">
              <h3>What is your typical project timeline?</h3>
              <p>Project timelines vary based on scope and complexity. Generally, small websites take 4-6 weeks, while larger projects may take 8-12 weeks. We provide detailed timelines during our initial consultation.</p>
            </div>
            <div className="faq-item">
              <h3>Do you offer ongoing support?</h3>
              <p>Yes, we offer various support packages including maintenance, updates, and ongoing optimization. We believe in building long-term partnerships with our clients.</p>
            </div>
            <div className="faq-item">
              <h3>What is your pricing structure?</h3>
              <p>We provide custom quotes based on project requirements. Our pricing is transparent and includes all aspects of the project. We offer both fixed-price and retainer models.</p>
            </div>
            <div className="faq-item">
              <h3>Can you work with remote clients?</h3>
              <p>Absolutely! We work with clients worldwide using modern collaboration tools. Distance is no barrier to creating great work together.</p>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .contact-page .hero-section {
          background: linear-gradient(135deg, var(--beige) 0%, var(--white) 100%);
          padding: 100px 0;
          text-align: center;
        }
        
        .contact-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
        }
        
        .contact-form-section h2,
        .contact-details-section h2 {
          font-size: 2rem;
          margin-bottom: 15px;
          color: var(--olive-dark);
        }
        
        .contact-form-section p,
        .contact-details-section p {
          color: var(--text-light);
          margin-bottom: 30px;
          line-height: 1.6;
        }
        
        .contact-details {
          margin-bottom: 40px;
        }
        
        .contact-detail {
          display: flex;
          gap: 20px;
          margin-bottom: 30px;
          padding: 20px;
          background: var(--white);
          border-radius: 8px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.05);
          transition: all 0.3s ease;
        }
        
        .contact-detail:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(0,0,0,0.1);
        }
        
        .detail-icon {
          width: 50px;
          height: 50px;
          background-color: var(--beige);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--olive);
          flex-shrink: 0;
        }
        
        .detail-content h3 {
          font-size: 1.2rem;
          margin-bottom: 10px;
          color: var(--olive-dark);
        }
        
        .detail-content p {
          margin: 0;
          color: var(--text-light);
          line-height: 1.6;
        }
        
        .social-media-section {
          padding: 30px;
          background: var(--white);
          border-radius: 8px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.05);
        }
        
        .social-media-section h3 {
          font-size: 1.5rem;
          margin-bottom: 20px;
          color: var(--olive-dark);
        }
        
        .social-links {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
        
        .social-link {
          padding: 10px 20px;
          background-color: var(--beige);
          color: var(--olive);
          text-decoration: none;
          border-radius: 4px;
          font-weight: 500;
          transition: all 0.3s ease;
        }
        
        .social-link:hover {
          background-color: var(--olive);
          color: var(--white);
        }
        
        .map-section {
          padding: 80px 0;
          background-color: var(--beige-light);
        }
        
        .map-placeholder {
          background: var(--white);
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 4px 6px rgba(0,0,0,0.05);
        }
        
        .map-content {
          padding: 40px;
          text-align: center;
        }
        
        .map-content h3 {
          font-size: 2rem;
          margin-bottom: 15px;
          color: var(--olive-dark);
        }
        
        .map-content p {
          color: var(--text-light);
          margin-bottom: 30px;
        }
        
        .map-iframe {
          height: 300px;
          background: linear-gradient(135deg, var(--beige) 0%, var(--white) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 4px;
          overflow: hidden;
        }
        
        .map-fallback {
          text-align: center;
          color: var(--olive);
        }
        
        .map-fallback p {
          margin: 15px 0 5px;
          color: var(--olive-dark);
        }
        
        .map-fallback small {
          color: var(--text-light);
          font-size: 0.9rem;
        }
        
        .faq-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
        }
        
        .faq-item {
          background: var(--white);
          padding: 30px;
          border-radius: 8px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.05);
        }
        
        .faq-item h3 {
          font-size: 1.3rem;
          margin-bottom: 15px;
          color: var(--olive-dark);
        }
        
        .faq-item p {
          color: var(--text-light);
          line-height: 1.6;
        }
        
        @media (max-width: 992px) {
          .contact-content {
            gap: 40px;
          }
        }
        
        @media (max-width: 768px) {
          .contact-content {
            grid-template-columns: 1fr;
          }
          
          .faq-grid {
            grid-template-columns: 1fr;
          }
          
          .map-content {
            padding: 30px 20px;
          }
          
          .map-content h3 {
            font-size: 1.8rem;
          }
          
          .map-iframe {
            height: 250px;
          }
          
          .contact-form-section h2,
          .contact-details-section h2 {
            font-size: 1.8rem;
          }
        }
        
        @media (max-width: 480px) {
          .social-links {
            flex-direction: column;
          }
          
          .social-link {
            text-align: center;
          }
          
          .contact-detail {
            flex-direction: column;
            text-align: center;
            padding: 25px 20px;
          }
          
          .detail-icon {
            margin: 0 auto;
          }
          
          .map-content h3 {
            font-size: 1.6rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Contact;