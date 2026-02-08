import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sparkles } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Contact', path: '/contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <nav className="navbar">
          <div className="logo">
            <Link to="/" className="logo-link">
              <Sparkles size={24} className="logo-sparkle" />
              <span>Kiheo</span>
              <span className="logo-dot">.</span>
            </Link>
          </div>
          
          <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            {navItems.map((item) => (
              <Link 
                key={item.name} 
                to={item.path} 
                className={`nav-link ${isActive(item.path) ? 'active' : ''}`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
                {isActive(item.path) && (
                  <span className="active-indicator"></span>
                )}
              </Link>
            ))}
            <a href="/contact" className="nav-cta btn-outline">
              Start Project
            </a>
          </div>

          <button 
            className="menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </nav>
      </div>

      <style jsx>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background: transparent;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          padding: 20px 0;
        }
        
        .header.scrolled {
          background: rgba(249, 247, 240, 0.95);
          backdrop-filter: blur(10px);
          box-shadow: 0 4px 30px rgba(60, 74, 45, 0.1);
          padding: 15px 0;
        }
        
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .logo-link {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          font-family: 'Playfair Display', serif;
          font-size: 1.8rem;
          font-weight: 700;
          color: var(--dark-brown);
          position: relative;
        }
        
        .logo-sparkle {
          color: var(--medium-brown);
          animation: sparkle 3s ease-in-out infinite;
        }
        
        .logo-dot {
          color: var(--medium-brown);
          font-weight: 800;
        }
        
        @keyframes sparkle {
          0%, 100% { opacity: 1; transform: rotate(0deg); }
          50% { opacity: 0.7; transform: rotate(15deg); }
        }
        
        .nav-links {
          display: flex;
          gap: 40px;
          align-items: center;
        }
        
        .nav-link {
          text-decoration: none;
          color: var(--text-dark);
          font-weight: 500;
          transition: color 0.3s ease;
          padding: 8px 0;
          position: relative;
          font-size: 1rem;
          letter-spacing: 0.5px;
        }
        
        .nav-link:hover {
          color: var(--medium-brown);
        }
        
        .nav-link.active {
          color: var(--medium-brown);
          font-weight: 600;
        }
        
        .active-indicator {
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 100%;
          height: 2px;
          background: linear-gradient(90deg, var(--medium-brown), var(--accent-gold));
          border-radius: 1px;
          animation: slideIn 0.3s ease-out;
        }
        
        @keyframes slideIn {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
        
        .nav-cta {
  padding: 10px 24px;
  font-size: 0.9rem;
  margin-left: 10px;
  color: var(--medium-brown); /* Change to white if needed */
  border-color: var(--medium-brown); /* Change to white if needed */
}

.nav-cta:hover {
  background: var(--medium-brown);
  color: var(--pure-white);
}
        
        .menu-toggle {
          display: none;
          background: none;
          border: none;
          color: var(--dark-brown);
          cursor: pointer;
          padding: 8px;
          border-radius: 8px;
          transition: background-color 0.3s ease;
        }
        
        .menu-toggle:hover {
          background-color: var(--secondary-cream);
        }
        
        @media (max-width: 992px) {
          .nav-links {
            position: fixed;
            top: 80px;
            left: 0;
            right: 0;
            background: var(--primary-cream);
            flex-direction: column;
            padding: 40px 24px;
            gap: 30px;
            transform: translateY(-100%);
            opacity: 0;
            visibility: hidden;
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            box-shadow: 0 10px 30px var(--shadow);
            border-bottom: 3px solid var(--medium-brown);
          }
          
          .nav-links.active {
            transform: translateY(0);
            opacity: 1;
            visibility: visible;
          }
          
          .nav-link {
            font-size: 1.1rem;
            padding: 12px 0;
            width: 100%;
            text-align: center;
          }
          
          .active-indicator {
            bottom: 5px;
          }
          
          .nav-cta {
            margin-left: 0;
            margin-top: 10px;
            width: 100%;
            justify-content: center;
          }
          
          .menu-toggle {
            display: block;
          }
        }
        
        @media (max-width: 480px) {
          .logo-link {
            font-size: 1.6rem;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;