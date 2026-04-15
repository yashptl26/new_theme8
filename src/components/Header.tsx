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
          {/* Search */}
          <div className="search-wrapper hidden-mobile">
            <input 
              type="text" 
              placeholder="Search for products" 
              className="search-input"
            />
            <button className="search-btn">
              <Search size={18} strokeWidth={2} />
            </button>
          </div>

          <button 
            className="search-toggle-mobile desktop-hidden"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
          >
             {isSearchOpen ? <X size={22} strokeWidth={1.5} /> : <Search size={22} strokeWidth={1.5} />}
          </button>

          {/* Action Icons */}
          <div className="header-actions">
            <a href="/my-account" className="action-btn hidden-mobile">
              <User size={22} strokeWidth={1.5} />
            </a>
            <a href="/wishlist" className="action-btn hidden-mobile">
              <Heart size={22} strokeWidth={1.5} />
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

      {/* Mobile Search Dropdown */}
      <div className={`mobile-search-dropdown ${isSearchOpen ? 'open' : ''}`}>
        <div className="container">
          <div className="mobile-search-input-wrapper">
            <Search size={20} className="mobile-search-icon" strokeWidth={1.5} />
            <input 
              type="text" 
              placeholder="Search for products..." 
              className="mobile-search-input"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
