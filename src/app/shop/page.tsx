"use client";
import React, { useState } from 'react';
import Breadcrumb from '@/components/Breadcrumb';

const DEFAULT_MAX_PRICE = 5000;
const CATEGORIES = ['All', 'T-Shirts', 'Hoodies', 'Jackets', 'Accessories'];

const ALL_PRODUCTS = [
  { id: 1, name: "Minimalist White Jacket", category: "Jackets", price: 2050, originalPrice: "₹30999", sizes: ["S", "M", "L", "XL"], img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=600" },
  { id: 2, name: "Classic Denim Shirt", category: "T-Shirts", price: 1850, originalPrice: "₹2499", sizes: ["M", "L", "XL"], img: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&q=80&w=600" },
  { id: 3, name: "Urban Sneakers", category: "Accessories", price: 3200, originalPrice: "₹4599", sizes: ["7", "8", "9", "10"], img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600" },
  { id: 4, name: "Leather Crossbody Bag", category: "Accessories", price: 1250, originalPrice: "₹1999", sizes: ["One Size"], img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=600" },
  { id: 5, name: "Premium Track Suit", category: "Hoodies", price: 4100, originalPrice: "₹5999", sizes: ["S", "M", "L"], img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=600" },
  { id: 6, name: "Modern Sunglasses", category: "Accessories", price: 850, originalPrice: "₹1299", sizes: ["Standard"], img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=600" },
];

export default function Shop() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['All']);
  const [maxPrice, setMaxPrice] = useState<number>(DEFAULT_MAX_PRICE);

  const handleCategoryChange = (category: string) => {
    if (category === 'All') {
      setSelectedCategories(['All']);
      return;
    }
    
    let newCategories = [...selectedCategories];
    if (newCategories.includes('All')) {
      newCategories = []; // remove 'All' if a specific category is being checked
    }
    
    if (newCategories.includes(category)) {
      newCategories = newCategories.filter(c => c !== category);
      if (newCategories.length === 0) newCategories = ['All']; // fallback to 'All'
    } else {
      newCategories.push(category);
    }
    
    setSelectedCategories(newCategories);
  };

  const clearFilters = () => {
    setSelectedCategories(['All']);
    setMaxPrice(DEFAULT_MAX_PRICE);
  };

  const filteredProducts = ALL_PRODUCTS.filter(prod => {
    const matchesCategory = selectedCategories.includes('All') || selectedCategories.includes(prod.category);
    const matchesPrice = prod.price <= maxPrice;
    return matchesCategory && matchesPrice;
  });

  return (
    <>
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Shop' }]} />
      <div className="shop-wrapper">
      <div className="container">
        
        {/* Layout Wrapper */}
        <div className="shop-layout">
          
          {/* Sidebar Filter */}
          <aside className="shop-sidebar">
            <div className="shop-sidebar-header">
              <h3 className="shop-filter-title">Filters</h3>
              <button className="shop-filter-clear" onClick={clearFilters}>Clear Filters</button>
            </div>
            
            <div className="shop-filter-group">
              <h4 className="shop-filter-label">Categories</h4>
              <ul className="shop-filter-list">
                {CATEGORIES.map((cat, idx) => (
                  <li key={cat} className="shop-filter-item">
                    <input 
                      type="checkbox" 
                      id={`cat-${idx}`} 
                      checked={selectedCategories.includes(cat)} 
                      onChange={() => handleCategoryChange(cat)}
                      className="shop-filter-checkbox" 
                    />
                    <label htmlFor={`cat-${idx}`} className="shop-filter-text">{cat}</label>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="shop-filter-label">Price Range: ₹0 - ₹{maxPrice}</h4>
              <input 
                type="range" 
                min="0" 
                max={DEFAULT_MAX_PRICE} 
                step="100"
                value={maxPrice}
                onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                className="shop-filter-range" 
              />
              <div className="shop-filter-range-labels">
                <span>₹0</span>
                <span>₹{DEFAULT_MAX_PRICE}+</span>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="shop-product-grid">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((prod) => (
                <div key={prod.id} className="shop-product-card">
                  <h3 className="shop-product-name">{prod.name}</h3>
                  
                  <div className="shop-product-price-container">
                    <span className="shop-product-price">₹{prod.price}</span>
                    <span className="shop-product-price-old">{prod.originalPrice}</span>
                  </div>
                  
                  <div className="shop-product-img-wrapper">
                    <img src={prod.img} alt={prod.name} className="shop-product-img" />
                    <button className="shop-product-wishlist-btn">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.84-8.84 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                      </svg>
                    </button>
                  </div>
                  
                  <div className="shop-product-sizes">
                    {prod.sizes.map(size => (
                      <span key={size} className="shop-product-size-badge">{size}</span>
                    ))}
                  </div>

                  <a href={`/product/${prod.id}`} className="shop-product-add-btn" style={{ textAlign: 'center', display: 'block', textDecoration: 'none', boxSizing: 'border-box' }}>
                    Add to Cart
                  </a>
                </div>
              ))
            ) : (
              <div style={{ padding: '40px', color: '#64748b', fontSize: '16px' }}>
                No products found matching your filters. Try adjusting your selections or clearing the filters!
              </div>
            )}
          </div>

        </div>
      </div>
      </div>
    </>
  );
}
