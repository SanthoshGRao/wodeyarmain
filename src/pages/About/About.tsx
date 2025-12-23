import React from 'react';
import { Shield, Award, Heart, Lightbulb } from 'lucide-react';
import { aboutContent } from '../../content/aboutContent';
import './About.css';

const About: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'shield': return <Shield size={32} />;
      case 'award': return <Award size={32} />;
      case 'heart': return <Heart size={32} />;
      case 'lightbulb': return <Lightbulb size={32} />;
      default: return <Shield size={32} />;
    }
  };

  return (
    <div className="about">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-content">
            <h1 className="about-title animate-text">{aboutContent.hero.title}</h1>
            <p className="about-subtitle animate-text-delay-1">{aboutContent.hero.subtitle}</p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mission-vision">
        <div className="container">
          <div className="mission-vision-grid">
            <div className="mission-card animate-div">
              <h2 className="card-title animate-text">{aboutContent.mission.title}</h2>
              <p className="card-description animate-text-delay-1">{aboutContent.mission.description}</p>
            </div>
            <div className="vision-card animate-div-delay-1">
              <h2 className="card-title animate-text">{aboutContent.vision.title}</h2>
              <p className="card-description animate-text-delay-1">{aboutContent.vision.description}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values">
        <div className="container">
          <h2 className="section-title animate-text">Our Core Values</h2>
          <div className="values-grid">
            {aboutContent.values.map((value, index) => (
              <div key={index} className="value-card animate-div">
                <div className="value-icon">
                  {getIcon(value.icon)}
                </div>
                <h3 className="value-title animate-text">{value.title}</h3>
                <p className="value-description animate-text-delay-1">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;