import React, { useState, useEffect } from 'react';
import ProjectCard from '../components/ProjectCard';
import { Star, Quote, Sparkles, Zap, Filter, ExternalLink, Play, ChevronRight, Award, TrendingUp, Users, Target } from 'lucide-react';
import { Link } from 'react-router-dom';

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeFilter, setActiveFilter] = useState('all');
  const [hoveredProject, setHoveredProject] = useState(null);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'masonry'

  const projects = [
    {
      id: 1,
      title: 'EcoStore Revolution',
      category: 'branding',
      industry: 'E-commerce',
      image: '/images/project-1.jpg',
      description: 'Complete brand overhaul for sustainable e-commerce platform with 300% growth in 6 months.',
      link: '#',
      color: 'var(--light-brown)',
      stats: { growth: '300%', timeline: '3 Months' },
      tags: ['Brand Identity', 'E-commerce', 'Sustainability']
    },
    {
      id: 2,
      title: 'TechCorp Dashboard',
      category: 'web',
      industry: 'Technology',
      image: '/images/project-2.jpg',
      description: 'Custom enterprise dashboard solution with real-time analytics and AI-powered insights.',
      link: '#',
      color: 'var(--medium-brown)',
      stats: { users: '50K+', efficiency: '40%' },
      tags: ['Dashboard', 'Analytics', 'Enterprise']
    },
    {
      id: 3,
      title: 'HealthWell App',
      category: 'uiux',
      industry: 'Healthcare',
      image: '/images/project-3.jpg',
      description: 'Mobile health platform with telemedicine features and personalized wellness tracking.',
      link: '#',
      color: 'var(--dark-brown)',
      stats: { downloads: '1M+', rating: '4.9' },
      tags: ['Mobile App', 'Healthcare', 'UI/UX']
    },
    {
      id: 4,
      title: 'LuxeHotel Experience',
      category: 'web',
      industry: 'Hospitality',
      image: '/images/project-1.jpg',
      description: 'Premium booking platform for luxury hotels with immersive virtual tours.',
      link: '#',
      color: 'var(--accent-gold)',
      stats: { bookings: '200%', rating: '5.0' },
      tags: ['Booking System', 'Luxury', 'Immersive']
    },
    {
      id: 5,
      title: 'FreshMarket Branding',
      category: 'branding',
      industry: 'Retail',
      image: '/images/project-2.jpg',
      description: 'Organic grocery delivery service rebrand with focus on community and sustainability.',
      link: '#',
      color: 'var(--light-olive)',
      stats: { growth: '150%', reach: '10 Cities' },
      tags: ['Organic', 'Retail', 'Community']
    },
    {
      id: 6,
      title: 'FinancePro Mobile',
      category: 'uiux',
      industry: 'Finance',
      image: '/images/project-3.jpg',
      description: 'Investment tracking app with AI-powered recommendations and portfolio management.',
      link: '#',
      color: 'var(--accent-copper)',
      stats: { users: '500K+', accuracy: '98%' },
      tags: ['Finance', 'Mobile', 'AI']
    },
    {
      id: 7,
      title: 'EduTech Platform',
      category: 'web',
      industry: 'Education',
      image: '/images/project-1.jpg',
      description: 'Interactive learning platform with gamification and personalized learning paths.',
      link: '#',
      color: 'var(--light-brown)',
      stats: { students: '100K+', completion: '85%' },
      tags: ['Education', 'Gamification', 'Platform']
    },
    {
      id: 8,
      title: 'Artisan Collective',
      category: 'branding',
      industry: 'Creative',
      image: '/images/project-2.jpg',
      description: 'Digital marketplace for independent artists with focus on storytelling and community.',
      link: '#',
      color: 'var(--medium-brown)',
      stats: { artists: '500+', sales: '2M+' },
      tags: ['Marketplace', 'Creative', 'Community']
    }
  ];

  const categories = [
    { id: 'all', name: 'All Projects', icon: Sparkles, count: projects.length },
    { id: 'branding', name: 'Brand Identity', icon: Award, count: projects.filter(p => p.category === 'branding').length },
    { id: 'web', name: 'Web Development', icon: Zap, count: projects.filter(p => p.category === 'web').length },
    { id: 'uiux', name: 'UI/UX Design', icon: Target, count: projects.filter(p => p.category === 'uiux').length },
    { id: 'marketing', name: 'Digital Marketing', icon: TrendingUp, count: 6 }
  ];

  const filters = [
    { id: 'all', name: 'All Industries' },
    { id: 'ecommerce', name: 'E-commerce' },
    { id: 'technology', name: 'Technology' },
    { id: 'healthcare', name: 'Healthcare' },
    { id: 'finance', name: 'Finance' },
    { id: 'education', name: 'Education' }
  ];

  const testimonials = [
    {
      quote: "Kiheo transformed our digital presence completely. The creative vision and technical execution were beyond our expectations.",
      author: "Sarah Mitchell",
      role: "CEO, TechGrowth Inc.",
      rating: 5,
      project: "TechCorp Dashboard"
    },
    {
      quote: "Working with Kiheo was a transformative experience. They understood our vision and delivered beyond what we imagined.",
      author: "James Rodriguez",
      role: "Marketing Director, InnovateLabs",
      rating: 5,
      project: "EcoStore Revolution"
    },
    {
      quote: "The attention to detail and creative approach brought our brand story to life in ways we never thought possible.",
      author: "Emma Chen",
      role: "Founder, Artisan Collective",
      rating: 5,
      project: "Artisan Collective"
    }
  ];

  const stats = [
    { number: '150+', label: 'Projects Completed', icon: Award },
    { number: '98%', label: 'Client Satisfaction', icon: Star },
    { number: '40%', label: 'Average Growth', icon: TrendingUp },
    { number: '50+', label: 'Happy Clients', icon: Users }
  ];

  const filteredProjects = activeCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  const featuredProject = projects[0];

  return (
    <div className="portfolio-page">
      {/* Animated Hero Section */}
      <section className="hero-section bg-pattern">
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              <Sparkles size={16} />
              <span>Our Creative Portfolio</span>
            </div>
            
            <h1 className="hero-title">
              <span className="hero-line">Where Ideas Become</span>
              <span className="hero-line">
                <span className="hero-highlight">Digital</span> Masterpieces
                <Zap className="hero-zap" />
              </span>
            </h1>
            
            <p className="hero-subtitle">
              Explore our collection of <strong>innovative projects</strong> that showcase our 
              expertise in transforming visions into impactful digital experiences.
            </p>
            
            <div className="hero-stats">
              {stats.map((stat, index) => (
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
          </div>
          
          <div className="hero-visual">
            <div className="floating-shape shape-1"></div>
            <div className="floating-shape shape-2"></div>
            <div className="floating-shape shape-3"></div>
            <div className="project-preview">
              <div className="preview-screen">
                <div className="screen-content">
                  <div className="app-bar"></div>
                  <div className="app-grid">
                    {[...Array(9)].map((_, i) => (
                      <div key={i} className="grid-cell"></div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="preview-frame"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Project Highlight */}
      <section className="section featured-section">
        <div className="container">
          <div className="section-title">
            <div className="title-badge">
              <Award size={16} />
              <span>Featured Project</span>
            </div>
            <h2>Project Spotlight</h2>
            <p>A closer look at one of our most impactful projects</p>
          </div>
          
          <div className="featured-project">
            <div className="featured-visual">
              <div className="project-showcase">
                <div className="showcase-main">
                  <div className="main-image"></div>
                  <div className="project-stats">
                    <div className="stat">
                      <div className="stat-value">{featuredProject.stats.growth}</div>
                      <div className="stat-label">Growth</div>
                    </div>
                    <div className="stat">
                      <div className="stat-value">{featuredProject.stats.timeline}</div>
                      <div className="stat-label">Timeline</div>
                    </div>
                  </div>
                </div>
                <div className="showcase-thumbnails">
                  <div className="thumbnail"></div>
                  <div className="thumbnail"></div>
                  <div className="thumbnail"></div>
                </div>
              </div>
            </div>
            
            <div className="featured-content">
              <div className="project-meta">
                <span className="project-category">{featuredProject.industry}</span>
                <span className="project-year">2023</span>
              </div>
              
              <h2>{featuredProject.title}</h2>
              <p className="project-description">{featuredProject.description}</p>
              
              <div className="project-tags">
                {featuredProject.tags.map((tag, index) => (
                  <span key={index} className="tag">{tag}</span>
                ))}
              </div>
              
              <div className="project-achievements">
                <div className="achievement">
                  <Award size={20} />
                  <span>Winner - Design Excellence Award 2023</span>
                </div>
                <div className="achievement">
                  <TrendingUp size={20} />
                  <span>300% increase in customer engagement</span>
                </div>
              </div>
              
              <div className="project-actions">
                <a href={featuredProject.link} className="btn btn-primary-dark">
                  View Case Study
                  <ExternalLink size={20} />
                </a>
                <button className="btn btn-outline-dark">
                  <Play size={20} />
                  Watch Demo
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Filter & Grid */}
      <section className="section portfolio-section">
        <div className="container">
          <div className="portfolio-header">
            <div className="header-content">
              <h2>Explore Our Work</h2>
              <p>Browse through our diverse portfolio of successful projects</p>
            </div>
            
            <div className="view-controls">
              <button 
                className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
              >
                Grid View
              </button>
              <button 
                className={`view-btn ${viewMode === 'masonry' ? 'active' : ''}`}
                onClick={() => setViewMode('masonry')}
              >
                Masonry View
              </button>
            </div>
          </div>
          
          {/* Category Filter */}
          <div className="category-filter">
            <div className="filter-header">
              <Filter size={20} />
              <span>Filter by Service</span>
            </div>
            <div className="category-buttons">
              {categories.map((category) => {
                const IconComponent = category.icon;
                return (
                  <button
                    key={category.id}
                    className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
                    onClick={() => setActiveCategory(category.id)}
                  >
                    <div className="btn-icon">
                      <IconComponent size={18} />
                    </div>
                    <span className="btn-text">{category.name}</span>
                    <span className="btn-count">{category.count}</span>
                  </button>
                );
              })}
            </div>
          </div>
          
          {/* Industry Filter */}
          <div className="industry-filter">
            <div className="filter-tags">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  className={`filter-tag ${activeFilter === filter.id ? 'active' : ''}`}
                  onClick={() => setActiveFilter(filter.id)}
                >
                  {filter.name}
                </button>
              ))}
            </div>
          </div>
          
          {/* Projects Grid */}
          <div className={`projects-grid ${viewMode}`}>
            {filteredProjects.map((project, index) => (
              <div 
                key={project.id}
                className="project-wrapper"
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                <ProjectCard 
                  title={project.title}
                  category={project.industry}
                  image={project.image}
                  description={project.description}
                  link={project.link}
                />
                
                {/* Project Overlay Info */}
                <div className={`project-overlay-info ${hoveredProject === project.id ? 'visible' : ''}`}>
                  <div className="overlay-content">
                    <div className="project-metrics">
                      {Object.entries(project.stats).map(([key, value]) => (
                        <div key={key} className="metric">
                          <div className="metric-value">{value}</div>
                          <div className="metric-label">{key}</div>
                        </div>
                      ))}
                    </div>
                    <div className="project-actions">
                      <a href={project.link} className="action-btn">
                        <ExternalLink size={18} />
                        <span>View Details</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="portfolio-cta">
            <p>Looking for something specific? Let's discuss your project requirements.</p>
            <Link to="/contact" className="btn btn-outline-dark">
              Start a Conversation
              <ChevronRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section testimonials-section bg-pattern">
        <div className="container">
          <div className="section-title">
            <div className="title-badge">
              <Quote size={16} />
              <span>Client Testimonials</span>
            </div>
            <h2>What Our Clients Say</h2>
            <p>Real feedback from businesses we've helped transform</p>
          </div>
          
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="testimonial-header">
                  <div className="client-info">
                    <div className="client-avatar">
                      {testimonial.author.charAt(0)}
                    </div>
                    <div className="client-details">
                      <h4>{testimonial.author}</h4>
                      <p>{testimonial.role}</p>
                    </div>
                  </div>
                  <div className="project-badge">
                    {testimonial.project}
                  </div>
                </div>
                
                <div className="testimonial-content">
                  <Quote size={24} className="quote-icon" />
                  <p className="quote-text">{testimonial.quote}</p>
                </div>
                
                <div className="testimonial-footer">
                  <div className="rating">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <div className="testimonial-link">
                    <a href="#">View Case Study →</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Teaser */}
      <section className="section process-teaser">
        <div className="container">
          <div className="teaser-content">
            <div className="teaser-text">
              <h2>Our Creative Process</h2>
              <p>Discover how we transform ideas into exceptional digital experiences</p>
              <Link to="/services" className="btn btn-primary-dark">
                Explore Our Process
                <ChevronRight size={20} />
              </Link>
            </div>
            <div className="teaser-visual">
              <div className="process-steps">
                <div className="step">
                  <div className="step-number">01</div>
                  <div className="step-content">
                    <h3>Discover</h3>
                    <p>Research & Strategy</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-number">02</div>
                  <div className="step-content">
                    <h3>Design</h3>
                    <p>Creative Exploration</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-number">03</div>
                  <div className="step-content">
                    <h3>Develop</h3>
                    <p>Technical Execution</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-number">04</div>
                  <div className="step-content">
                    <h3>Deliver</h3>
                    <p>Launch & Optimize</p>
                  </div>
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
              <h2>Ready to Create Something Amazing?</h2>
              <p>Let's collaborate on your next project and create digital experiences that make an impact.</p>
              <div className="cta-buttons">
                <Link to="/contact" className="btn btn-primary-dark">
                  Start Your Project
                  <Sparkles size={20} />
                </Link>
                <Link to="/services" className="btn btn-outline-dark">
                  Explore Services
                </Link>
              </div>
            </div>
            <div className="cta-visual">
              <div className="cta-orb">
                <Sparkles size={32} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .portfolio-page .hero-section {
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
        
        .hero-visual {
          position: absolute;
          top: 50%;
          right: 5%;
          transform: translateY(-50%);
          width: 40%;
          height: 60%;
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
        
        .project-preview {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 300px;
          height: 400px;
        }
        
        .preview-screen {
          width: 100%;
          height: 100%;
          background: var(--white);
          border-radius: 20px;
          box-shadow: 0 30px 60px rgba(60, 74, 45, 0.2);
          overflow: hidden;
          position: relative;
          z-index: 2;
        }
        
        .screen-content {
          padding: 20px;
        }
        
        .app-bar {
          height: 40px;
          background: var(--primary-cream);
          border-radius: 10px;
          margin-bottom: 20px;
        }
        
        .app-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
        }
        
        .grid-cell {
          height: 60px;
          background: linear-gradient(135deg, var(--primary-cream), var(--secondary-cream));
          border-radius: 10px;
        }
        
        .preview-frame {
          position: absolute;
          top: -20px;
          left: -20px;
          right: -20px;
          bottom: -20px;
          border: 2px solid var(--medium-brown);
          border-radius: 30px;
          opacity: 0.2;
          animation: pulse 3s ease-in-out infinite;
        }
        
        /* Featured Section */
        .featured-section {
          background: var(--white);
        }
        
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
        
        .featured-project {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          background: var(--primary-cream);
          border-radius: 30px;
          padding: 60px;
          box-shadow: 0 20px 60px var(--shadow);
          border: 1px solid rgba(212, 200, 174, 0.3);
        }
        
        .featured-visual {
          position: relative;
        }
        
        .project-showcase {
          background: var(--white);
          border-radius: 20px;
          padding: 30px;
          box-shadow: 0 10px 30px var(--shadow);
        }
        
        .showcase-main {
          height: 300px;
          background: linear-gradient(135deg, var(--light-brown),var(--coffee-brown));
          border-radius: 15px;
          margin-bottom: 20px;
          position: relative;
        }
        
        .project-stats {
          display: flex;
          gap: 20px;
          position: absolute;
          bottom: 20px;
          left: 20px;
        }
        
        .stat {
  background: var(--pure-white);
  padding: 15px;
  border-radius: 12px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}
        
       .stat-value {
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--medium-brown); /* Brown text */
}
        
        .stat-label {
  font-size: 0.9rem;
  color: var(--text-medium);
}
        
        .showcase-thumbnails {
          display: flex;
          gap: 10px;
        }
        
        .thumbnail {
          flex: 1;
          height: 80px;
          background: var(--secondary-cream);
          border-radius: 10px;
        }
        
        .featured-content {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        
        .project-meta {
          display: flex;
          gap: 15px;
          align-items: center;
        }
        
        .project-category {
          padding: 6px 16px;
          background: var(--medium-brown);
          color: var(--white);
          border-radius: 20px;
          font-size: 0.9rem;
          font-weight: 600;
        }
        
        .project-year {
          color: var(--text-light);
          font-size: 0.9rem;
        }
        
        .featured-content h2 {
          font-size: 2.5rem;
          color: var(--dark-brown);
        }
        
        .project-description {
          color: var(--text-medium);
          line-height: 1.8;
          font-size: 1.1rem;
        }
        
        .project-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
        
        .tag {
          padding: 6px 12px;
          background: var(--white);
          border: 1px solid var(--sand);
          border-radius: 15px;
          font-size: 0.9rem;
          color: var(--text-medium);
        }
        
        .project-achievements {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        
        .achievement {
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--text-medium);
        }
        
        .achievement svg {
          color: var(--medium-brown);
        }
        
        .project-actions {
          display: flex;
          gap: 15px;
          margin-top: 20px;
        }
        
        .btn-primary {
          background: linear-gradient(135deg, var(--medium-brown), var(--accent-copper));
          color: var(--white);
          border: none;
        }
        
        .btn-primary:hover {
          background: linear-gradient(135deg, var(--accent-copper), var(--medium-brown));
        }
        
        /* Portfolio Filter Section */
        .portfolio-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 40px;
        }
        
        .header-content h2 {
          font-size: 2.5rem;
          color: var(--dark-brown);
          margin-bottom: 10px;
        }
        
        .view-controls {
          display: flex;
          gap: 10px;
          background: var(--primary-cream);
          padding: 5px;
          border-radius: 25px;
        }
        
        .view-btn {
          padding: 10px 24px;
          background: none;
          border: none;
          border-radius: 20px;
          color: var(--text-medium);
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .view-btn.active {
          background: var(--white);
          color: var(--dark-brown);
          box-shadow: 0 5px 15px var(--shadow);
        }
        
        .category-filter {
          margin-bottom: 30px;
        }
        
        .filter-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 20px;
          color: var(--text-medium);
          font-weight: 600;
        }
        
        .category-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
        
        .category-btn {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 24px;
          background: var(--primary-cream);
          border: 2px solid transparent;
          border-radius: 25px;
          color: var(--text-medium);
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .category-btn:hover {
          background: var(--white);
          border-color: var(--sand);
        }
        
        .category-btn.active {
          background: var(--white);
          border-color: var(--medium-brown);
          color: var(--medium-brown);
          box-shadow: 0 5px 15px rgba(192, 108, 82, 0.1);
        }
        
        .btn-icon {
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .btn-count {
          background: var(--sand);
          padding: 2px 8px;
          border-radius: 10px;
          font-size: 0.8rem;
        }
        
        .category-btn.active .btn-count {
          background: var(--medium-brown);
          color: var(--white);
        }
        
        .industry-filter {
          margin-bottom: 40px;
        }
        
        .filter-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
        
        .filter-tag {
          padding: 8px 20px;
          background: var(--primary-cream);
          border: 2px solid transparent;
          border-radius: 20px;
          color: var(--text-medium);
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .filter-tag:hover {
          background: var(--white);
          border-color: var(--sand);
        }
        
        .filter-tag.active {
          background: var(--white);
          border-color: var(--dark-brown);
          color: var(--dark-brown);
        }
        
        /* Projects Grid */
        .projects-grid {
          margin-bottom: 60px;
        }
        
        .projects-grid.grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 30px;
        }
        
        .projects-grid.masonry {
          column-count: 3;
          column-gap: 30px;
        }
        
        .projects-grid.masonry .project-wrapper {
          break-inside: avoid;
          margin-bottom: 30px;
        }
        
        .project-wrapper {
          position: relative;
          border-radius: 20px;
          overflow: hidden;
          transition: all 0.3s ease;
        }
        
        .project-wrapper:hover {
          transform: translateY(-10px);
          box-shadow: 0 30px 60px var(--shadow-hover);
        }
        
        .project-overlay-info {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(to top, rgba(60, 74, 45, 0.95), transparent 50%);
          opacity: 0;
          transition: opacity 0.3s ease;
          display: flex;
          align-items: flex-end;
          padding: 30px;
          pointer-events: none;
        }
        
        .project-overlay-info.visible {
          opacity: 1;
          pointer-events: all;
        }
        
        .overlay-content {
          color: var(--white);
          width: 100%;
        }
        
        .project-metrics {
          display: flex;
          gap: 20px;
          margin-bottom: 20px;
        }
        
        .metric {
          text-align: center;
        }
        
        .metric-value {
          font-size: 1.5rem;
          font-weight: 800;
          margin-bottom: 5px;
        }
        
        .metric-label {
          font-size: 0.9rem;
          opacity: 0.8;
          text-transform: capitalize;
        }
        
        .project-actions {
          display: flex;
          gap: 10px;
        }
        
        .action-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          background: var(--white);
          color: var(--dark-brown);
          border-radius: 25px;
          text-decoration: none;
          font-weight: 600;
          transition: all 0.3s ease;
        }
        
        .action-btn:hover {
          background: var(--primary-cream);
          transform: translateX(5px);
        }
        
        .portfolio-cta {
          text-align: center;
          padding: 40px;
          background: var(--primary-cream);
          border-radius: 20px;
          border: 2px dashed var(--medium-brown);
        }
        
        .portfolio-cta p {
          color: var(--text-medium);
          margin-bottom: 20px;
          font-size: 1.1rem;
        }
        
        /* Testimonials */
        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 30px;
        }
        
        .testimonial-card {
          background: var(--white);
          padding: 30px;
          border-radius: 20px;
          box-shadow: 0 10px 30px var(--shadow);
          border: 1px solid rgba(212, 200, 174, 0.3);
        }
        
        .testimonial-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 20px;
        }
        
        .client-info {
          display: flex;
          align-items: center;
          gap: 15px;
        }
        
        .client-avatar {
          width: 50px;
          height: 50px;
          background: linear-gradient(135deg, var(--medium-brown), var(--accent-copper));
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--white);
          font-weight: 600;
          font-size: 1.2rem;
        }
        
        .client-details h4 {
          font-size: 1.2rem;
          color: var(--dark-brown);
          margin-bottom: 5px;
        }
        
        .client-details p {
          color: var(--text-light);
          font-size: 0.9rem;
        }
        
        .project-badge {
          padding: 6px 16px;
          background: var(--primary-cream);
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--medium-brown);
        }
        
        .testimonial-content {
          position: relative;
          padding-left: 30px;
        }
        
        .quote-icon {
          position: absolute;
          top: 0;
          left: 0;
          color: var(--medium-brown);
          opacity: 0.2;
        }
        
        .quote-text {
          color: var(--text-medium);
          line-height: 1.8;
          font-size: 1.1rem;
        }
        
        .testimonial-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 20px;
          padding-top: 20px;
          border-top: 1px solid var(--primary-cream);
        }
        
        .rating {
          display: flex;
          gap: 4px;
          color: var(--accent-gold);
        }
        
        .testimonial-link a {
          color: var(--medium-brown);
          text-decoration: none;
          font-weight: 600;
          font-size: 0.9rem;
        }
        
        /* Process Teaser */
        .process-teaser {
  background: linear-gradient(135deg, var(--dark-brown) 0%, var(--chocolate-brown) 100%);
  color: var(--pure-white);
}
        
        .teaser-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }
        
        .teaser-text h2 {
          font-size: 2.5rem;
          margin-bottom: 20px;
        }
        
        .teaser-text p {
          margin-bottom: 30px;
          opacity: 0.9;
        }
        
        .process-steps {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }
        
        .step {
  background: rgba(255, 255, 255, 0.15);
  padding: 20px;
  border-radius: 15px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}
        
        .step-number {
          font-size: 2rem;
          font-weight: 800;
          opacity: 0.5;
          margin-bottom: 10px;
        }
        
        .step-content h3 {
          font-size: 1.2rem;
          margin-bottom: 5px;
        }
        
        .step-content p {
          font-size: 0.9rem;
          opacity: 0.7;
        }
        
        /* Final CTA */
        .final-cta {
          background: var(--white);
        }
        
        .cta-container {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 60px;
          align-items: center;
          padding: 60px;
          background: var(--primary-cream);
          border-radius: 30px;
        }
        
        .cta-content h2 {
          font-size: 2.8rem;
          color: var(--dark-brown);
          margin-bottom: 20px;
        }
        
        .cta-content p {
          color: var(--text-medium);
          margin-bottom: 30px;
          font-size: 1.2rem;
        }
        
        .cta-buttons {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
        }
        
        .cta-visual {
          display: flex;
          justify-content: center;
        }
        
        .cta-orb {
          width: 150px;
          height: 150px;
          background: linear-gradient(135deg, var(--medium-brown), var(--accent-copper));
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--white);
          animation: float 3s ease-in-out infinite;
        }
        
        /* Animations */
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.3; transform: scale(1.05); }
        }
        
        /* Responsive Design */
        @media (max-width: 1200px) {
          .hero-title {
            font-size: 3.2rem;
          }
          
          .hero-visual {
            display: none;
          }
          
          .featured-project {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          
          .projects-grid.masonry {
            column-count: 2;
          }
        }
        
        @media (max-width: 992px) {
          .portfolio-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 20px;
          }
          
          .teaser-content {
            grid-template-columns: 1fr;
            text-align: center;
          }
          
          .cta-container {
            grid-template-columns: 1fr;
            text-align: center;
            padding: 40px;
          }
          
          .cta-buttons {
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
          
          .projects-grid.grid,
          .projects-grid.masonry {
            grid-template-columns: 1fr;
            column-count: 1;
          }
          
          .testimonials-grid {
            grid-template-columns: 1fr;
          }
          
          .process-steps {
            grid-template-columns: 1fr;
          }
          
          .category-buttons {
            flex-direction: column;
          }
          
          .category-btn {
            justify-content: space-between;
          }
          
          .project-actions {
            flex-direction: column;
          }
          
          .project-actions .btn {
            width: 100%;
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
          
          .featured-project {
            padding: 30px;
          }
          
          .featured-content h2 {
            font-size: 2rem;
          }
          
          .testimonial-card {
            padding: 20px;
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
      `}</style>
    </div>
  );
};

export default Portfolio;