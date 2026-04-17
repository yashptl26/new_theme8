"use client";
import React, { useRef, useState, useEffect } from 'react';

 const categories = [
{ id: 1, title: 'Accessories', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
{ id: 2, title: 'Women Fashion', image: 'https://images.unsplash.com/photo-1647218947427-d783309440d2?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
{ id: 3, title: 'Men', image: 'https://images.unsplash.com/photo-1617114919297-3c8ddb01f599?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
{ id: 4, title: 'Bags', image: 'https://images.unsplash.com/photo-1613482184972-f9c1022d0928?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
{ id: 5, title: 'T-Shirts', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
{ id: 6, title: "Men's Shoes", image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
{ id: 7, title: "Men's - Watch", image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
{ id: 8, title: "Men's - Sunglasses", image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
{ id: 9, title: "Women's - Watch", image: 'https://images.unsplash.com/photo-1657159810148-f6a1f3d74f7e?q=80&w=711&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
{ id: 10, title: 'Frames', image:'https://images.unsplash.com/photo-1758552322632-ba288778c770?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
{ id: 11, title: "Women's Shoes", image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
{ id: 12, title: 'Shirts', image: 'https://images.unsplash.com/photo-1740711152088-88a009e877bb?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
{ id: 13, title: 'Denims', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
{ id: 14, title: 'Hoodies', image: 'https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?q=80&w=1072&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
{ id: 15, title: 'Jackets', image: 'https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?q=80&w=680&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
{ id: 16, title: "Men's - Perfumes", image: 'https://images.unsplash.com/photo-1674318881563-84ba1a53d9c4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
{ id: 17, title: "Women's - Perfumes", image: 'https://images.unsplash.com/photo-1590736969955-71cc94801759?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
{ id: 18, title: 'Combo/Gift Perfume Set', image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
{ id: 19, title: 'Handbags', image: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
{ id: 20, title: 'Bagpacks', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
{ id: 21, title: 'Flip Flops/ Slides', image: 'https://images.unsplash.com/photo-1736358145232-e8992fc03640?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
{ id: 22, title: 'Belts', image: 'https://images.unsplash.com/photo-1664285612706-b32633c95820?q=80&w=958&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
{ id: 23, title: 'Wallets', image: 'https://images.unsplash.com/photo-1614330315526-166f2d71e544?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
{ id: 24, title: 'Belt Wallet Combos', image: 'https://images.unsplash.com/photo-1666723043169-22e29545675c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  ];

const CategorySection = () => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [isDown, setIsDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [currentTheme, setCurrentTheme] = useState('theme-1');

  useEffect(() => {
    const handleThemeChange = () => {
      const theme = localStorage.getItem('app-theme') || 'theme-1';
      setCurrentTheme(theme);
    };

    handleThemeChange(); // Initial check
    
    // Check frequently since we don't have a central event system for theme changes
    const interval = setInterval(handleThemeChange, 500);
    return () => clearInterval(interval);
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!sliderRef.current) return;
    setIsDown(true);
    setStartX(e.pageX - sliderRef.current.offsetLeft);
    setScrollLeft(sliderRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDown(false);
  };

  const handleMouseUp = () => {
    setIsDown(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDown || !sliderRef.current) return;
    e.preventDefault();
    const x = e.pageX - sliderRef.current.offsetLeft;
    const walk = (x - startX) * 2; 
    sliderRef.current.scrollLeft = scrollLeft - walk;
  };

  if (currentTheme === 'theme-3') {
    return (
      <section className="category-section">
        <div className="">
          <div className="category-section-header">
            <div className="section-title-wrap">
              <h2 className="category-section-title">Shop by Category</h2>
              <p className="section-subtitle">Explore our diverse collections crafted for every occasion.</p>
            </div>
            <div className="slider-controls">
              <button className="slider-btn" onClick={() => sliderRef.current?.scrollBy({ left: -300, behavior: 'smooth' })}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg>
              </button>
              <button className="slider-btn" onClick={() => sliderRef.current?.scrollBy({ left: 300, behavior: 'smooth' })}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
              </button>
            </div>
          </div>
  
          <div 
            className="category-slider-viewport"
            ref={sliderRef}
            onMouseDown={handleMouseDown}
            onMouseLeave={handleMouseLeave}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMove}
            style={{ cursor: isDown ? 'grabbing' : 'grab' }}
          >
            <div className="category-slider-track" style={{ pointerEvents: isDown ? 'none' : 'auto' }}>
              {categories.map((cat) => (
                <a href={`/shop?category=${cat.title}`} key={cat.id} className="category-card-premium">
                  <div className="category-card-img-wrapper">
                    <img 
                      src={cat.image} 
                      alt={cat.title} 
                      className="category-card-img"
                      draggable="false"
                    />
                    <div className="category-card-overlay" />
                    <div className="category-card-content">
                      <h3 className="category-card-title">{cat.title}</h3>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Revert / Original Design for Theme 1 and 2
  return (
    <section className="category-section">
      <div className="container">
        <div className="category-section-header">
          <div className="section-title-wrap">
            <h2 className="category-section-title">Browse Our Fashion Paradise!</h2>
            <p className="section-subtitle">Discover the curated collections that define modern luxury.</p>
          </div>
          <a href="/categories" className="btn" style={{ padding: '10px 24px', backgroundColor: 'var(--primary-color)', color: 'white', textDecoration: 'none', borderRadius: '4px', fontWeight: 500, whiteSpace: 'nowrap' }}>
            View All Categories
          </a>
        </div>

        <div 
          className="category-grid"
          ref={sliderRef}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          style={{ cursor: isDown ? 'grabbing' : 'grab' }}
        >
          <div className="category-grid-wrap" style={{ pointerEvents: isDown ? 'none' : 'auto' }}>
            {categories.map((cat) => (
              <div key={cat.id} className="category-card">
                <div className="category-card-label">
                  {cat.title}
                </div>
                <div className="category-card-img-container">
                  <img 
                    src={cat.image} 
                    alt={cat.title} 
                    className="category-card-img"
                    draggable="false"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
