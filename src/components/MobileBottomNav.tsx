"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, ShoppingBag, Truck, User } from 'lucide-react';

export default function MobileBottomNav() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Hide if scrolling down, show if scrolling up.
      if (currentScrollY > lastScrollY + 10) {
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY - 10) {
        setIsVisible(true);
      }
      
      // Also show if at the very top
      if (currentScrollY === 0) {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const navLinks = [
    { name: 'Home', href: '/', icon: <Home size={22} /> },
    { name: 'Shop', href: '/shop', icon: <ShoppingBag size={22} /> },
    { name: 'Track', href: '/track-order', icon: <Truck size={22} /> },
    { name: 'Account', href: '/my-account', icon: <User size={22} /> },
  ];

  return (
    <div className={`mobile-bottom-nav ${isVisible ? 'visible' : 'hidden'}`}>
      {navLinks.map((link) => {
        const isActive = pathname === link.href;
        return (
          <Link key={link.href} href={link.href} className={`mobile-nav-item ${isActive ? 'active' : ''}`}>
            {link.icon}
            <span className="mobile-nav-label">{link.name}</span>
          </Link>
        );
      })}
    </div>
  );
}
