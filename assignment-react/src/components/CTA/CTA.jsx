import React from 'react';
import './CTA.css';

const CTA = () => {
  return (
    <section id="cta" className="elementum-cta">
      <div className="container cta-container">
        
        {/* Floating Purple Semicircle on the right */}
        <div className="cta-purple-semicircle"></div>

        {/* Decorative Down Arrows */}
        <div className="cta-down-arrows">
          <svg width="80" height="60" viewBox="0 0 80 60" fill="none">
            {/* Arrow 1 */}
            <path d="M20,10 C25,25 22,35 15,45" stroke="#f28b82" strokeWidth="2" fill="none" />
            <path d="M10,38 L16,47 L23,41" stroke="#f28b82" strokeWidth="2" fill="none" />
            
            {/* Arrow 2 */}
            <path d="M50,8 C55,23 52,33 45,43" stroke="#f28b82" strokeWidth="2" fill="none" />
            <path d="M40,36 L46,45 L53,39" stroke="#f28b82" strokeWidth="2" fill="none" />
          </svg>
        </div>

        <h2 className="cta-heading">Subscribe to<br />our newsletter</h2>
        <p className="cta-subtext">To make your stay special and even more memorable</p>
        
        <button className="cta-black-button">Subscribe Now</button>
      </div>
    </section>
  );
};

export default CTA;
