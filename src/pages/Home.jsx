import React from 'react';
import Hero from '../components/Hero';
import ServiceCard from '../components/ServiceCard';
import { Palette, Globe, TrendingUp, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const services = [
    {
      icon: Palette,
      title: 'Brand Design',
      description: 'Creating memorable visual identities that tell your unique story.',
      features: ['Logo Design', 'Brand Guidelines', 'Visual Identity']
    },
    {
      icon: Globe,
      title: 'Web Development',
      description: 'Building responsive, high-performance websites that convert visitors.',
      features: ['Custom Development', 'E-commerce', 'Web Applications']
    },
    {
      icon: TrendingUp,
      title: 'Digital Marketing',
      description: 'Strategic campaigns that drive growth and maximize ROI.',
      features: ['SEO', 'Social Media', 'Content Strategy']
    },
    {
      icon: Users,
      title: 'Consulting',
      description: 'Expert guidance to optimize your digital strategy and operations.',
      features: ['Strategy Planning', 'Performance Analysis', 'Growth Consulting']
    }
  ];

  const clients = [
    { name: 'Client One', logo: '/images/client-1.png' },
    { name: 'Client Two', logo: '/images/client-2.png' },
    { name: 'Client Three', logo: '/images/client-3.png' },
    { name: 'Client Four', logo: '/images/client-4.png' },
    { name: 'Client Five', logo: '/images/client-5.png' }
  ];

  return (
    <div className="home-page">
      <Hero />
      
      {/* About Us Section */}
      <section className="section about-section">
        <div className="container">
          <div className="section-title">
            <h2>About Kiheo</h2>
            <p>We're a team of passionate creatives and strategists dedicated to helping businesses thrive in the digital landscape.</p>
          </div>
          <div className="about-content">
            <div className="about-text">
              <h3>Driven by Innovation, Defined by Results</h3>
              <p>
                At Kiheo, we believe in the power of design and technology to transform businesses. 
                Our approach combines creative excellence with strategic thinking to deliver solutions 
                that not only look beautiful but also perform exceptionally.
              </p>
              <p>
                With years of experience across various industries, we understand what it takes to 
                create digital experiences that resonate with audiences and drive meaningful results.
              </p>
            </div>
            <div className="about-stats">
              <div className="stat-item">
                <h4>150+</h4>
                <p>Projects Completed</p>
              </div>
              <div className="stat-item">
                <h4>50+</h4>
                <p>Happy Clients</p>
              </div>
              <div className="stat-item">
                <h4>5+</h4>
                <p>Years Experience</p>
              </div>
              <div className="stat-item">
                <h4>99%</h4>
                <p>Client Satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Services Overview */}
      <section className="section services-section bg-pattern">
        <div className="container">
          <div className="section-title">
            <h2>Our Creative Services</h2>
            <p>We craft unique digital experiences that blend innovation with purpose</p>
          </div>
          <div className="services-grid">
            <ServiceCard 
              icon={Palette}
              title="Brand Alchemy"
              description="Transform your identity into a memorable brand that tells your unique story."
              features={['Visual Identity', 'Brand Strategy', 'Style Guides']}
              color="primary"
            />
            <ServiceCard 
              icon={Globe}
              title="Digital Architecture"
              description="Build responsive, high-performance digital experiences that convert and engage."
              features={['Web Development', 'E-commerce', 'Web Applications']}
              color="secondary"
            />
            <ServiceCard 
              icon={TrendingUp}
              title="Growth Engineering"
              description="Data-driven strategies that drive sustainable growth and maximize ROI."
              features={['Digital Marketing', 'SEO', 'Content Strategy']}
              color="accent"
            />
            <ServiceCard 
              icon={Users}
              title="Strategy Consulting"
              description="Expert guidance to optimize your digital strategy and business operations."
              features={['Digital Strategy', 'Process Optimization', 'Growth Planning']}
              color="neutral"
            />
          </div>
          
          <div className="services-cta">
            <div className="cta-content">
              <h3>Ready to Transform Your Digital Presence?</h3>
              <p>Let's create something extraordinary together</p>
              <Link to="/services" className="btn">
                View All Services
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* Portfolio Teaser */}
      <section className="section portfolio-teaser">
        <div className="container">
          <div className="portfolio-teaser-content">
            <h2>Featured Projects</h2>
            <p>Explore some of our recent work that showcases our expertise and creative approach.</p>
            <Link to="/portfolio" className="btn">View All Projects</Link>
          </div>
        </div>
      </section>
      
      {/* Top Clients */}
      <section className="section clients-section">
        <div className="container">
          <div className="section-title">
            <h2>Trusted By Industry Leaders</h2>
            <p>We're proud to have worked with some of the most innovative companies</p>
          </div>
          <div className="clients-grid">
            {clients.map((client, index) => (
              <div key={index} className="client-logo">
                <img 
                  src={client.logo} 
                  alt={client.name} 
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <style jsx>{`
        .about-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }
        
        .about-text h3 {
          font-size: 2rem;
          margin-bottom: 20px;
          color: var(--dark-brown);
        }
        
        .about-text p {
          margin-bottom: 20px;
          color: var(--text-medium);
          line-height: 1.8;
        }
        
        .about-stats {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
        }
        
        .stat-item {
  text-align: center;
  padding: 30px;
  background: var(--pure-white); /* Changed to white */
  border-radius: 12px;
  box-shadow: 0 4px 20px var(--shadow);
  border: 1px solid var(--dark-beige);
}
        
        .stat-item h4 {
  font-size: 2.5rem;
  color: var(--medium-brown); /* Changed to brown */
  margin-bottom: 10px;
}
        
        .stat-item p {
          color: var(--text-light);
          font-weight: 500;
        }
        
        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 30px;
        }
        
        .portfolio-teaser {
          background: linear-gradient(135deg, var(--dark-brown) 0%, var(--earth-brown) 100%);
          color: var(--white);
          text-align: center;
        }
        
        .portfolio-teaser-content {
          max-width: 600px;
          margin: 0 auto;
        }
        
        .portfolio-teaser-content h2 {
          font-size: 2.5rem;
          margin-bottom: 20px;
          color: var(--white);
        }
        
        .portfolio-teaser-content p {
          margin-bottom: 30px;
          font-size: 1.1rem;
          opacity: 0.9;
        }
        
        .portfolio-teaser-content .btn {
          background-color: var(--white);
          color: var(--dark-brown);
        }
        
        .portfolio-teaser-content .btn:hover {
          background-color: var(--primary-cream);
        }
        
        .clients-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 40px;
          align-items: center;
        }
        
        .client-logo {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 30px;
          background: var(--white);
          border-radius: 12px;
          height: 140px;
          transition: all 0.3s ease;
          border: 1px solid rgba(212, 200, 174, 0.3);
        }
        
        .client-logo:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 40px var(--shadow-hover);
        }
        
        .client-logo img {
          max-width: 160px;
          max-height: 60px;
          object-fit: contain;
          filter: grayscale(100%);
          opacity: 0.7;
          transition: all 0.3s ease;
        }
        
        .client-logo:hover img {
          filter: grayscale(0);
          opacity: 1;
        }
        
        .services-cta {
          margin-top: 80px;
          padding: 60px;
          background: linear-gradient(135deg, var(--dark-brown),var(--coffee-brown));
          border-radius: 30px;
          text-align: center;
          position: relative;
          overflow: hidden;
        }
        
        .services-cta::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: 
            radial-gradient(circle at 20% 50%, rgba(212, 200, 174, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(192, 108, 82, 0.1) 0%, transparent 50%);
        }
        
        .cta-content {
          position: relative;
          z-index: 2;
        }
        
        .cta-content h3 {
          font-size: 2.5rem;
          color: var(--white);
          margin-bottom: 20px;
        }
        
        .cta-content p {
          color: rgba(255, 255, 255, 0.9);
          font-size: 1.1rem;
          margin-bottom: 30px;
        }
        
        .services-cta .btn {
  background: var(--pure-white);
  color: var(--medium-brown);
}
        .services-cta .btn:hover {
  background: var(--light-beige);
  color: var(--medium-brown);
}
        @media (max-width: 992px) {
          .about-content {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          
          .about-stats {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        
        @media (max-width: 768px) {
          .services-grid {
            grid-template-columns: 1fr;
          }
          
          .about-stats {
            grid-template-columns: 1fr;
          }
          
          .stat-item {
            padding: 20px;
          }
          
          .clients-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
          
          .client-logo {
            height: 120px;
            padding: 20px;
          }
          
          .client-logo img {
            max-width: 120px;
          }
        }
        
        @media (max-width: 480px) {
          .clients-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;