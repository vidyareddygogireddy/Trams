import React from 'react';
import './Features.css';

const Features = () => {
  return (
    <section className="features-section">
      {/* Decorative Red Curved Path SVG flowing between section 2 and 3 */}
      <div className="curved-red-line-svg">
        <svg width="1000" height="400" viewBox="0 0 1000 400" fill="none">
          <path d="M900,10 C700,100, 300,50, 450,220 C600,380, 100,320, 50,380" stroke="#f28b82" strokeWidth="2.5" fill="none" strokeDasharray="6 4" />
        </svg>
      </div>

      <div className="container">
        {/* Section 2: "Tomorrow should be better than today" */}
        <div className="split-feature-row first-row">
          <div className="feature-text-side">
            <h2 className="feature-row-title">
              <span className="scribble-underline">Tomorrow</span> should<br />
              be better than <span className="highlight-pill green">today</span>
            </h2>
            <p className="feature-row-description">
              We are a team of strategists, designers, communicators, researchers. Together, we believe that progress only happens when you refuse to play things safe.
            </p>
            <a href="#" className="read-more-link">Read more</a>
          </div>

          <div className="feature-visual-side">
            <div className="image-frame-wrapper first-frame">
              {/* Offset Red Rectangle behind image */}
              <div className="deco-offset-rect red-solid"></div>
              <div className="circular-image-container">
                <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600" alt="Team working" />
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: "See how we can help you progress" */}
        <div className="split-feature-row second-row">
          <div className="feature-visual-side">
            <div className="image-frame-wrapper second-frame">
              {/* Offset Red Outlined Square behind image */}
              <div className="deco-offset-rect red-outlined"></div>
              {/* Solid Red Triangle Decor at bottom-right of circle */}
              <div className="deco-solid-triangle">
                <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
                  <polygon points="30,0 60,60 0,60" fill="#f28b82" />
                </svg>
              </div>
              <div className="circular-image-container">
                <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600" alt="Collaboration" />
              </div>
            </div>
          </div>

          <div className="feature-text-side">
            <h2 className="feature-row-title">
              <span className="highlight-pill green">See</span> how we can<br />
              help you <span className="scribble-underline">progress</span>
            </h2>
            <p className="feature-row-description">
              We add a layer of fearless insights and action that allows change makers to accelerate their progress in areas such as brand, design, digital platforms and social research.
            </p>
            <a href="#" className="read-more-link">Read more</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
