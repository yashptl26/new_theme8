"use client";
import React, { useState } from 'react';
import { Heart, ShoppingBag, Truck, Shield, RefreshCcw, Star, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';

export default function ProductDetail({ params }: { params: { id: string } }) {
  // In a real app we'd fetch product by ID. Here we use mock data.
  const [activeImage, setActiveImage] = useState('https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=1200');
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('White');
  const [quantity, setQuantity] = useState(1);

  const images = [
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=1200',
    'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=1200',
    'https://images.unsplash.com/photo-1520975954732-57dd22299614?auto=format&fit=crop&q=80&w=1200',
    'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=1200'
  ];

  const colors = ['White', 'Black', 'Blue'];
  const sizes = ['S', 'M', 'L', 'XL'];

  return (
    <>
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Shop', href: '/shop' }, { label: 'Premium Minimalist Jacket' }]} />
      <div className="pd-wrapper">
      <div className="container">

        <div className="pd-layout">
          
          {/* Image Gallery */}
          <div className="pd-gallery">
            <div className="pd-thumbnails">
              {images.map((img, i) => (
                <button 
                  key={i} 
                  className={`pd-thumb-btn ${activeImage === img ? 'active' : ''}`}
                  onClick={() => setActiveImage(img)}
                >
                  <img src={img} alt={`Thumbnail ${i+1}`} className="pd-thumb-img" />
                </button>
              ))}
            </div>
            <div className="pd-main-image-wrapper">
              <img src={activeImage} alt="Product Main" className="pd-main-image" />
              <div className="pd-badge">NEW IN</div>
            </div>
          </div>

          {/* Product Info */}
          <div className="pd-info">
            <h1 className="pd-title">Premium Minimalist Jacket</h1>
            
            <div className="pd-price-row">
              <span className="pd-price">₹2050</span>
              <span className="pd-price-old">₹30999</span>
              <span className="pd-discount">93% OFF</span>
            </div>

            <p className="pd-description">
              Elevate your wardrobe with our premium minimalist jacket. Crafted from high-quality, breathable materials, this piece offers both comfort and a sleek, modern aesthetic suitable for any occasion.
            </p>

            {/* Colors */}
            <div className="pd-options-group">
              <div className="pd-options-header">
                <span className="pd-option-label">Color:</span>
                <span className="pd-option-value">{selectedColor}</span>
              </div>
              <div className="pd-colors">
                {colors.map(color => (
                  <button 
                    key={color}
                    className={`pd-color-btn ${selectedColor === color ? 'active' : ''}`}
                    onClick={() => setSelectedColor(color)}
                    title={color}
                  >
                    <span 
                      className="pd-color-dot" 
                      style={{ 
                        backgroundColor: color.toLowerCase() === 'white' ? '#fff' : 
                                         color.toLowerCase() === 'blue' ? '#3b82f6' : '#000' 
                      }} 
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div className="pd-options-group">
              <div className="pd-options-header">
                <span className="pd-option-label">Size:</span>
                <span className="pd-option-value">{selectedSize}</span>
                <button className="pd-size-guide">Size Guide</button>
              </div>
              <div className="pd-sizes">
                {sizes.map(size => (
                  <button 
                    key={size}
                    className={`pd-size-btn ${selectedSize === size ? 'active' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="pd-actions-row">
              <div className="pd-quantity-selector">
                <button 
                  className="pd-qty-btn" 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >-</button>
                <span className="pd-qty-num">{quantity}</span>
                <button 
                  className="pd-qty-btn"
                  onClick={() => setQuantity(quantity + 1)}
                >+</button>
              </div>
              <button className="pd-btn-add-cart">
                <ShoppingBag size={20} />
                ADD TO CART
              </button>
              <button className="pd-btn-wishlist">
                <Heart size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  );
}
