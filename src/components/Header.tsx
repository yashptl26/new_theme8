"use client";

import { useState, useEffect } from 'react';
import { Search, User, Heart, ShoppingBag, Menu, X, ChevronDown, ChevronUp } from 'lucide-react';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCategoriesExpanded, setIsCategoriesExpanded] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['Home', 'Shop', 'Categories', 'About Us', 'Contact Us', 'Track Order'];
  
  const mobileCategories = [
    "Premium Track Suits", "Track Pants", "Men's - Sunglasses", "Men's Shoes",
    "Men's - Watch", "Women's - Watch", "Women's - Sunglasses", "T-Shirts",
    "Shirts", "Trousers", "Hoodies", "Cargos", "Jackets", "Premium Sweatshirts",
    "Duffel Bags", "Bagpacks", "Laptop Bags", "Denims", "Men's Shorts"
  ];

  return (
    <header className="">
      <div className="top-bar">
        <div className="container flex justify-between items-center">
          <div className="top-bar-message">
            <span>Free Shipping on all orders over $99. Valid till 20th Oct.</span>
          </div>
          <div className="top-bar-links hidden-mobile">
            <a href="/track-order" className="top-bar-link">Track Order</a>
            <span className="top-bar-divider">|</span>
            <a href="/contact-us" className="top-bar-link">Support</a>
          </div>
        </div>
      </div>
      <div className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container flex items-center justify-between">
        
        <div className="flex items-center gap-4">
          {/* Mobile Menu Toggle */}
          <button 
            className="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </button>

          {/* Logo */}
          <a href="/" className="logo">
            cutegiz<span className="logo-dot">.</span>
          </a>
        </div>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item}>
                <a 
                  href={item === 'Home' ? '/' : `/${item.toLowerCase().replace(/\s+/g, '-')}`} 
                  className="nav-item"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right Section */}
        <div className="flex items-center gap-6 header-right">
          
          {/* Action Icons */}
          <div className="header-actions">
            {/* Search Toggle (Desktop & Mobile) */}
            <button 
              className="action-btn"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
            >
              {isSearchOpen ? <X size={22} strokeWidth={1.5} /> : <Search size={22} strokeWidth={1.5} />}
            </button>

            <a href="/my-account" className="action-btn">
              <User size={22} strokeWidth={1.5} />
            </a>
            <a href="/cart" className="action-btn">
              <ShoppingBag size={22} strokeWidth={1.5} />
              <span className="badge">0</span>
            </a>
          </div>
        </div>
      </div>

      </div>

      {/* Mobile Drawer Overlay */}
      <div className={`mobile-drawer-overlay ${isMobileMenuOpen ? 'open' : ''}`} onClick={() => setIsMobileMenuOpen(false)}></div>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${isMobileMenuOpen ? 'open' : ''}`}>
        <button className="close-drawer" onClick={() => setIsMobileMenuOpen(false)}>
          <X size={24} />
        </button>
        
        <div className="mobile-drawer-content">
          <ul className="mobile-nav-list">
            {navItems.map((item) => {
              if (item === 'Categories') {
                return (
                  <li key={item} className="mobile-nav-item-wrapper">
                    <button 
                      className="mobile-nav-item flex justify-between  w-full"
                      onClick={() => setIsCategoriesExpanded(!isCategoriesExpanded)}
                    >
                      {item}
                      {isCategoriesExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>
                    {isCategoriesExpanded && (
                      <ul className="mobile-subcategories">
                        {mobileCategories.map(cat => (
                          <li key={cat}>
                            <a href={`/category/${cat.toLowerCase().replace(/\s+/g, '-')}`} className="mobile-subcat-link">
                              {cat}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              }
              return (
                <li key={item} className="mobile-nav-item-wrapper">
                  <a href={item === 'Home' ? '/' : `/${item.toLowerCase().replace(/\s+/g, '-')}`} className="mobile-nav-item">
                    {item}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Search Overlay (Popup) */}
      <div className={`search-overlay ${isSearchOpen ? 'open' : ''}`}>
        <div className="container">
          <div className="search-overlay-inner">
            <Search size={24} className="search-overlay-icon" strokeWidth={1.5} />
            <input 
              type="text" 
              placeholder="Search for products, collections..." 
              className="search-overlay-input"
              autoFocus={isSearchOpen}
            />
            <button className="search-overlay-close" onClick={() => setIsSearchOpen(false)}>
               <X size={24} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
