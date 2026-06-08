import React from 'react';
import { testimonialsData } from '../../data/testimonialsData';
import './Testimonials.css';

const Testimonials = () => {
  const { quote, profiles } = testimonialsData;

  return (
    <section id="testimonials" className="elementum-testimonials">
      <div className="container">
        {/* Title */}
        <h2 className="testimonials-title">
          <span className="highlight-pill green">What</span> our customer<br />
          says <span className="scribble-underline">About Us</span>
        </h2>

        {/* Outer wrap containing speech container + floating avatars */}
        <div className="testimonials-interactive-area">
          
          {/* Floating Customer Circles */}
          {profiles.map((p) => (
            <div
              key={p.id}
              className="floating-customer-circle"
              style={{
                width: `${p.size}px`,
                height: `${p.size}px`,
                top: p.top,
                left: p.left || 'auto',
                right: p.right || 'auto',
              }}
            >
              <img src={p.img} alt="Customer" />
            </div>
          ))}

          {/* Centralized Testimonial Speech Bubble */}
          <div className="speech-bubble-card">
            <span className="quote-mark open">“</span>
            <p className="speech-quote-text">{quote}</p>
            <span className="quote-mark close">”</span>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Testimonials;
