import React, { useState } from 'react';
import { DollarSign, GraduationCap, ShieldCheck, Clock, Check, Send } from 'lucide-react';
import { agentContent } from '../../content/agentContent';
import './Agent.css';

const Agent: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    location: '',
    experience: '',
    motivation: ''
  });

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'dollar-sign': return <DollarSign size={32} />;
      case 'graduation-cap': return <GraduationCap size={32} />;
      case 'shield-check': return <ShieldCheck size={32} />;
      case 'clock': return <Clock size={32} />;
      default: return <Check size={32} />;
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Thank you for your application! We will contact you soon.');
  };

  return (
    <div className="agent">
      {/* Hero Section */}
      <section className="agent-hero">
        <div className="container">
          <h1 className="section-title animate-text">{agentContent.hero.title}</h1>
          <p className="section-subtitle animate-text-delay-1">{agentContent.hero.subtitle}</p>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits">
        <div className="container">
          <h2 className="section-title animate-text">{agentContent.benefits.title}</h2>
          <div className="benefits-grid">
            {agentContent.benefits.items.map((benefit, index) => (
              <div key={index} className="benefit-card animate-div">
                <div className="benefit-icon">
                  {getIcon(benefit.icon)}
                </div>
                <h3 className="benefit-title animate-text">{benefit.title}</h3>
                <p className="benefit-description animate-text-delay-1">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="agent-content">
        <div className="container">
          <div className="agent-grid">
            {/* Requirements */}
            <div className="requirements animate-div">
              <h2 className="section-title animate-text">{agentContent.requirements.title}</h2>
              <ul className="requirements-list">
                {agentContent.requirements.items.map((requirement, index) => (
                  <li key={index} className="requirement-item">
                    <Check size={20} />
                    <span>{requirement}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Application Form */}
            <div className="application-form animate-div-delay-1">
              <h2 className="form-title animate-text">Apply Now</h2>
              <form onSubmit={handleSubmit} className="agent-form">
                <div className="form-group">
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name *"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number *"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address *"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <input
                    type="text"
                    name="location"
                    placeholder="Location/City *"
                    value={formData.location}
                    onChange={handleInputChange}
                    required
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <input
                    type="text"
                    name="experience"
                    placeholder="Previous Experience (if any)"
                    value={formData.experience}
                    onChange={handleInputChange}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <textarea
                    name="motivation"
                    placeholder="Why do you want to join us?"
                    value={formData.motivation}
                    onChange={handleInputChange}
                    rows={4}
                    className="form-textarea"
                  ></textarea>
                </div>
                <button type="submit" className="submit-button">
                  Submit Application
                  <Send size={20} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Process Section */}
      <section className="process">
        <div className="container">
          <h2 className="section-title animate-text">{agentContent.process.title}</h2>
          <div className="process-steps">
            {agentContent.process.steps.map((step, index) => (
              <div key={index} className="process-step animate-div">
                <div className="step-number">{step.step}</div>
                <h3 className="step-title animate-text">{step.title}</h3>
                <p className="step-description animate-text-delay-1">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Info */}
         
    </div>
  );
};

export default Agent;