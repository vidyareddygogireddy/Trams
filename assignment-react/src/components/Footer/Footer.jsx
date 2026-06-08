import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="elementum-footer">
      <div className="container">
        
        {/* Top border line */}
        <hr className="footer-divider" />

        <div className="footer-grid">
          {/* Column 1 */}
          <div className="footer-col">
            <h4 className="footer-col-title">Company</h4>
            <ul className="footer-col-links">
              <li><a href="#">Home</a></li>
              <li><a href="#">Studio</a></li>
              <li><a href="#">Service</a></li>
              <li><a href="#">Blog</a></li>
            </ul>
          </div>

          {/* Column 2 */}
          <div className="footer-col">
            <h4 className="footer-col-title">Terms & Policies</h4>
            <ul className="footer-col-links">
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms & Conditions</a></li>
              <li><a href="#">Explore</a></li>
              <li><a href="#">Accessibility</a></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="footer-col">
            <h4 className="footer-col-title">Follow Us</h4>
            <ul className="footer-col-links">
              <li><a href="#">Instagram</a></li>
              <li><a href="#">LinkedIn</a></li>
              <li><a href="#">Youtube</a></li>
              <li><a href="#">Twitter</a></li>
            </ul>
          </div>

          {/* Column 4 - Contact Details */}
          <div className="footer-col">
            <h4 className="footer-col-title">Terms & Policies</h4>
            <ul className="footer-col-links contact-info">
              <li>1498w Fluton ste, STE<br />2D Chicgo, IL 63867.</li>
              <li>(123) 456789000</li>
              <li><a href="mailto:info@elementum.com" className="email-link">info@elementum.com</a></li>
            </ul>
          </div>
        </div>

        {/* Copyright notice */}
        <div className="footer-bottom-copyright">
          &copy; {new Date().getFullYear()} Elementum. All rights reserved
        </div>
      </div>
    </footer>
  );
};

export default Footer;
