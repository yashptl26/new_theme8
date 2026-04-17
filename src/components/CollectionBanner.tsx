"use client";
import React from 'react';

const CollectionBanner = () => {
  return (
    <section className="cb-section">

      {/* Full-section background image */}
      <div className="cb-image-wrap">
        <img
          src="/images/editorial-sneakers.png"
          alt="Fashion collection"
          className="cb-image"
        />
      </div>

      {/* Floating Glass Card: Matches reference layout but with glassmorphism */}
      <div className="cb-card glass-card">
        <div className="cb-card-content">
          <h2 className="cb-title">
            Our <br />
            Paradise!
          </h2>
          <p className="cb-desc">
            Experience the pinnacle of urban fashion with our curated sneaker collection.
          </p>
        </div>
      </div>

    </section>
  );
};

export default CollectionBanner;
