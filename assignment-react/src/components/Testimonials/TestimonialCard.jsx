import React from 'react';
import Card from '../Common/Card';
import { Star } from 'lucide-react';
import './Testimonials.css';

const TestimonialCard = ({ name, role, avatar, content, rating }) => {
  return (
    <Card className="testimonial-card">
      <div className="testimonial-rating">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={16}
            className={i < rating ? 'star-icon filled' : 'star-icon'}
          />
        ))}
      </div>
      <p className="testimonial-content">"{content}"</p>
      <div className="testimonial-user">
        <img src={avatar} alt={name} className="testimonial-avatar" />
        <div className="testimonial-info">
          <h4 className="testimonial-name">{name}</h4>
          <span className="testimonial-role">{role}</span>
        </div>
      </div>
    </Card>
  );
};

export default TestimonialCard;
