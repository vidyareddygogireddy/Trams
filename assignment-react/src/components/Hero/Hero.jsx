import React from 'react';
import './Hero.css';

const Hero = () => {
  // Scatters profiles at the bottom of the Hero section, mirroring the Figma screenshot.
  const teamProfiles = [
    { id: 1, img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200", size: 120, bottom: "50px", left: "4%" },
    { id: 2, img: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200", size: 140, bottom: "150px", left: "12%" },
    { id: 3, img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=250", size: 170, bottom: "250px", left: "24%" },
    { id: 4, img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200", size: 160, bottom: "40px", left: "32%" },
    { id: 5, img: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=200", size: 150, bottom: "210px", left: "46%" },
    { id: 6, img: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200", size: 140, bottom: "100px", left: "54%" },
    { id: 7, img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=250", size: 175, bottom: "230px", left: "67%" },
    { id: 8, img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200", size: 130, bottom: "70px", left: "79%" },
  ];

  return (
    <header className="elementum-hero">
      {/* Decorative hand-drawn wave line on the left */}
      <div className="left-decorative-svg">
        <svg width="60" height="240" viewBox="0 0 60 240" fill="none">
          <path d="M10 10 C30 50, -10 90, 20 130 C50 170, 0 210, 30 230" stroke="#000000" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      </div>

      <div className="container hero-wrapper">
        <div className="hero-text-block">
          <h1 className="main-headline">
            The <span className="scribble-underline">thinkers</span> and<br />
            doers were <span className="highlight-pill pink">changing</span><br />
            the <span className="highlight-pill green">status Quo</span> with
          </h1>
          
          {/* Floating purple half circle on the right */}
          <div className="purple-deco-shape">
            <div className="semicircle"></div>
          </div>
          
          <p className="sub-paragraph">
            We are a team of strategists, designers, communicators, researchers. Together,<br />
            we believe that progress only happens when you refuse to play things safe.
          </p>
        </div>
      </div>

      {/* Floating Team Circle Grid at the bottom */}
      <div className="team-circles-container">
        {teamProfiles.map((p) => (
          <div
            key={p.id}
            className="floating-team-circle"
            style={{
              width: `${p.size}px`,
              height: `${p.size}px`,
              bottom: p.bottom,
              left: p.left || 'auto',
              right: p.right || 'auto',
            }}
          >
            <img src={p.img} alt="Team member" />
          </div>
        ))}
      </div>
    </header>
  );
};

export default Hero;
