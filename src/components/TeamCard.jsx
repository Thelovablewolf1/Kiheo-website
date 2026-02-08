import React from 'react';
import { Linkedin, Mail } from 'lucide-react';

const TeamCard = ({ name, role, image, bio, linkedin, email }) => {
  return (
    <div className="team-card">
      <div className="team-image">
        <img 
          src={image} 
          alt={name}
          loading="lazy"
        />
      </div>
      <div className="team-info">
        <h3>{name}</h3>
        <p className="team-role">{role}</p>
        <p className="team-bio">{bio}</p>
        <div className="team-social">
          {linkedin && (
            <a href={linkedin} aria-label={`${name}'s LinkedIn`}>
              <Linkedin size={20} />
            </a>
          )}
          {email && (
            <a href={`mailto:${email}`} aria-label={`Email ${name}`}>
              <Mail size={20} />
            </a>
          )}
        </div>
      </div>

      <style jsx>{`
        .team-card {
          background: var(--white);
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 10px 30px var(--shadow);
          transition: all 0.3s ease;
          height: 100%;
          border: 1px solid rgba(212, 200, 174, 0.3);
        }
        
        .team-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px var(--shadow-hover);
        }
        
        .team-image {
          height: 300px;
          overflow: hidden;
        }
        
        .team-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }
        
        .team-card:hover .team-image img {
          transform: scale(1.05);
        }
        
        .team-info {
          padding: 30px;
        }
        
        .team-info h3 {
          font-size: 1.5rem;
          margin-bottom: 5px;
          color: var(--dark-brown);
        }
        
        .team-role {
          color: var(--medium-brown);
          font-weight: 500;
          margin-bottom: 15px;
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        
        .team-bio {
          color: var(--text-medium);
          line-height: 1.6;
          margin-bottom: 20px;
        }
        
        .team-social {
          display: flex;
          gap: 15px;
        }
        
        .team-social a {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          background-color: var(--primary-cream);
          border-radius: 50%;
          color: var(--dark-brown);
          transition: all 0.3s ease;
        }
        
        .team-social a:hover {
          background-color: var(--dark-brown);
          color: var(--white);
        }
        
        @media (max-width: 768px) {
          .team-image {
            height: 250px;
          }
          
          .team-info {
            padding: 20px;
          }
        }
      `}</style>
    </div>
  );
};

export default TeamCard;