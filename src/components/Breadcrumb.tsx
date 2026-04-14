import React from 'react';
import Link from 'next/link';
import { Home, ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <div className="custom-breadcrumb-banner">
      <div className="container">
        <nav className="pill-breadcrumb" aria-label="Breadcrumb">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            const isFirst = index === 0 && item.label.toLowerCase() === 'home';
            return (
              <React.Fragment key={index}>
                {item.href && !isLast ? (
                  <Link href={item.href} className="pill-crumb-link">
                    {isFirst && <Home size={16} className="pill-crumb-icon" />}
                    <span>{item.label}</span>
                  </Link>
                ) : (
                  <span className={`pill-crumb-current ${isLast ? 'active' : ''}`}>
                    {isFirst && <Home size={16} className="pill-crumb-icon" />}
                    <span>{item.label}</span>
                  </span>
                )}
                {!isLast && <ChevronRight size={18} className="pill-crumb-separator" />}
              </React.Fragment>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
