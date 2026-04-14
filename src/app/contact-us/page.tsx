"use client";
import React from 'react';
import Breadcrumb from '@/components/Breadcrumb';

export default function ContactUs() {
  return (
    <>
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Contact Us' }]} />
      <div className="contact-wrapper">
      <div className="container">
        <h1 className="contact-header-title">
          Get In Touch
        </h1>
        <p className="contact-header-desc">
          Have a question or just want to say hi? We'd love to hear from you.
        </p>

        <div className="contact-grid">
          
          {/* Contact Information */}
          <div className="contact-info-panel">
            <h3 className="contact-info-title">Contact Information</h3>
            
            <div className="contact-info-list">
              <div>
                <p className="contact-info-label">EMAIL</p>
                <p className="contact-info-text">support@cutegiz.com</p>
              </div>
              <div>
                <p className="contact-info-label">PHONE</p>
                <p className="contact-info-text">+1 (555) 123-4567</p>
              </div>
              <div>
                <p className="contact-info-label">HQ ADDRESS</p>
                <p className="contact-info-text-multiline">123 Fashion Avenue<br />New York, NY 10001<br />United States</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-panel">
            <form onSubmit={(e) => e.preventDefault()} className="contact-form">
              <div className="contact-form-row">
                <div className="contact-form-col">
                  <label className="form-label">First Name</label>
                  <input type="text" className="form-input contact-input" />
                </div>
                <div className="contact-form-col">
                  <label className="form-label">Last Name</label>
                  <input type="text" className="form-input contact-input" />
                </div>
              </div>
              
              <div>
                <label className="form-label">Email Address</label>
                <input type="email" className="form-input contact-input" />
              </div>
              
              <div>
                <label className="form-label">Message</label>
                <textarea rows={5} className="form-input contact-input contact-textarea"></textarea>
              </div>
              
              <button className="contact-submit-btn">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
      </div>
    </>
  );
}
