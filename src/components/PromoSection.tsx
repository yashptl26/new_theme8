"use client";
import React from 'react';

const promos = [
  {
    id: 1,
    title: 'Smartphones',
    badge: 'FLASH SALE',
    priceText: 'From $199',
    image: '/promo_smartphones_1775211414021.png',
  },
  {
    id: 2,
    title: 'Laptops',
    badge: 'NEW ARRIVAL',
    priceText: 'From $599',
    image: '/promo_laptops_1775211434487.png',
  },
  {
    id: 3,
    title: 'Headphones',
    badge: 'TOP RATED',
    priceText: 'From $99',
    image: '/promo_headphones_1775211451474.png',
  },
];

const PromoSection = () => {
  return (
    <section className="promo-section">
      <div className="container">
        <div className="promo-grid">
          {promos.map((promo) => (
            <div key={promo.id} className="promo-card">
              <div className="promo-image-wrapper">
                <img src={promo.image} alt={promo.title} className="promo-img" />
              </div>
              <div className="promo-content">
                <span className="promo-badge">{promo.badge}</span>
                <h3 className="promo-title">{promo.title}</h3>
                <p className="promo-price">{promo.priceText}</p>
                <a href="#" className="promo-link">
                  SHOP NOW
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PromoSection;
