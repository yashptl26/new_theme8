'use client';

import { useEffect, useState } from 'react';

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState('theme-1');

  useEffect(() => {
    // Determine initial theme
    const savedTheme = localStorage.getItem('app-theme') || 'theme-1';
    setTheme(savedTheme);
    document.documentElement.className = savedTheme;
  }, []);

  const changeTheme = (newTheme: string) => {
    setTheme(newTheme);
    localStorage.setItem('app-theme', newTheme);
    document.documentElement.className = newTheme;
  };

  return (
    <div className="theme-switcher">
      <div className="theme-switcher-label">Themes</div>
      <div className="theme-switcher-buttons">
        <button 
          className={`theme-btn ${theme === 'theme-1' ? 'active' : ''}`}
          onClick={() => changeTheme('theme-1')}
        >
          1
        </button>
        <button 
          className={`theme-btn ${theme === 'theme-2' ? 'active' : ''}`}
          onClick={() => changeTheme('theme-2')}
        >
          2
        </button>
        <button 
          className={`theme-btn ${theme === 'theme-3' ? 'active' : ''}`}
          onClick={() => changeTheme('theme-3')}
        >
          3
        </button>
      </div>
    </div>
  );
}
