"use client";
import React from 'react';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          
          <div className="footer-brand-col">
            <div className="footer-logo">
              cutegiz<span>.</span>
            </div>
            <p className="footer-desc">
              The premium destination for curated fashion. We blend modern aesthetic with everyday comfort.
            </p>
            <div className="footer-social-wrapper">
              {/* Social Icons Placeholder */}
              {['Facebook', 'Twitter', 'Insta', 'TikTok'].map((social) => (
                <div key={social} className="footer-social-icon">
                  {social.substring(0, 1)}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="footer-heading">Shop</h4>
            <ul className="footer-links">
              {['Women', 'Men', 'Kids', 'Accessories', 'New Arrivals'].map((link) => (
                <li key={link}>
                  <a href="#" className="footer-link">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Help</h4>
            <ul className="footer-links">
              {['Customer Service', 'Track Order', 'Returns & Exchanges', 'Shipping', 'Contact Us'].map((link) => (
                <li key={link}>
                  <a href="#" className="footer-link">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Subscribe</h4>
            <p className="footer-subscribe-desc">
              Stay updated with our latest releases and exclusive offers.
            </p>
            <div className="footer-subscribe-form">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="footer-subscribe-input"
              />
              <button className="footer-subscribe-btn">
                SUBSCRIBE
              </button>
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; 2026 cutegiz. All rights reserved.
          </p>
          <div className="footer-legal-links">
            <a href="#" className="footer-legal-link">Privacy Policy</a>
            <a href="#" className="footer-legal-link">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
