import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Shield, Car, Globe, Check, ArrowRight } from 'lucide-react';
import { servicesContent } from '../../content/servicesContent';
import './Services.css';

const Services: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'heart': return <Heart size={32} />;
      case 'shield': return <Shield size={32} />;
      case 'car': return <Car size={32} />;
      case 'globe': return <Globe size={32} />;
      default: return <Shield size={32} />;
    }
  };

  const getColorClass = (color: string) => {
    switch (color) {
      case 'blue': return 'service-blue';
      case 'green': return 'service-green';
      case 'orange': return 'service-orange';
      case 'purple': return 'service-purple';
      default: return 'service-blue';
    }
  };

  return (
    <div className="services">
      {/* Hero Section */}
      <section className="services-hero">
        <div className="container">
          <h1 className="section-title animate-text">{servicesContent.title}</h1>
          <p className="section-subtitle animate-text-delay-1">{servicesContent.subtitle}</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="services-grid-section">
        <div className="container">
          <div className="services-grid">
            {servicesContent.services.map((service, index) => (
              <div key={index} className={`service-card ${getColorClass(service.color)} animate-div`}>
                <div className="service-icon">
                  {getIcon(service.icon)}
                </div>
                <h3 className="service-title animate-text">{service.title}</h3>
                <p className="service-description animate-text-delay-1">{service.description}</p>
                <ul className="service-features">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="service-feature">
                      <Check size={16} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="service-cta">
                  Get Quote
                  <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="services-cta">
        <div className="container">
          <div className="cta-content animate-div">
            <h2 className="cta-title animate-text">{servicesContent.cta.title}</h2>
            <p className="cta-description animate-text-delay-1">{servicesContent.cta.description}</p>
            <Link to="/contact" className="btn-primary">
              {servicesContent.cta.buttonText}
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;