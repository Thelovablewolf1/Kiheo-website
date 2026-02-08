import React from 'react';
import { ExternalLink } from 'lucide-react';

const ProjectCard = ({ title, category, image, description, link }) => {
  return (
    <div className="project-card">
      <div className="project-image">
        <img 
          src={image} 
          alt={title}
          loading="lazy"
        />
        <div className="project-overlay">
          <a href={link} className="project-link" aria-label={`View ${title}`}>
            <ExternalLink size={24} />
          </a>
        </div>
      </div>
      <div className="project-info">
        <span className="project-category">{category}</span>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>

      <style jsx>{`
        .project-card {
          background: var(--white);
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 10px 30px var(--shadow);
          transition: all 0.3s ease;
          height: 100%;
          border: 1px solid rgba(212, 200, 174, 0.3);
        }
        
        .project-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px var(--shadow-hover);
        }
        
        .project-image {
          height: 250px;
          position: relative;
          overflow: hidden;
        }
        
        .project-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }
        
        .project-card:hover .project-image img {
          transform: scale(1.05);
        }
        
        .project-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(107, 79, 58, 0.9);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        
        .project-card:hover .project-overlay {
          opacity: 1;
        }
        
        .project-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 60px;
          height: 60px;
          background-color: var(--white);
          border-radius: 50%;
          color: var(--dark-brown);
          transition: all 0.3s ease;
        }
        
        .project-link:hover {
          background-color: var(--primary-cream);
          transform: scale(1.1);
        }
        
        .project-info {
          padding: 30px;
        }
        
        .project-category {
          display: inline-block;
          padding: 6px 16px;
          background-color: var(--primary-cream);
          color: var(--dark-brown);
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
          margin-bottom: 15px;
        }
        
        .project-info h3 {
          font-size: 1.5rem;
          margin-bottom: 10px;
          color: var(--dark-brown);
        }
        
        .project-info p {
          color: var(--text-medium);
          line-height: 1.6;
        }
        
        @media (max-width: 768px) {
          .project-image {
            height: 200px;
          }
          
          .project-info {
            padding: 20px;
          }
        }
      `}</style>
    </div>
  );
};

export default ProjectCard;