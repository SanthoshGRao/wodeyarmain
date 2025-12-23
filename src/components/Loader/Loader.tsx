import React from 'react';
import './Loader.css';

const Loader: React.FC = () => {
  return (
    <div className="loader-container">
      <div className="particle"></div>
      <div className="particle"></div>
      <div className="particle"></div>
      <div className="loader-content">
        <div className="loader-icon">
          <img src="/public/image.png" alt="Wodeyar Insurance Logo" className="loader-logo" />
        </div>
        <h2 className="loader-title">Wodeyar Insurance</h2>
        <p className="loader-subtitle">Your Future, Our Commitment</p>
        <div className="loader-spinner">
          <div className="spinner-container">
            <div className="spinner"></div>
          </div>
        </div>
        <div className="loading-dots">
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
        </div>
        <div className="loading-text">
          Preparing your experience...
        </div>
        <div className="progress-container">
          <div className="progress-bar"></div>
        </div>
      </div>
    </div>
  );
};

export default Loader;