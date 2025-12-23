import React, { useState } from 'react';
import { Mail, Phone, Clock, MapPin, Send, Facebook, Instagram, Linkedin } from 'lucide-react';
import { contactContent } from '../../content/contactContent';
import './Contact.css';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const getSocialIcon = (iconName: string) => {
    switch (iconName) {
      case 'facebook': return <Facebook size={20} />;
      case 'instagram': return <Instagram size={20} />;
      case 'linkedin': return <Linkedin size={20} />;
      default: return <Facebook size={20} />;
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
    console.log('Contact form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="contact">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <h1 className="section-title animate-text">{contactContent.title}</h1>
          <p className="section-subtitle animate-text-delay-1">{contactContent.subtitle}</p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="contact-content">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Information */}
            <div className="contact-info animate-div">
              <h2 className="info-title animate-text">Get in Touch</h2>
              <p className="info-description animate-text-delay-1">
                We're here to help you find the perfect insurance solution. 
                Reach out to us through any of the channels below.
              </p>

              <div className="contact-details">
                <div className="contact-item">
                  <div className="contact-icon animate-div">
                    <Mail size={24} />
                  </div>
                  <div className="contact-text animate-text">
                    <h4>Email Us</h4>
                    <a href={`mailto:${contactContent.contactInfo.email}`}>
                      {contactContent.contactInfo.email}
                    </a>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon animate-div">
                    <Phone size={24} />
                  </div>
                  <div className="contact-text animate-text">
                    <h4>Call Us</h4>
                    <a href={`tel:${contactContent.contactInfo.phone}`}>
                      {contactContent.contactInfo.phone}
                    </a>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon animate-div">
                    <Clock size={24} />
                  </div>
                  <div className="contact-text animate-text">
                    <h4>Business Hours</h4>
                    <span>{contactContent.contactInfo.hours}</span>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon animate-div">
                    <MapPin size={24} />
                  </div>
                  <div className="contact-text animate-text">
                    <h4>Location</h4>
                    <span>{contactContent.contactInfo.address}</span>
                  </div>
                </div>
              </div>

              <div className="social-section">
                <h4 className="animate-text">Follow Us</h4>
                <div className="social-links">
                  {contactContent.socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      className="social-link"
                      aria-label={social.name}
                    >
                      {getSocialIcon(social.icon)}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            {/* <div className="contact-form animate-div-delay-1">
              <h2 className="form-title animate-text">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="contact-form-element">
                {contactContent.formFields.map((field, index) => (
                  <div key={index} className="form-group">
                    {field.type === 'textarea' ? (
                      <textarea
                        name={field.name}
                        placeholder={field.placeholder}
                        value={formData[field.name as keyof typeof formData]}
                        onChange={handleInputChange}
                        required={field.required}
                        rows={5}
                        className="form-textarea"
                      />
                    ) : (
                      <input
                        type={field.type}
                        name={field.name}
                        placeholder={field.placeholder}
                        value={formData[field.name as keyof typeof formData]}
                        onChange={handleInputChange}
                        required={field.required}
                        className="form-input"
                      />
                    )}
                  </div>
                ))}
                <button type="submit" className="submit-button">
                  Send Message
                  <Send size={20} />
                </button>
              </form>
            </div> */}
          </div>
        </div>
      </section>

      {/* Map Section */}
      {/* <section className="map-section">
        <div className="container">
          <h2 className="section-title animate-text">Find Us</h2>
          <div className="map-container">
            <div className="map-placeholder animate-div">
              <MapPin size={48} />
              <p className="animate-text">Interactive map will be integrated here</p>
              <p className="map-address animate-text-delay-1">{contactContent.contactInfo.company}</p>
              <p className="map-address animate-text-delay-2">{contactContent.contactInfo.address}</p>
            </div>
          </div>
        </div>
      </section> */}
    </div>
  );
};

export default Contact;