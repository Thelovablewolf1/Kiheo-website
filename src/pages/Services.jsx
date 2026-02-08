import React, { useState } from 'react';
import ServiceCard from '../components/ServiceCard';
import { Palette, Globe, TrendingUp, Users, Code, BarChart, Sparkles, Zap, Rocket, Target, Layers, Brain, Award, ChevronRight, Play, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const [activeProcess, setActiveProcess] = useState(0);

  const services = [
    {
      icon: Palette,
      title: 'Brand Alchemy',
      description: 'Transform your identity into a magnetic brand that captivates and converts.',
      features: ['Strategic Brand Identity', 'Visual Storytelling', 'Brand Voice & Tone', 'Style Guide Creation'],
      color: 'primary',
      badge: 'Most Popular'
    },
    {
      icon: Code,
      title: 'Digital Architecture',
      description: 'Craft cutting-edge digital experiences that are both beautiful and functional.',
      features: ['Custom Web Development', 'Progressive Web Apps', 'E-commerce Solutions', 'API Integrations'],
      color: 'secondary',
      badge: 'Innovative'
    },
    {
      icon: Globe,
      title: 'Experience Design',
      description: 'Design intuitive journeys that engage users and drive meaningful interactions.',
      features: ['User Research & Testing', 'Interactive Prototyping', 'UX Strategy', 'Design Systems'],
      color: 'accent',
      badge: 'Award-Winning'
    },
    {
      icon: TrendingUp,
      title: 'Growth Engineering',
      description: 'Data-driven strategies that accelerate your business growth and market presence.',
      features: ['SEO Optimization', 'Conversion Rate Optimization', 'Performance Marketing', 'Analytics & Insights'],
      color: 'neutral',
      badge: 'Results-Driven'
    },
    {
      icon: Brain,
      title: 'AI Integration',
      description: 'Leverage artificial intelligence to automate, optimize, and personalize experiences.',
      features: ['Chatbot Development', 'Predictive Analytics', 'Machine Learning Models', 'Automation Solutions'],
      color: 'primary',
      badge: 'Cutting-Edge'
    },
    {
      icon: Layers,
      title: 'Digital Transformation',
      description: 'Comprehensive strategy to modernize your digital infrastructure and processes.',
      features: ['Digital Strategy', 'Process Automation', 'Cloud Migration', 'Legacy System Modernization'],
      color: 'secondary',
      badge: 'Strategic'
    }
  ];

  const processSteps = [
    {
      number: '01',
      title: 'Discovery & Strategy',
      icon: Target,
      description: 'We dive deep to understand your vision, goals, and challenges through immersive workshops.',
      details: ['Business Analysis', 'Competitor Research', 'Goal Setting', 'Strategy Formulation'],
      color: 'var(--medium-brown)'
    },
    {
      number: '02',
      title: 'Design & Prototyping',
      icon: Palette,
      description: 'Creative concepts come to life through wireframes, prototypes, and design iterations.',
      details: ['Wireframing', 'UI Design', 'Interactive Prototypes', 'User Testing'],
      color: 'var(--dark-brown)'
    },
    {
      number: '03',
      title: 'Development & Build',
      icon: Code,
      description: 'Our engineers transform designs into robust, scalable, and high-performance solutions.',
      details: ['Frontend Development', 'Backend Engineering', 'Quality Assurance', 'Performance Optimization'],
      color: 'var(--light-brown)'
    },
    {
      number: '04',
      title: 'Launch & Optimize',
      icon: Rocket,
      description: 'We manage seamless deployment and continuous optimization for maximum impact.',
      details: ['Deployment Strategy', 'Performance Monitoring', 'A/B Testing', 'Continuous Improvement'],
      color: 'var(--accent-copper)'
    }
  ];

  const serviceStats = [
    { number: '200+', label: 'Projects Delivered', icon: Award },
    { number: '98%', label: 'Client Satisfaction', icon: CheckCircle },
    { number: '40%', label: 'Average Growth', icon: TrendingUp },
    { number: '24/7', label: 'Support', icon: Users }
  ];

  const testimonials = [
    {
      quote: "Kiheo transformed our digital presence completely. The strategic approach and creative execution were exceptional.",
      author: "Sarah Mitchell",
      company: "TechGrowth Inc.",
      role: "CEO"
    },
    {
      quote: "Working with Kiheo was a game-changer. Their innovative solutions helped us increase conversions by 300%.",
      author: "James Rodriguez",
      company: "InnovateLabs",
      role: "Marketing Director"
    },
    {
      quote: "The team's attention to detail and creative vision brought our brand story to life in ways we never imagined.",
      author: "Emma Chen",
      company: "Artisan Collective",
      role: "Founder"
    }
  ];

  return (
    <div className="services-page">
      {/* Animated Hero Section */}
      <section className="hero-section bg-pattern">
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              <Sparkles size={16} />
              <span>Elevate Your Digital Presence</span>
            </div>
            
            <h1 className="hero-title">
              <span className="hero-line">Crafting Digital</span>
              <span className="hero-line">
                <span className="hero-highlight">Experiences</span> That
              </span>
              <span className="hero-line">
                Inspire & <span className="hero-highlight">Convert</span>
                <Zap className="hero-zap" />
              </span>
            </h1>
            
            <p className="hero-subtitle">
              We blend <strong>strategic thinking</strong> with <strong>creative excellence</strong> to build 
              digital solutions that drive growth, engage audiences, and transform businesses.
            </p>
            
            <div className="hero-stats">
              {serviceStats.map((stat, index) => (
                <div key={index} className="stat-item">
                  <div className="stat-icon">
                    <stat.icon size={20} />
                  </div>
                  <div className="stat-content">
                    <h3>{stat.number}</h3>
                    <p>{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary-dark">
                Start Your Project
                <Rocket size={20} />
              </Link>
              <button className="btn btn-outline-dark">
                <Play size={20} />
                Watch Demo
              </button>
            </div>
          </div>
          
          <div className="hero-visual">
            <div className="floating-shape shape-1"></div>
            <div className="floating-shape shape-2"></div>
            <div className="floating-shape shape-3"></div>
            <div className="service-orb">
              <div className="orb-ring"></div>
              <div className="orb-core">
                <Sparkles size={32} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Categories - Creative Grid */}
      <section className="section services-section">
        <div className="container">
          <div className="section-title">
            <div className="title-badge">
              <Sparkles size={16} />
              <span>Our Expertise</span>
            </div>
            <h2>Comprehensive Digital Solutions</h2>
            <p>End-to-end services tailored to your unique business needs and goals</p>
          </div>
          
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card-wrapper">
                {service.badge && (
                  <div className="service-badge">
                    {service.badge}
                  </div>
                )}
                <ServiceCard 
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                  features={service.features}
                  color={service.color}
                />
              </div>
            ))}
          </div>
          
          <div className="services-cta">
            <div className="cta-content">
              <h3>Need a Custom Solution?</h3>
              <p>Every business is unique. Let's discuss your specific needs and create a tailored approach.</p>
              <Link to="/contact" className="btn btn-outline-dark">
                Get Custom Quote
                <ChevronRight size={20} />
              </Link>
            </div>
            <div className="cta-visual">
              <Brain size={48} />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Process Section */}
      <section className="section process-section bg-pattern">
        <div className="container">
          <div className="section-title">
            <div className="title-badge">
              <Target size={16} />
              <span>Our Methodology</span>
            </div>
            <h2>The Kiheo Process</h2>
            <p>A structured, collaborative approach that ensures success at every stage</p>
          </div>
          
          <div className="process-container">
            <div className="process-tabs">
              {processSteps.map((step, index) => (
                <button
                  key={index}
                  className={`process-tab ${activeProcess === index ? 'active' : ''}`}
                  onClick={() => setActiveProcess(index)}
                  style={{ '--tab-color': step.color }}
                >
                  <div className="tab-number">{step.number}</div>
                  <div className="tab-content">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                  <div className="tab-arrow">
                    <ChevronRight size={20} />
                  </div>
                </button>
              ))}
            </div>
            
            <div className="process-details">
                           <div className="process-visual">
                <div className="process-orb" style={{ backgroundColor: processSteps[activeProcess].color }}>
                  {React.createElement(processSteps[activeProcess].icon, { size: 32 })}
                </div>
                <div className="process-rings">
                  <div className="ring ring-1"></div>
                  <div className="ring ring-2"></div>
                  <div className="ring ring-3"></div>
                </div>
              </div>
              
              <div className="process-content">
                <h3>{processSteps[activeProcess].title}</h3>
                <p>{processSteps[activeProcess].description}</p>
                
                <div className="process-features">
                  {processSteps[activeProcess].details.map((detail, idx) => (
                    <div key={idx} className="process-feature">
                      <div className="feature-marker"></div>
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
                
                <div className="process-navigation">
                  <button 
                    className="nav-btn prev"
                    onClick={() => setActiveProcess(prev => prev > 0 ? prev - 1 : processSteps.length - 1)}
                  >
                    Previous
                  </button>
                  <div className="process-dots">
                    {processSteps.map((_, idx) => (
                      <button
                        key={idx}
                        className={`process-dot ${activeProcess === idx ? 'active' : ''}`}
                        onClick={() => setActiveProcess(idx)}
                        aria-label={`Go to step ${idx + 1}`}
                      />
                    ))}
                  </div>
                  <button 
                    className="nav-btn next"
                    onClick={() => setActiveProcess(prev => prev < processSteps.length - 1 ? prev + 1 : 0)}
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="section testimonials-section">
        <div className="container">
          <div className="section-title">
            <div className="title-badge">
              <Award size={16} />
              <span>Client Stories</span>
            </div>
            <h2>Trusted by Visionary Brands</h2>
            <p>Hear what our clients have to say about working with us</p>
          </div>
          
          <div className="testimonials-carousel">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="testimonial-quote">
                  <span className="quote-mark">"</span>
                  {testimonial.quote}
                </div>
                <div className="testimonial-author">
                  <div className="author-info">
                    <h4>{testimonial.author}</h4>
                    <p>{testimonial.role} • {testimonial.company}</p>
                  </div>
                  <div className="author-rating">
                    {[...Array(5)].map((_, i) => (
                      <Sparkles key={i} size={16} />
                    ))}
                  </div>
                </div>
                <div className="testimonial-decoration"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Teaser */}
      <section className="section pricing-section">
        <div className="container">
          <div className="pricing-content">
            <div className="pricing-text">
              <h2>Flexible Engagement Models</h2>
              <p>Choose the partnership model that best fits your needs and budget</p>
              
              <div className="pricing-options">
                <div className="pricing-option">
                  <h3>Project-Based</h3>
                  <p>Fixed scope, fixed price for well-defined projects</p>
                  <ul>
                    <li>Clear deliverables & timeline</li>
                    <li>Fixed budget</li>
                    <li>Perfect for one-off projects</li>
                  </ul>
                </div>
                
                <div className="pricing-option featured">
                  <div className="featured-badge">Most Popular</div>
                  <h3>Retainer</h3>
                  <p>Ongoing support and development</p>
                  <ul>
                    <li>Monthly collaboration</li>
                    <li>Priority support</li>
                    <li>Scalable resources</li>
                  </ul>
                </div>
                
                <div className="pricing-option">
                  <h3>Custom</h3>
                  <p>Tailored solutions for complex needs</p>
                  <ul>
                    <li>Custom scope & timeline</li>
                    <li>Flexible engagement</li>
                    <li>Enterprise solutions</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="pricing-visual">
              <div className="price-orb">
                <div className="orb-text">
                  <span className="price-symbol">$</span>
                  <span className="price-value">Flexible</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section final-cta">
        <div className="container">
          <div className="cta-container">
            <div className="cta-content">
              <h2>Ready to Transform Your Digital Strategy?</h2>
              <p>Let's discuss how we can help you achieve your business goals with creative, effective solutions.</p>
              <div className="cta-buttons">
                <Link to="/contact" className="btn btn-primary-dark">
                  Start Conversation
                  <Sparkles size={20} />
                </Link>
                <Link to="/portfolio" className="btn btn-outline-dark">
                  See Our Work
                </Link>
              </div>
            </div>
            <div className="cta-visual">
              <div className="cta-sparkles">
                <Sparkles size={24} />
                <Sparkles size={20} />
                <Sparkles size={16} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .services-page .hero-section {
          min-height: 90vh;
          display: flex;
          align-items: center;
          background: linear-gradient(135deg, 
            rgba(249, 247, 240, 0.95) 0%,
            rgba(244, 240, 232, 0.95) 100%);
          position: relative;
          overflow: hidden;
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
          padding: 10px 24px;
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
          font-size: 4rem;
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
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 20px;
          margin-bottom: 50px;
        }
        
        .stat-item {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 20px;
          background: var(--white);
          border-radius: 15px;
          box-shadow: 0 10px 30px var(--shadow);
          border: 1px solid rgba(212, 200, 174, 0.3);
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
          font-size: 1.8rem;
          color: var(--dark-brown);
          margin-bottom: 5px;
          line-height: 1;
        }
        
        .stat-content p {
          color: var(--text-light);
          font-size: 0.9rem;
        }
        
        .hero-actions {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
        }
        
        .btn-primary {
          background: linear-gradient(135deg, var(--medium-brown), var(--accent-copper));
          color: var(--white);
          border: none;
        }
        
        .btn-primary:hover {
          background: linear-gradient(135deg, var(--accent-copper), var(--medium-brown));
        }
        
        .hero-visual {
          position: absolute;
          top: 50%;
          right: 5%;
          transform: translateY(-50%);
          width: 40%;
          height: 80%;
          pointer-events: none;
        }
        
        .floating-shape {
          position: absolute;
          border-radius: 30px;
          animation: float 6s ease-in-out infinite;
          opacity: 0.1;
        }
        
        .shape-1 {
          width: 200px;
          height: 200px;
          background: linear-gradient(135deg, var(--medium-brown), var(--accent-copper));
          top: 10%;
          right: 20%;
          animation-delay: 0s;
        }
        
        .shape-2 {
          width: 150px;
          height: 150px;
          background: linear-gradient(135deg, var(--dark-brown),var(--coffee-brown));
          bottom: 20%;
          right: 10%;
          animation-delay: -2s;
        }
        
        .shape-3 {
          width: 100px;
          height: 100px;
          background: linear-gradient(135deg, var(--light-brown),var(--coffee-brown));
          top: 40%;
          right: 5%;
          animation-delay: -4s;
        }
        
        .service-orb {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 300px;
          height: 300px;
        }
        
        .orb-ring {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          border: 3px solid var(--medium-brown);
          border-radius: 50%;
          animation: rotate 20s linear infinite;
        }
        
        .orb-core {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 100px;
          height: 100px;
          background: linear-gradient(135deg, var(--white), var(--primary-cream));
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 20px 60px rgba(60, 74, 45, 0.1);
          color: var(--medium-brown);
        }
        
        /* Services Section */
        .title-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 20px;
          background: rgba(192, 108, 82, 0.1);
          border-radius: 50px;
          color: var(--medium-brown);
          font-weight: 600;
          font-size: 0.9rem;
          margin-bottom: 20px;
        }
        
        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 30px;
          margin-bottom: 60px;
        }
        
        .service-card-wrapper {
          position: relative;
        }
        
        .service-badge {
          position: absolute;
          top: -10px;
          right: 20px;
          padding: 6px 16px;
          background: linear-gradient(135deg, var(--medium-brown), var(--accent-copper));
          color: var(--white);
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
          z-index: 2;
          box-shadow: 0 4px 15px rgba(192, 108, 82, 0.3);
        }
        
        .services-cta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 40px;
          background: linear-gradient(135deg, var(--primary-cream), var(--secondary-cream));
          border-radius: 25px;
          border: 2px dashed var(--medium-brown);
        }
        
        .cta-content h3 {
          font-size: 1.8rem;
          color: var(--dark-brown);
          margin-bottom: 10px;
        }
        
        .cta-content p {
          color: var(--text-medium);
          margin-bottom: 20px;
          max-width: 500px;
        }
        
        .cta-visual {
          color: var(--medium-brown);
          opacity: 0.3;
        }
        
        /* Process Section */
        .process-container {
          background: var(--white);
          border-radius: 30px;
          overflow: hidden;
          box-shadow: 0 20px 60px var(--shadow);
          border: 1px solid rgba(212, 200, 174, 0.3);
        }
        
        .process-tabs {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          border-bottom: 2px solid var(--primary-cream);
        }
        
        .process-tab {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 30px;
          background: none;
          border: none;
          text-align: left;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
        }
        
        .process-tab:hover {
          background: var(--primary-cream);
        }
        
        .process-tab.active {
          background: var(--primary-cream);
        }
        
        .process-tab.active::before {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--medium-brown); /* Changed from tab-color variable */
}
        
        .tab-number {
          font-size: 2rem;
          font-weight: 800;
          color: var(--tab-color);
          opacity: 0.3;
        }
        
        .tab-content h3 {
          font-size: 1.2rem;
          color: var(--dark-brown);
          margin-bottom: 5px;
        }
        
        .tab-content p {
          color: var(--text-light);
          font-size: 0.9rem;
          display: none;
        }
        
        .tab-arrow {
          margin-left: auto;
          color: var(--text-light);
          transition: transform 0.3s ease;
        }
        
        .process-tab.active .tab-arrow {
          color: var(--tab-color);
          transform: rotate(90deg);
        }
        
        .process-details {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: 60px;
          padding: 60px;
        }
        
        .process-visual {
          position: relative;
          height: 200px;
        }
        
        .process-orb {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 120px;
  height: 120px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--pure-white); /* Icon color white */
  z-index: 2;
}
        
        .process-rings {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
        }
        
        .ring {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          border: 2px solid;
          border-radius: 50%;
          opacity: 0.1;
        }
        
        .ring-1 {
          width: 180px;
          height: 180px;
          border-color: var(--medium-brown);
          animation: pulse 3s ease-in-out infinite;
        }
        
        .ring-2 {
          width: 160px;
          height: 160px;
          border-color: var(--medium-brown);
          animation: pulse 3s ease-in-out infinite 0.5s;
        }
        
        .ring-3 {
          width: 140px;
          height: 140px;
          border-color: var(--medium-brown);
          animation: pulse 3s ease-in-out infinite 1s;
        }
        
        .process-content h3 {
          font-size: 2rem;
          color: var(--dark-brown);
          margin-bottom: 20px;
        }
        
        .process-features {
          margin: 30px 0;
        }
        
        .process-feature {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 12px 0;
          border-bottom: 1px solid var(--primary-cream);
        }
        
        .process-feature:last-child {
          border-bottom: none;
        }
        
        .feature-marker {
  width: 8px;
  height: 8px;
  background-color: var(--medium-brown); /* Changed from tab-color */
  border-radius: 50%;
  flex-shrink: 0;
}
        
        .process-navigation {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 40px;
        }
        
        .nav-btn {
          padding: 10px 24px;
          background: var(--primary-cream);
          border: 2px solid var(--dark-brown);
          border-radius: 25px;
          color: var(--dark-brown);
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .nav-btn:hover {
          background: var(--dark-brown);
          color: var(--white);
        }
        
        .process-dots {
          display: flex;
          gap: 10px;
        }
        
        .process-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: var(--primary-cream);
          border: 2px solid var(--dark-brown);
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .process-dot.active {
          background: var(--dark-brown);
          transform: scale(1.2);
        }
        
        /* Testimonials */
        .testimonials-carousel {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 30px;
        }
        
        .testimonial-card {
          background: var(--white);
          padding: 40px;
          border-radius: 20px;
          box-shadow: 0 10px 30px var(--shadow);
          position: relative;
          border: 1px solid rgba(212, 200, 174, 0.3);
        }
        
        .testimonial-quote {
          font-size: 1.2rem;
          color: var(--text-medium);
          line-height: 1.8;
          margin-bottom: 30px;
          position: relative;
        }
        
        .quote-mark {
          font-size: 4rem;
          color: var(--medium-brown);
          opacity: 0.2;
          position: absolute;
          top: -20px;
          left: -10px;
          font-family: 'Playfair Display', serif;
        }
        
        .testimonial-author {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .author-info h4 {
          font-size: 1.2rem;
          color: var(--dark-brown);
          margin-bottom: 5px;
        }
        
        .author-info p {
          color: var(--text-light);
          font-size: 0.9rem;
        }
        
        .author-rating {
          display: flex;
          gap: 4px;
          color: var(--accent-gold);
        }
        
        /* Pricing Section */
        .pricing-content {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 60px;
          align-items: center;
        }
        
        .pricing-text h2 {
          font-size: 2.5rem;
          color: var(--dark-brown);
          margin-bottom: 20px;
        }
        
        .pricing-options {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 30px;
          margin-top: 40px;
        }
        
        .pricing-option {
          padding: 30px;
          background: var(--white);
          border-radius: 20px;
          box-shadow: 0 10px 30px var(--shadow);
          border: 1px solid rgba(212, 200, 174, 0.3);
          position: relative;
        }
        
        .pricing-option.featured {
          border: 2px solid var(--medium-brown);
          transform: translateY(-10px);
        }
        
        .featured-badge {
          position: absolute;
          top: -12px;
          left: 50%;
          transform: translateX(-50%);
          padding: 6px 20px;
          background: var(--medium-brown);
          color: var(--white);
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
        }
        
        .pricing-option h3 {
          font-size: 1.5rem;
          color: var(--dark-brown);
          margin-bottom: 10px;
        }
        
        .pricing-option p {
          color: var(--text-medium);
          margin-bottom: 20px;
        }
        
        .pricing-option ul {
          list-style: none;
        }
        
        .pricing-option li {
          padding: 8px 0;
          padding-left: 24px;
          position: relative;
          color: var(--text-dark);
        }
        
        .pricing-option li::before {
          content: '✓';
          position: absolute;
          left: 0;
          color: var(--medium-brown);
          font-weight: bold;
        }
        
        .price-orb {
          width: 200px;
          height: 200px;
          background: linear-gradient(135deg, var(--medium-brown), var(--accent-copper));
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto;
          color: var(--white);
          position: relative;
          overflow: hidden;
        }
        
        .price-orb::before {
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
          animation: rotate 10s linear infinite;
        }
        
        .orb-text {
          position: relative;
          z-index: 2;
          text-align: center;
        }
        
        .price-symbol {
          font-size: 3rem;
          font-weight: 300;
        }
        
        .price-value {
          font-size: 2.5rem;
          font-weight: 800;
          display: block;
        }
        
        /* Final CTA */
        .final-cta {
          background: linear-gradient(135deg, var(--dark-brown) 0%,var(--coffee-brown) 100%);
          color: var(--white);
        }
        
        .cta-container {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 60px;
          align-items: center;
        }
        
        .cta-content h2 {
          font-size: 2.8rem;
          margin-bottom: 20px;
          color: var(--white);
        }
        
        .cta-content p {
          margin-bottom: 30px;
          font-size: 1.2rem;
          opacity: 0.9;
        }
        
        .cta-buttons .btn-outline {
          border-color: var(--white);
          color: var(--white);
        }
        
        .cta-buttons .btn-outline:hover {
          background: var(--white);
          color: var(--dark-brown);
        }
        
        .cta-sparkles {
          display: flex;
          gap: 20px;
          color: var(--white);
          opacity: 0.3;
        }
        
        .cta-sparkles svg {
          animation: sparkle 2s ease-in-out infinite;
        }
        
        .cta-sparkles svg:nth-child(2) { animation-delay: 0.5s; }
        .cta-sparkles svg:nth-child(3) { animation-delay: 1s; }
        
        /* Animations */
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        
        @keyframes rotate {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 0.1; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 0.3; transform: translate(-50%, -50%) scale(1.1); }
        }
        
        @keyframes sparkle {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        
        /* Responsive Design */
        @media (max-width: 1200px) {
          .hero-title {
            font-size: 3.2rem;
          }
          
          .hero-visual {
            display: none;
          }
          
          .process-details {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          
          .pricing-content,
          .cta-container {
            grid-template-columns: 1fr;
            text-align: center;
          }
        }
        
        @media (max-width: 992px) {
          .hero-stats {
            grid-template-columns: repeat(2, 1fr);
          }
          
          .process-tabs {
            grid-template-columns: 1fr;
          }
          
          .tab-content p {
            display: block;
          }
          
          .pricing-options {
            grid-template-columns: 1fr;
          }
          
          .pricing-option.featured {
            transform: none;
          }
        }
        
        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.5rem;
          }
          
          .hero-subtitle {
            font-size: 1.1rem;
          }
          
          .services-grid {
            grid-template-columns: 1fr;
          }
          
          .services-cta {
            flex-direction: column;
            text-align: center;
            gap: 30px;
          }
          
          .process-details {
            padding: 30px;
          }
          
          .testimonials-carousel {
            grid-template-columns: 1fr;
          }
          
          .cta-buttons {
            flex-direction: column;
            align-items: center;
          }
          
          .cta-buttons .btn {
            width: 100%;
            max-width: 300px;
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
          
          .hero-stats {
            grid-template-columns: 1fr;
          }
          
          .hero-actions {
            flex-direction: column;
            align-items: center;
          }
          
          .hero-actions .btn {
            width: 100%;
            max-width: 300px;
          }
          
          .process-tab {
            padding: 20px;
          }
          
          .service-badge {
            right: 10px;
            font-size: 0.7rem;
            padding: 4px 12px;
          }
        }
      `}</style>
    </div>
  );
};

export default Services;