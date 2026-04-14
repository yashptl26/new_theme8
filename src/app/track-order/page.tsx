"use client";
import React from 'react';
import Breadcrumb from '@/components/Breadcrumb';

export default function TrackOrder() {
  return (
    <>
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Track Order' }]} />
      <div className="track-order-wrapper">
      
      <div className="track-order-card">
        
        <div className="track-order-icon-wrapper">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="1" y="3" width="15" height="13"></rect>
            <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
            <circle cx="5.5" cy="18.5" r="2.5"></circle>
            <circle cx="18.5" cy="18.5" r="2.5"></circle>
          </svg>
        </div>

        <h1 className="track-order-title">
          Track Your Order
        </h1>
        <p className="track-order-desc">
          Enter your order number and the email address used at checkout to see your order's current status and shipment info.
        </p>

        <form onSubmit={(e) => e.preventDefault()} className="track-order-form">
          <div className="form-group">
            <label className="form-label">Order Number</label>
            <input 
              type="text" 
              placeholder="#12345678" 
              className="form-input" 
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input 
              type="email" 
              placeholder="you@example.com" 
              className="form-input" 
            />
          </div>

          <button className="track-order-submit-btn">
            Track Status
          </button>
        </form>

      </div>
      </div>
    </>
  );
}
