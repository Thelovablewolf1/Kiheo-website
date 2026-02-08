import React from 'react';
import { ArrowRight, LucideIcon } from 'lucide-react';

const ServiceCard = ({ icon: Icon, title, description, features, color }) => {
  const colors = {
    primary: 'var(--medium-brown)',
    secondary: 'var(--dark-brown)',
    accent: 'var(--light-brown)',
    neutral: 'var(--earth-brown)'
  };

  const cardColor = colors[color] || colors.primary;

  return (
    <div className="service-card" style={{ '--card-color': cardColor }}>
      <div className="card-header">
        <div className="icon-wrapper">
          <Icon size={32} />
        </div>
        <div className="card-number">
          <span></span>
        </div>
      </div>
      
      <h3>{title}</h3>
      <p>{description}</p>
      
      {features && (
        <ul className="service-features">
          {features.map((feature, index) => (
            <li key={index}>
              <div className="feature-marker"></div>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      )}
      
      <a href="#" className="card-link">
        <span>Learn More</span>
        <ArrowRight size={18} />
      </a>
      
      <div className="card-decoration"></div>

      <style jsx>{`
        .service-card {
          background: var(--white);
          padding: 40px;
          border-radius: 24px;
          box-shadow: 0 10px 40px var(--shadow);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          height: 100%;
          position: relative;
          overflow: hidden;
          border: 1px solid rgba(212, 200, 174, 0.3);
        }
        
        .service-card:hover {
          transform: translateY(-10px) scale(1.02);
          box-shadow: 0 20px 60px var(--shadow-hover);
        }
        
        .service-card:hover .card-decoration {
          transform: translateX(0);
        }
        
        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 25px;
        }
        
        .icon-wrapper {
          width: 70px;
          height: 70px;
          background: linear-gradient(135deg, var(--card-color), var(--card-color));
          background-blend-mode: multiply;
          border-radius: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--white);
          position: relative;
          overflow: hidden;
        }
        
        .icon-wrapper::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: linear-gradient(
            45deg,
            transparent,
            rgba(255, 255, 255, 0.1),
            transparent
          );
          transform: rotate(45deg);
          transition: transform 0.6s ease;
        }
        
        .service-card:hover .icon-wrapper::before {
          transform: rotate(45deg) translate(50%, 50%);
        }
        
        .card-number {
          font-size: 4rem;
          font-weight: 800;
          color: var(--card-color);
          opacity: 0.1;
          line-height: 1;
        }
        
        .service-card h3 {
          font-size: 1.8rem;
          margin-bottom: 15px;
          color: var(--dark-brown);
          position: relative;
          padding-bottom: 15px;
        }
        
        .service-card h3::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 40px;
          height: 3px;
          background: linear-gradient(90deg, var(--card-color), transparent);
          border-radius: 2px;
        }
        
        .service-card p {
          color: var(--text-medium);
          margin-bottom: 25px;
          line-height: 1.7;
          font-size: 1.05rem;
        }
        
        .service-features {
          list-style: none;
          margin: 30px 0;
        }
        
        .service-features li {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 0;
          border-bottom: 1px solid rgba(212, 200, 174, 0.3);
        }
        
        .service-features li:last-child {
          border-bottom: none;
        }
        
        .feature-marker {
          width: 8px;
          height: 8px;
          background-color: var(--card-color);
          border-radius: 50%;
          flex-shrink: 0;
        }
        
        .service-features span {
          color: var(--text-dark);
          font-size: 0.95rem;
        }
        
        .card-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--medium-brown); // Changed from var(--card-color)
  text-decoration: none;
  font-weight: 600;
  font-size: 0.95rem;
  transition: gap 0.3s ease;
}
        
        .card-link:hover {
  gap: 12px;
  color: var(--chocolate-brown);
}
        
        .card-decoration {
          position: absolute;
          top: 0;
          right: 0;
          width: 100px;
          height: 100px;
          background: linear-gradient(135deg, var(--card-color), transparent);
          border-bottom-left-radius: 100%;
          transform: translateX(50px) translateY(-50px);
          transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
          opacity: 0.05;
          pointer-events: none;
        }
        
        @media (max-width: 768px) {
          .service-card {
            padding: 30px;
          }
          
          .icon-wrapper {
            width: 60px;
            height: 60px;
          }
          
          .service-card h3 {
            font-size: 1.5rem;
          }
        }
      `}</style>
    </div>
  );
};

export default ServiceCard;