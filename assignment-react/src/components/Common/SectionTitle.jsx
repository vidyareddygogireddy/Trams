import React from 'react';
import './SectionTitle.css';

const SectionTitle = ({ title, subtitle, badge, align = 'center' }) => {
  return (
    <div className={`section-header text-${align}`}>
      {badge && <span className="section-badge">{badge}</span>}
      <h2 className="section-title gradient-text">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
};

export default SectionTitle;
