import React, { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="elementum-nav">
      <div className="container nav-container">
        <a href="#" className="nav-logo">
          Elementum
        </a>

        <div className={`nav-links ${isOpen ? 'active' : ''}`}>
          <a href="#" onClick={() => setIsOpen(false)}>Home</a>
          <a href="#" onClick={() => setIsOpen(false)}>Studio</a>
          <a href="#" onClick={() => setIsOpen(false)}>Services</a>
          <a href="#" onClick={() => setIsOpen(false)}>Contact</a>
          <a href="#" onClick={() => setIsOpen(false)}>FAQs</a>
        </div>

        <button 
          className="nav-hamburger" 
          onClick={() => setIsOpen(!isOpen)} 
          aria-label="Toggle Navigation"
        >
          <span className="bar"></span>
          <span className="bar"></span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
