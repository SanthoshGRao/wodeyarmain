import React from 'react';
import { Link } from 'react-router-dom';
import { Users, UserCheck, Clock, DollarSign, ArrowRight, Star } from 'lucide-react';
import { homeContent } from '../../content/homeContent';
import './Home.css';

const Home: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'users': return <Users size={32} />;
      case 'user-check': return <UserCheck size={32} />;
      case 'clock': return <Clock size={32} />;
      case 'dollar-sign': return <DollarSign size={32} />;
      default: return <Star size={32} />;
    }
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title animate-text">
              Welcome to <span className="brand-text">Wodeyar Insurance Marketing  </span>
            </h1>
            <h2 className="hero-subtitle animate-text-delay-1">{homeContent.hero.title}</h2>
            <p className="hero-description animate-text-delay-2">{homeContent.hero.subtitle}</p>
            <div className="hero-actions animate-div-delay-1">
              <Link to="/contact" className="btn-primary">
                {homeContent.hero.cta}
                <ArrowRight size={20} />
              </Link>
              <Link to="/services" className="btn-secondary">
                Our Services
              </Link>
            </div>
          </div>
          <div className="hero-image animate-div-delay-2">
            <img 
              src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg" 
              alt="Insurance Protection" 
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title animate-text">{homeContent.features.title}</h2>
          <div className="features-grid">
            {homeContent.features.items.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">
                  {getIcon(feature.icon)}
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      {/* <section className="stats">
        <div className="container">
          <div className="stats-grid animate-div">
            {homeContent.stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content animate-div">
            <h2 className="cta-title animate-text">{homeContent.cta.title}</h2>
            <p className="cta-description animate-text-delay-1">{homeContent.cta.description}</p>
            <Link to="/teamlead" className="btn-primary">
              {homeContent.cta.buttonText}
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;