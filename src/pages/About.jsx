import React from 'react';
import TeamCard from '../components/TeamCard';
import AnimatedNumber from '../components/AnimatedNumber';
import { Target, Users, Award, Sparkles, Zap, Globe, Palette, Rocket, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  const teamMembers = [
    {
      name: 'Sarah Johnson',
      role: 'Creative Director',
      image: '/images/team-1.jpg',
      bio: 'With over 10 years in design and branding, Sarah leads our creative vision with passion and precision.',
      linkedin: '#',
      email: 'sarah@kiheo.com'
    },
    {
      name: 'Michael Chen',
      role: 'Lead Developer',
      image: '/images/team-2.jpg',
      bio: 'Michael specializes in creating robust, scalable web applications with cutting-edge technologies.',
      linkedin: '#',
      email: 'michael@kiheo.com'
    },
    {
      name: 'Emma Rodriguez',
      role: 'Marketing Strategist',
      image: '/images/team-3.jpg',
      bio: 'Emma crafts data-driven marketing strategies that drive growth and engagement for our clients.',
      linkedin: '#',
      email: 'emma@kiheo.com'
    },
    {
      name: 'Alex Turner',
      role: 'UX/UI Designer',
      image: '/images/team-1.jpg',
      bio: 'Alex transforms complex problems into intuitive, beautiful user experiences.',
      linkedin: '#',
      email: 'alex@kiheo.com'
    }
  ];

  const values = [
    {
      icon: Sparkles,
      title: 'Creative Innovation',
      description: 'We push boundaries and explore new possibilities in every project.',
      color: 'var(--medium-brown)'
    },
    {
      icon: Users,
      title: 'Collaborative Spirit',
      description: 'We believe the best results come from working closely with our clients as partners.',
      color: 'var(--dark-brown)'
    },
    {
      icon: Target,
      title: 'Precision & Excellence',
      description: 'We maintain the highest standards in everything we do, from concept to delivery.',
      color: 'var(--light-brown)'
    },
    {
      icon: Heart,
      title: 'Passionate Dedication',
      description: 'We pour our hearts into every project, driven by genuine care for our clients success.',
      color: 'var(--accent-copper)'
    }
  ];

  const milestones = [
    { year: '2018', event: 'Kiheo Founded', description: 'Started with a vision to redefine digital creativity' },
    { year: '2019', event: 'First Major Client', description: 'Partnered with industry leader for full rebrand' },
    { year: '2020', event: 'Team Expansion', description: 'Grew to 10+ creative specialists' },
    { year: '2021', event: 'Award Recognition', description: 'Won Creative Excellence Award' },
    { year: '2022', event: 'International Reach', description: 'Expanded to serve clients across 3 continents' },
    { year: '2023', event: 'Innovation Lab', description: 'Launched dedicated R&D division' }
  ];

  return (
    <div className="about-page">
      {/* Animated Hero Section */}
      <section className="hero-section bg-pattern">
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              <Sparkles size={16} />
              <span>Our Story & Vision</span>
            </div>
            
            <h1 className="hero-title">
              <span className="hero-line">Where Creativity</span>
              <span className="hero-line">
                Meets <span className="hero-highlight">Purpose</span>
                <Zap className="hero-zap" />
              </span>
            </h1>
            
            <p className="hero-subtitle">
              We're not just a digital agency; we're <strong>storytellers, innovators, and problem-solvers</strong> 
              who believe that exceptional design can transform businesses and inspire change.
            </p>
            
            <div className="hero-visual">
              <div className="floating-circle circle-1"></div>
              <div className="floating-circle circle-2"></div>
              <div className="floating-circle circle-3"></div>
              <div className="hero-orb">
                <Globe className="orb-icon" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story Timeline */}
      <section className="section timeline-section">
        <div className="container">
          <div className="section-title">
            <h2>Our Journey Through Time</h2>
            <p>From humble beginnings to creative powerhouse - our story unfolds</p>
          </div>
          
          <div className="timeline">
            {milestones.map((milestone, index) => (
              <div key={index} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
                <div className="timeline-marker">
                  <div className="marker-dot"></div>
                  <div className="marker-line"></div>
                </div>
                <div className="timeline-content">
                  <div className="timeline-year">{milestone.year}</div>
                  <h3>{milestone.event}</h3>
                  <p>{milestone.description}</p>
                  <div className="timeline-decoration">
                    <Sparkles size={16} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="section philosophy-section bg-pattern">
        <div className="container">
          <div className="philosophy-content">
            <div className="philosophy-visual">
              <div className="philosophy-orb"></div>
              <div className="philosophy-grid">
                <div className="grid-cell cell-1"><Palette size={32} /></div>
                <div className="grid-cell cell-2"><Globe size={32} /></div>
                <div className="grid-cell cell-3"><Rocket size={32} /></div>
                <div className="grid-cell cell-4"><Zap size={32} /></div>
              </div>
            </div>
            
            <div className="philosophy-text">
              <div className="section-title">
                <h2>Our Creative Philosophy</h2>
                <p>The principles that guide our work</p>
              </div>
              
              <div className="philosophy-points">
                <div className="philosophy-point">
                  <div className="point-icon">
                    <Zap size={24} />
                  </div>
                  <div className="point-content">
                    <h3>Embrace the Unexpected</h3>
                    <p>Great ideas often come from unexpected places. We foster an environment where creativity can flourish without boundaries.</p>
                  </div>
                </div>
                
                <div className="philosophy-point">
                  <div className="point-icon">
                    <Target size={24} />
                  </div>
                  <div className="point-content">
                    <h3>Purpose-Driven Design</h3>
                    <p>Every pixel has a purpose. We ensure our designs not only look beautiful but also solve real business challenges.</p>
                  </div>
                </div>
                
                <div className="philosophy-point">
                  <div className="point-icon">
                    <Heart size={24} />
                  </div>
                  <div className="point-content">
                    <h3>Human-Centered Approach</h3>
                    <p>We design for people, not just users. Understanding human behavior is at the core of everything we create.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team - Creative Grid */}
      <section className="section team-section">
        <div className="container">
          <div className="section-title">
            <h2>The Creative Minds</h2>
            <p>Meet the passionate individuals behind our success</p>
          </div>
          
          <div className="team-intro">
            <div className="team-stats">
              <div className="team-stat">
                <div className="stat-number">15+</div>
                <div className="stat-label">Creative Experts</div>
              </div>
              <div className="team-stat">
                <div className="stat-number">8</div>
                <div className="stat-label">Different Countries</div>
              </div>
              <div className="team-stat">
                <div className="stat-number">50+</div>
                <div className="stat-label">Combined Years Experience</div>
              </div>
            </div>
            
            <p className="team-description">
              Our diverse team brings together talents from around the world, 
              united by a shared passion for innovation and excellence in digital creation.
            </p>
          </div>
          
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <TeamCard key={index} {...member} />
            ))}
          </div>
        </div>
      </section>

      {/* Core Values - Creative Layout */}
      <section className="section values-section">
        <div className="container">
          <div className="section-title">
            <h2>Our Core Values</h2>
            <p>The principles that define who we are and how we work</p>
          </div>
          
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card" style={{ '--value-color': value.color }}>
                <div className="value-icon-wrapper">
                  <div className="value-icon-bg"></div>
                  <value.icon size={32} className="value-icon" />
                </div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
                <div className="value-decoration"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Stats Section */}
      <section className="section stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item stat-main">
              <div className="stat-number">
                <AnimatedNumber value={150} />+
              </div>
              <div className="stat-label">Projects Completed</div>
              <div className="stat-bar">
                <div className="stat-progress"></div>
              </div>
            </div>
            
            <div className="stat-item">
              <div className="stat-number">
                <AnimatedNumber value={50} />+
              </div>
              <div className="stat-label">Happy Clients</div>
            </div>
            
            <div className="stat-item">
              <div className="stat-number">
                <AnimatedNumber value={98} />%
              </div>
              <div className="stat-label">Client Satisfaction</div>
            </div>
            
            <div className="stat-item">
              <div className="stat-number">
                <AnimatedNumber value={15} />+
              </div>
              <div className="stat-label">Industries Served</div>
            </div>
          </div>
        </div>
      </section>

      {/* Creative CTA */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-creative">
            <div className="cta-content">
              <h2>Ready to Write Your Story?</h2>
              <p>Let's collaborate to create something extraordinary that resonates with your audience</p>
              <div className="cta-buttons">
                <Link to="/contact" className="btn btn-primary-dark">
                  Start Your Journey
                  <Rocket size={20} />
                </Link>
                <Link to="/portfolio" className="btn btn-outline-dark">
                  See Our Stories
                </Link>
              </div>
            </div>
            <div className="cta-visual">
              <div className="cta-orb"></div>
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
        .about-page .hero-section {
          min-height: 80vh;
          display: flex;
          align-items: center;
          background: linear-gradient(135deg, 
            rgba(249, 247, 240, 0.9) 0%,
            rgba(244, 240, 232, 0.9) 100%);
          background-size: cover;
          position: relative;
          overflow: hidden;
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
          margin-bottom: 40px;
          line-height: 1.8;
          max-width: 600px;
        }
        
        .hero-subtitle strong {
          color: var(--dark-brown);
          font-weight: 600;
        }
        
        .hero-visual {
          position: absolute;
          top: 50%;
          right: 10%;
          transform: translateY(-50%);
          width: 400px;
          height: 400px;
          pointer-events: none;
        }
        
        .floating-circle {
          position: absolute;
          border-radius: 50%;
          animation: float 6s ease-in-out infinite;
        }
        
        .circle-1 {
          width: 200px;
          height: 200px;
          background: radial-gradient(circle, var(--medium-brown), transparent 70%);
          opacity: 0.1;
          animation-delay: 0s;
        }
        
        .circle-2 {
          width: 150px;
          height: 150px;
          background: radial-gradient(circle, var(--light-brown), transparent 70%);
          opacity: 0.1;
          top: 100px;
          left: 100px;
          animation-delay: -2s;
        }
        
        .circle-3 {
          width: 100px;
          height: 100px;
          background: radial-gradient(circle, var(--accent-gold), transparent 70%);
          opacity: 0.1;
          top: 200px;
          left: 50px;
          animation-delay: -4s;
        }
        
        .hero-orb {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 200px;
          height: 200px;
          background: linear-gradient(135deg, var(--white), var(--primary-cream));
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 20px 60px rgba(60, 74, 45, 0.1);
          border: 2px solid rgba(212, 200, 174, 0.3);
        }
        
        .orb-icon {
          color: var(--dark-brown);
          width: 80px;
          height: 80px;
        }
        
        /* Timeline Section */
        .timeline-section {
          background: var(--white);
        }
        
        .timeline {
          position: relative;
          max-width: 1000px;
          margin: 0 auto;
          padding: 40px 0;
        }
        
        .timeline::before {
          content: '';
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          width: 2px;
          height: 100%;
          background: linear-gradient(to bottom, 
            transparent,
            var(--medium-brown),
            var(--light-brown),
            transparent);
        }
        
        .timeline-item {
          display: flex;
          margin-bottom: 60px;
          position: relative;
          width: 100%;
        }
        
        .timeline-item.left {
          flex-direction: row-reverse;
          text-align: right;
        }
        
        .timeline-marker {
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          width: 40px;
          height: 40px;
          z-index: 2;
        }
        
        .marker-dot {
  width: 20px;
  height: 20px;
  background: var(--pure-white); /* Keep white */
  border: 3px solid var(--medium-brown); /* Changed from terracotta to medium-brown */
  border-radius: 50%;
  margin: 0 auto;
  position: relative;
  z-index: 2;
}
        
        .marker-line {
  position: absolute;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  width: 2px;
  height: 60px;
  background: var(--medium-brown); /* Changed from terracotta to medium-brown */
}
        
        .timeline-content {
          width: calc(50% - 60px);
          padding: 30px;
          background: var(--primary-cream);
          border-radius: 20px;
          box-shadow: 0 10px 30px var(--shadow);
          position: relative;
          border: 1px solid rgba(212, 200, 174, 0.3);
        }
        
        .timeline-year {
          font-size: 1.8rem;
          font-weight: 800;
          color: var(--medium-brown);
          margin-bottom: 10px;
        }
        
        .timeline-content h3 {
          font-size: 1.5rem;
          color: var(--dark-brown);
          margin-bottom: 10px;
        }
        
        .timeline-decoration {
          position: absolute;
          top: 20px;
          right: 20px;
          color: var(--medium-brown);
          opacity: 0.3;
        }
        
        .timeline-item.left .timeline-decoration {
          right: auto;
          left: 20px;
        }
        
        /* Philosophy Section */
        .philosophy-section {
          background: linear-gradient(135deg, var(--primary-cream) 0%, var(--secondary-cream) 100%);
        }
        
        .philosophy-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }
        
        .philosophy-visual {
          position: relative;
          height: 400px;
        }
        
        .philosophy-orb {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 200px;
          height: 200px;
          background: linear-gradient(135deg, var(--medium-brown), var(--accent-copper));
          border-radius: 50%;
          opacity: 0.1;
        }
        
        .philosophy-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
          position: relative;
          z-index: 2;
        }
        
        .grid-cell {
          background: var(--white);
          border-radius: 20px;
          height: 120px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 10px 30px var(--shadow);
          transition: all 0.3s ease;
        }
        
        .grid-cell:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 40px var(--shadow-hover);
        }
        
        .cell-1 { color: var(--medium-brown); }
        .cell-2 { color: var(--dark-brown); }
        .cell-3 { color: var(--light-brown); }
        .cell-4 { color: var(--accent-gold); }
        
        .philosophy-points {
          margin-top: 40px;
        }
        
        .philosophy-point {
          display: flex;
          gap: 20px;
          margin-bottom: 30px;
          padding: 20px;
          background: var(--white);
          border-radius: 15px;
          box-shadow: 0 5px 20px var(--shadow);
          border: 1px solid rgba(212, 200, 174, 0.3);
          transition: transform 0.3s ease;
        }
        
        .philosophy-point:hover {
          transform: translateX(10px);
        }
        
        .point-icon {
  width: 50px;
  height: 50px;
  background: var(--light-beige); /* Changed from primary-cream to light-beige */
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: var(--medium-brown); /* Changed from terracotta to medium-brown */
}
        
        .point-content h3 {
          font-size: 1.3rem;
          color: var(--dark-brown);
          margin-bottom: 8px;
        }
        
        /* Team Section */
        .team-intro {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: 60px;
          margin-bottom: 60px;
          align-items: start;
        }
        
        .team-stats {
          display: grid;
          gap: 20px;
        }
        
        .team-stat {
  text-align: center;
  padding: 20px;
  background: var(--pure-white); /* Changed to white */
  border-radius: 15px;
  box-shadow: 0 5px 20px var(--shadow);
  border: 1px solid var(--dark-beige);
}
        
        .stat-number {
  font-size: 2.5rem;
  font-weight: 800;
  color: var(--medium-brown); /* Changed to brown */
  margin-bottom: 5px;
}
        
        .stat-label {
          color: var(--text-white);
          font-size: 0.9rem;
          font-weight: 500;
        }
        
        .team-description {
          font-size: 1.2rem;
          color: var(--text-medium);
          line-height: 1.8;
        }
        
        .team-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 30px;
        }
        
        /* Values Section */
        .values-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 30px;
        }
        
        .value-card {
          background: var(--white);
          padding: 40px 30px;
          border-radius: 20px;
          box-shadow: 0 10px 30px var(--shadow);
          text-align: center;
          position: relative;
          overflow: hidden;
          border: 1px solid var(--dark-beige);
          transition: all 0.3s ease;
        }
        
        .value-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px var(--shadow-hover);
        }
        
        .value-icon-wrapper {
          position: relative;
          width: 80px;
          height: 80px;
          margin: 0 auto 25px;
        }
        
        .value-icon-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: var(--light-beige); /* Changed from value-color to light-beige */
  border-radius: 50%;
  opacity: 0.3; /* Reduced opacity */
}
        
        .value-icon {
  position: relative;
  z-index: 2;
  color: var(--medium-brown); /* Changed from value-color to medium-brown */
}
        
        .value-card h3 {
          font-size: 1.5rem;
          margin-bottom: 15px;
          color: var(--dark-brown);
        }
        
        .value-decoration {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 4px;
  background: linear-gradient(90deg, var(--medium-brown), transparent); /* Changed from value-color */
  opacity: 0;
  transition: opacity 0.3s ease;
}
        
        .value-card:hover .value-decoration {
          opacity: 1;
        }
        
        /* Stats Section */
        .stats-section {
  background: linear-gradient(135deg, var(--dark-brown) 0%, var(--chocolate-brown) 100%);
  color: var(--pure-white);
}
        
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 40px;
        }
        
        .stat-item {
  text-align: center;
  padding: 30px;
  background: rgba(255, 255, 255, 0.15); /* Semi-transparent white */
  border-radius: 20px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}
        
        .stat-main {
          grid-column: span 2;
        }
        
        .stat-number {
  font-size: 3.5rem;
  font-weight: 800;
  margin-bottom: 10px;
  color: var(--pure-white); /* White text */
}
        
        .stat-label {
          font-size: 1.1rem;
          opacity: 0.9;
        }
        
        .stat-bar {
          width: 100%;
          height: 6px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 3px;
          margin-top: 20px;
          overflow: hidden;
        }
        
        .stat-progress {
  width: 0%;
  height: 100%;
  background: linear-gradient(90deg, var(--light-beige), var(--accent-copper)); /* Beige to copper */
  border-radius: 3px;
  animation: progress 2s ease-out 0.5s forwards;
}
        
        /* CTA Section */
        .cta-creative {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
          padding: 60px;
          background: linear-gradient(135deg, var(--primary-cream) 0%, var(--secondary-cream) 100%);
          border-radius: 30px;
          position: relative;
          overflow: hidden;
        }
        
        .cta-content h2 {
          font-size: 2.8rem;
          color: var(--dark-brown);
          margin-bottom: 20px;
        }
        
        .cta-content p {
          font-size: 1.2rem;
          color: var(--text-medium);
          margin-bottom: 30px;
          line-height: 1.6;
        }
        
        .cta-buttons {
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
        
        .cta-visual {
          position: relative;
          height: 300px;
        }
        
        .cta-orb {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 200px;
          height: 200px;
          background: linear-gradient(135deg, var(--medium-brown), var(--accent-copper));
          border-radius: 50%;
          opacity: 0.1;
        }
        
        .cta-sparkles {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          display: flex;
          gap: 20px;
          color: var(--medium-brown);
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
        
        @keyframes progress {
          to { width: 100%; }
        }
        
        @keyframes sparkle {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.2); }
        }
        
        /* Responsive Design */
        @media (max-width: 1200px) {
          .hero-title {
            font-size: 3.2rem;
          }
          
          .philosophy-content {
            grid-template-columns: 1fr;
            gap: 60px;
          }
          
          .team-intro {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }
        
        @media (max-width: 992px) {
          .hero-visual {
            display: none;
          }
          
          .timeline::before {
            left: 30px;
          }
          
          .timeline-item {
            flex-direction: row !important;
            text-align: left;
          }
          
          .timeline-marker {
            left: 30px;
          }
          
          .timeline-content {
            width: calc(100% - 80px);
            margin-left: 60px;
          }
          
          .timeline-decoration {
            right: 20px;
            left: auto;
          }
          
          .cta-creative {
            grid-template-columns: 1fr;
            text-align: center;
            padding: 40px;
          }
          
          .cta-visual {
            height: 200px;
          }
        }
        
        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.5rem;
          }
          
          .hero-subtitle {
            font-size: 1.1rem;
          }
          
          .stats-grid {
            grid-template-columns: 1fr;
          }
          
          .stat-main {
            grid-column: span 1;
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
          
          .timeline-content {
            padding: 20px;
          }
          
          .team-grid {
            grid-template-columns: 1fr;
          }
          
          .values-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default About;