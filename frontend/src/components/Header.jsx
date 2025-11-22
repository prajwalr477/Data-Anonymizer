import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header__container">
        <div className="header__logo">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="8" fill="#4A90E2"/>
            <path d="M16 8L20 12H18V20H14V12H12L16 8Z" fill="white"/>
            <rect x="10" y="22" width="12" height="2" fill="white"/>
          </svg>
          <h1>Privacy Guard</h1>
        </div>
        <p className="header__tagline">Protect Your Sensitive Data</p>
      </div>
    </header>
  );
};

export default Header;
