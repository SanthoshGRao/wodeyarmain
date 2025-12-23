import React from 'react';
import { Mail, Phone, Clock, Facebook, Instagram, Linkedin } from 'lucide-react';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">Wodeyar Insurance Marketing</h3>
            <p className="footer-description">
              #219, 2nd Floor, 1st Stage, New Kantharaju Urs Road, Sharadevi Nagar, Mysore - 570022
            </p>
            <div className="footer-social">
              <a href="#" className="social-link" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="social-link" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="social-link" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

        

          <div className="footer-section">
            <h4 className="footer-heading">Services</h4>
            <ul className="footer-list">
              <li><a href="/services">Health Insurance</a></li>
              <li><a href="/services">Life Insurance</a></li>
              <li><a href="/services">Motor Insurance</a></li>
              <li><a href="/services">Travel Insurance</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-list">
              <li><a href="/about">About Us</a></li>
              <li><a href="/agent">Become an Agent</a></li>
              <li><a href="/contact">Contact Us</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
          <div className="footer-section">
            <h4 className="footer-heading">Contact Info</h4>
            <div className="footer-contact">
              <div className="contact-item">
                <Mail size={14} />
                <span>	agentsampark@wodeyarinsurance.com</span>
              </div>
              <div className="contact-item">
                <Phone size={16} />
                <span>9902895221</span>
              </div>
              <div className="contact-item">
                <Clock size={16} />
                <span>Mon to Sat – 9:30 AM to 6:30 PM</span>
              </div>
            </div>
          </div>

        <div className="footer-bottom">
          <p>&copy; 2025 Wodeyar Insurance Marketing Pvt. Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;