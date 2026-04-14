"use client";
import React from 'react';

const CollectionBanner = () => {
  return (
    <section className="collection-banner">
      {/* Left Text Container */}
      <div className="collection-text-side">
        <div className="collection-text-content">
          
          <h2 className="collection-title">
            Browse Our Fashion Paradise!
          </h2>
          
          <p className="collection-desc">
            Step into a world of style and explore our diverse collection of clothing categories.
          </p>
          
          <button className="collection-btn">
            Shop Now
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Right Image Container - Fit in outside (extends to the very edge) */}
      <div className="collection-image-side">
        <img 
          src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=1200" 
          alt="Fashion clothes rack" 
          className="collection-img"
        />
      </div>
    </section>
  );
};

export default CollectionBanner;
