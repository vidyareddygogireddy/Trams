import React from 'react';
import * as Icons from 'lucide-react';
import Card from '../Common/Card';
import './Features.css';

const FeatureCard = ({ icon, title, description }) => {
  // Dynamically look up the icon component from lucide-react
  const IconComponent = Icons[icon] || Icons.HelpCircle;

  return (
    <Card className="feature-card">
      <div className="feature-icon-wrapper">
        <IconComponent className="feature-icon" size={24} />
      </div>
      <h3 className="feature-card-title">{title}</h3>
      <p className="feature-card-description">{description}</p>
    </Card>
  );
};

export default FeatureCard;
