"use client";
import React from 'react';

const HeroBanner = () => {
  return (
    <section className="hero-banner-wrapper">
      <div className="hero-banner-inner">
        {/* Full Background Image */}
        <div className="hero-bg-image" />

        {/* Dark Overlay for Text Readability */}
        <div className="hero-overlay" />

        <div className="container hero-content-wrapper">
          <div className="hero-content">
           
            <h1 className="hero-title">
              Redefine Your <br />
              Everyday Style.
            </h1>
            <p className="hero-subtitle">
              Discover our latest collection of premium clothing and accessories crafted for comfort and confidence.
            </p>
            <div className="hero-actions">
              <button className="hero-btn-primary">
                Shop New Arrivals
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
