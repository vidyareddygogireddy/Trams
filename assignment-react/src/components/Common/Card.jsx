import React from 'react';
import './Card.css';

const Card = ({ children, className = '', hoverable = true, ...props }) => {
  return (
    <div
      className={`card ${hoverable ? 'card-hoverable' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
