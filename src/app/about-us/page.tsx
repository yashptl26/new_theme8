import React from 'react';
import Breadcrumb from '@/components/Breadcrumb';

export default function AboutUs() {
  return (
    <>
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'About Us' }]} />
      <div className="about-wrapper">
      {/* Hero section for About Us */}
      <div className="about-hero">
        <div className="container">
          <h1 className="about-hero-title">
            Who We Are
          </h1>
          <p className="about-hero-subtitle">
            We're a team of passionate designers and creators dedicated to crafting premium apparel that elevates your everyday life.
          </p>
        </div>
      </div>

      <div className="container about-content-section">
        <div className="about-content-grid">
          <div className="about-image-col">
            <div className="about-image-wrapper">
              <img 
                src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=1000" 
                alt="Fashion Atelier"
                className="about-image"
              />
            </div>
          </div>
          
          <div className="about-text-col">
            <h2 className="about-story-title">
              Our Story
            </h2>
            <p className="about-story-p">
              Founded with the belief that style should never compromise comfort, cutegiz began as a small boutique. Today, we've grown into a global brand serving customers worldwide, but our core mission remains exactly the same.
            </p>
            <p className="about-story-p">
              Every piece in our collection is carefully curated, rigorously tested, and beautifully designed to ensure you only get the absolute best.
            </p>
            <div className="about-stats">
              <div>
                <h4 className="about-stat-number">50k+</h4>
                <p className="about-stat-label">Happy Customers</p>
              </div>
              <div>
                <h4 className="about-stat-number">12+</h4>
                <p className="about-stat-label">Global Stores</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  );
}
