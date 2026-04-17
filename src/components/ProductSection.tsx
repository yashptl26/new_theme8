"use client";
import React from 'react';

const products = [
  { id: 1, name: 'Minimalist White Jacket', price: '₹2050', originalPrice: '₹30999', sizes: ["S", "M", "L", "XL"], image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=600', isNew: true },
  { id: 2, name: 'Classic Denim Shirt', price: '₹1850', originalPrice: '₹2499', sizes: ["M", "L", "XL"], image: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&q=80&w=600', isNew: false },
  { id: 3, name: 'Urban Sneakers Platinum', price: '₹3200', originalPrice: '₹4599', sizes: ["7", "8", "9", "10"], image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600', isNew: true },
  { id: 4, name: 'Premium Leather Crossbody', price: '₹1250', originalPrice: '₹1999', sizes: ["One Size"], image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=600', isNew: false },
  { id: 5, name: 'Elegant Summer Dress', price: '₹2200', originalPrice: '₹3500', sizes: ["XS", "S", "M", "L"], image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&q=80&w=600', isNew: true },
  { id: 6, name: 'Vintage Aviator Sunglasses', price: '₹1100', originalPrice: '₹1600', sizes: ["One Size"], image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=600', isNew: false },
  { id: 7, name: 'Minimalist Chronograph', price: '₹4500', originalPrice: '₹6000', sizes: ["One Size"], image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600', isNew: true },
  { id: 8, name: 'Streetwear Graphic Hoodie', price: '₹2800', originalPrice: '₹3999', sizes: ["M", "L", "XL", "XXL"], image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=600', isNew: false },
];

const ProductSection = () => {
  return (
    <section className="product-section">
      <div className="container">
        <div className="product-section-header">
          <div className="section-title-wrap">
            <h2 className="product-section-title">New Trending</h2>
            <p className="section-subtitle">Discover the season's most sought-after styles before they vanish.</p>
          </div>
        </div>

        <div className="shop-product-grid">
          {products.map((product) => (
            <div key={product.id} className="shop-product-card">
              <h3 className="shop-product-name">{product.name}</h3>
              
              <div className="shop-product-price-container">
                <span className="shop-product-price">{product.price}</span>
                <span className="shop-product-price-old">{product.originalPrice}</span>
              </div>
              
              <div className="shop-product-img-wrapper">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="shop-product-img"
                />
                {/* {product.isNew && (
                  <span className="product-badge-new">NEW</span>
                )} */}
                
                {/* Traditional Wishlist Button (can be hidden/styled per theme) */}
                <button className="shop-product-wishlist-btn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.84-8.84 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                  </svg>
                </button>

                {/* Theme-Specific Actions Overlay (Primarily for Theme 3) */}
                <div className="shop-product-actions-overlay">
                  <a href={`/product/${product.id}`} className="shop-action-btn shop-action-add-to-cart">
                  <span>Add to</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="9" cy="21" r="1"></circle>
                      <circle cx="20" cy="21" r="1"></circle>
                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                    </svg>
                  </a>
                  <button className="shop-action-btn shop-action-wishlist">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.84-8.84 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                  </button>
                </div>
              </div>
              
              <div className="shop-product-sizes">
                {product.sizes.map(size => (
                  <span key={size} className="shop-product-size-badge">{size}</span>
                ))}
              </div>

              <a href={`/product/${product.id}`} className="shop-product-add-btn" style={{ textAlign: 'center', display: 'block', textDecoration: 'none', boxSizing: 'border-box' }}>
                Add to Cart
              </a>
            </div>
          ))}
        </div>
        
        <div className="product-view-all-container">
          <button className="product-view-all-btn">
            VIEW ALL TRENDING
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
