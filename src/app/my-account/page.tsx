"use client";

import React, { useState } from 'react';
import { ShoppingBag, Heart, MapPin, Lock, User } from 'lucide-react';
import Breadcrumb from '@/components/Breadcrumb';

export default function MyAccount() {
  const [activeTab, setActiveTab] = useState('orders');

  const tabs = [
    { id: 'orders', label: 'Orders', icon: <ShoppingBag size={18} /> },
    { id: 'wishlist', label: 'Wishlist', icon: <Heart size={18} /> },
    { id: 'address', label: 'Address', icon: <MapPin size={18} /> },
    { id: 'password', label: 'Password', icon: <Lock size={18} /> },
    { id: 'details', label: 'Account Details', icon: <User size={18} /> },
  ];

  return (
    <>
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'My Account' }]} />
      <div className="account-wrapper">
      <div className="container">
        <div className="account-header">
          <h1 className="account-title">My Account</h1>
          <p className="account-subtitle">Manage your orders, profile details, and preferences.</p>
        </div>

        <div className="account-layout">
          {/* Navigation Bar */}
          <nav className="account-nav">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`account-nav-btn ${activeTab === tab.id ? 'active' : ''}`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>

          {/* Tab Content Area */}
          <div className="account-content">
            {activeTab === 'orders' && (
              <div>
                <h2 className="account-content-title">Order History</h2>
                <div className="order-card">
                  <div className="order-info">
                    <span className="order-id">#ORD-98231</span>
                    <span className="order-date">Placed on Oct 24, 2023</span>
                  </div>
                  <div>
                    <span className="order-status">Delivered</span>
                  </div>
                  <div>
                    <span className="order-amount">$120.00</span>
                  </div>
                </div>

                <div className="order-card">
                  <div className="order-info">
                    <span className="order-id">#ORD-83742</span>
                    <span className="order-date">Placed on Sep 12, 2023</span>
                  </div>
                  <div>
                    <span className="order-status">Delivered</span>
                  </div>
                  <div>
                    <span className="order-amount">$84.50</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'wishlist' && (
              <div>
                <h2 className="account-content-title">Your Wishlist</h2>
                <div className="shop-product-grid">
                  {[
                    { id: 1, name: 'Minimalist White Jacket', price: '₹2050', originalPrice: '₹30999', sizes: ["S", "M", "L", "XL"], img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=600' },
                    { id: 3, name: 'Urban Sneakers Platinum', price: '₹3200', originalPrice: '₹4599', sizes: ["7", "8", "9", "10"], img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600' },
                  ].map((prod) => (
                    <div key={prod.id} className="shop-product-card">
                      <h3 className="shop-product-name">{prod.name}</h3>
                      <div className="shop-product-img-wrapper">
                        <img src={prod.img} alt={prod.name} className="shop-product-img" />
                        <button className="shop-product-wishlist-btn" style={{ color: '#ef4444' }}>
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.84-8.84 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                          </svg>
                        </button>
                      </div>
                      <div className="shop-product-sizes">
                        {prod.sizes.map(size => <span key={size} className="shop-product-size-badge">{size}</span>)}
                      </div>
                      <div className="shop-product-footer">
                        <div className="shop-product-price-container">
                          <span className="shop-product-price">{prod.price}</span>
                          <span className="shop-product-price-old">{prod.originalPrice}</span>
                        </div>
                        <button className="shop-product-add-btn">Add to Cart</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'address' && (
              <div>
                <h2 className="account-content-title">Saved Addresses</h2>
                <div className="account-address-card">
                  <h3 className="account-address-title">Home Address</h3>
                  <p className="account-address-text">
                    123 Premium Lane<br />
                    Suite 400<br />
                    New York, NY 10001
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'password' && (
              <div>
                <h2 className="account-content-title">Change Password</h2>
                <p className="account-text-empty account-mb">Ensure your account is using a long, random password to stay secure.</p>
                <div className="account-form-wrapper">
                  <input type="password" placeholder="Current Password" className="account-input" />
                  <input type="password" placeholder="New Password" className="account-input" />
                  <button className="account-submit-btn">Update Password</button>
                </div>
              </div>
            )}

            {activeTab === 'details' && (
              <div>
                <h2 className="account-content-title">Account Details</h2>
                <div className="account-form-wrapper wide">
                  <div className="account-form-row">
                    <input type="text" placeholder="First Name" defaultValue="John" className="account-input" />
                    <input type="text" placeholder="Last Name" defaultValue="Doe" className="account-input" />
                  </div>
                  <input type="email" placeholder="Email Address" defaultValue="john.doe@example.com" className="account-input" />
                  <button className="account-submit-btn auto">Save Changes</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      </div>
    </>
  );
}
