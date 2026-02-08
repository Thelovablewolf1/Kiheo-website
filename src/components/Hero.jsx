import React from 'react';
import { ArrowRight, Sparkles, Target, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="hero-section bg-pattern">
      <div className="container">
        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles size={16} />
            <span>Creative Excellence Since 2018</span>
          </div>
          
          <h1 className="hero-title">
            <span className="hero-line">Transform Ideas</span>
            <span className="hero-line">Into Digital</span>
            <span className="hero-line">
              <span className="hero-highlight">Masterpieces</span>
              <Zap className="hero-zap" />
            </span>
          </h1>
          
          <p className="hero-subtitle">
            We blend <strong>artistry</strong> with <strong>technology</strong> to create 
            unforgettable digital experiences that drive growth and captivate audiences.
          </p>
          
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-icon">
                <Target size={24} />
              </div>
              <div className="stat-content">
                <h3>150+</h3>
                <p>Projects Delivered</p>
              </div>
            </div>
            
            <div className="stat-divider"></div>
            
            <div className="stat-item">
              <div className="stat-icon">
                <Sparkles size={24} />
              </div>
              <div className="stat-content">
                <h3>98%</h3>
                <p>Client Satisfaction</p>
              </div>
            </div>
          </div>
          
          <div className="hero-actions">
            <Link to="/portfolio" className="btn">
              Explore Our Work
              <ArrowRight size={20} />
            </Link>
            <Link to="/contact" className="btn btn-outline-dark">
              <div className="play-icon">
                <div className="play-triangle"></div>
              </div>
              Watch Our Story
            </Link>
          </div>
        </div>
        
        <div className="hero-visual">
          <div className="floating-shape shape-1"></div>
          <div className="floating-shape shape-2"></div>
          <div className="floating-shape shape-3"></div>
          <div className="hero-image-placeholder">
            <div className="image-grid">
              <div className="grid-item"></div>
              <div className="grid-item"></div>
              <div className="grid-item"></div>
              <div className="grid-item"></div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero-section {
          min-height: 100vh;
          display: flex;
          align-items: center;
          position: relative;
          overflow: hidden;
          background: linear-gradient(135deg, var(--primary-cream) 0%, var(--secondary-cream) 100%);
          padding: 120px 0 80px;
        }
        
        .hero-content {
          position: relative;
          z-index: 2;
          max-width: 800px;
        }
        
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          background: rgba(192, 108, 82, 0.1);
          border-radius: 50px;
          color: var(--medium-brown);
          font-weight: 600;
          font-size: 0.9rem;
          margin-bottom: 40px;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(192, 108, 82, 0.2);
        }
        
        .hero-title {
          font-size: 4.5rem;
          line-height: 1.1;
          margin-bottom: 30px;
          color: var(--dark-brown);
        }
        
        .hero-line {
          display: block;
        }
        
        .hero-highlight {
          position: relative;
          display: inline-block;
          color: var(--medium-brown);
        }
        
        .hero-highlight::after {
          content: '';
          position: absolute;
          bottom: 5px;
          left: 0;
          right: 0;
          height: 12px;
          background: linear-gradient(90deg, rgba(192, 108, 82, 0.2), transparent);
          z-index: -1;
          border-radius: 6px;
        }
        
        .hero-zap {
          display: inline-block;
          margin-left: 15px;
          color: var(--accent-gold);
          animation: float 3s ease-in-out infinite;
        }
        
        .hero-subtitle {
          font-size: 1.3rem;
          color: var(--text-medium);
          margin-bottom: 50px;
          line-height: 1.8;
          max-width: 600px;
        }
        
        .hero-subtitle strong {
          color: var(--dark-brown);
          font-weight: 600;
        }
        
        .hero-stats {
          display: flex;
          align-items: center;
          gap: 40px;
          margin-bottom: 50px;
          padding: 30px;
          background: var(--white);
          border-radius: 20px;
          box-shadow: 0 10px 40px var(--shadow);
          border: 1px solid rgba(212, 200, 174, 0.3);
        }
        
        .stat-item {
          display: flex;
          align-items: center;
          gap: 15px;
        }
        
        .stat-icon {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, var(--medium-brown), var(--chocolate-brown));
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--pure-white); /* Change icon color to white */
}
        
        .stat-content h3 {
          font-size: 2.2rem;
          color: var(--dark-brown);
          margin-bottom: 5px;
          line-height: 1;
        }
        
        .stat-content p {
          color: var(--text-light);
          font-size: 0.9rem;
        }
        
        .stat-divider {
          width: 1px;
          height: 50px;
          background: linear-gradient(to bottom, transparent, var(--sand), transparent);
        }
        
        .hero-actions {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
        }
        
        .play-icon {
          width: 24px;
          height: 24px;
          background: var(--medium-brown);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }
        
        .play-triangle {
          width: 0;
          height: 0;
          border-top: 6px solid transparent;
          border-bottom: 6px solid transparent;
          border-left: 10px solid var(--white);
          margin-left: 2px;
        }
        
        .hero-visual {
          position: absolute;
          top: 50%;
          right: 0;
          transform: translateY(-50%);
          width: 50%;
          height: 80%;
          pointer-events: none;
        }
        
        .floating-shape {
          position: absolute;
          border-radius: 20px;
          background: linear-gradient(135deg, var(--medium-brown), var(--accent-copper));
          opacity: 0.1;
          animation: float 6s ease-in-out infinite;
        }
        
        .shape-1 {
          width: 300px;
          height: 300px;
          top: 10%;
          right: 10%;
          animation-delay: 0s;
        }
        
        .shape-2 {
          width: 200px;
          height: 200px;
          bottom: 20%;
          right: 25%;
          background: linear-gradient(135deg, var(--light-brown),var(--coffee-brown));
          animation-delay: -2s;
        }
        
        .shape-3 {
          width: 150px;
          height: 150px;
          top: 40%;
          right: 5%;
          background: linear-gradient(135deg, var(--earth-brown), var(--sand));
          animation-delay: -4s;
        }
        
        .hero-image-placeholder {
          position: absolute;
          top: 50%;
          right: 10%;
          transform: translateY(-50%);
          width: 400px;
          height: 500px;
          background: var(--white);
          border-radius: 30px;
          box-shadow: 0 30px 60px var(--shadow-hover);
          overflow: hidden;
          border: 2px solid rgba(192, 108, 82, 0.1);
        }
        
        .image-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2px;
          height: 100%;
        }
        
        .grid-item {
          background: linear-gradient(135deg, var(--secondary-cream), var(--sand));
          border-radius: 5px;
        }
        
        .grid-item:nth-child(1) {
          background: linear-gradient(135deg, var(--medium-brown), var(--accent-copper));
          opacity: 0.8;
        }
        
        .grid-item:nth-child(2) {
          background: linear-gradient(135deg, var(--dark-brown),var(--coffee-brown));
          opacity: 0.8;
        }
        
        .grid-item:nth-child(3) {
          background: linear-gradient(135deg, var(--light-brown),var(--coffee-brown));
          opacity: 0.8;
        }
        
        .grid-item:nth-child(4) {
          background: linear-gradient(135deg, var(--earth-brown), var(--sand));
          opacity: 0.8;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        
        @media (max-width: 1200px) {
          .hero-title {
            font-size: 3.8rem;
          }
          
          .hero-visual {
            width: 40%;
          }
          
          .hero-image-placeholder {
            width: 350px;
            height: 450px;
          }
        }
        
        @media (max-width: 992px) {
          .hero-section {
            padding: 100px 0 60px;
            text-align: center;
          }
          
          .hero-title {
            font-size: 3.2rem;
          }
          
          .hero-visual {
            display: none;
          }
          
          .hero-stats {
            justify-content: center;
          }
          
          .hero-actions {
            justify-content: center;
          }
        }
        
        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.5rem;
          }
          
          .hero-subtitle {
            font-size: 1.1rem;
          }
          
          .hero-stats {
            flex-direction: column;
            gap: 30px;
            padding: 25px;
          }
          
          .stat-divider {
            width: 100%;
            height: 1px;
            background: linear-gradient(to right, transparent, var(--sand), transparent);
          }
        }
        
        @media (max-width: 480px) {
          .hero-title {
            font-size: 2rem;
          }
          
          .hero-badge {
            font-size: 0.8rem;
            padding: 8px 16px;
          }
          
          .hero-actions {
            flex-direction: column;
            align-items: center;
          }
          
          .hero-actions .btn {
            width: 100%;
            max-width: 300px;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;