import React from 'react';
import { ArrowRight } from 'lucide-react';
import { featuresData } from '../../data/featuresData';
import './Offers.css';

const Offers = () => {
  return (
    <section className="offers-section">
      <div className="container">
        <h2 className="offers-main-title">
          What we <span className="highlight-pill green">can</span><br />
          <span className="scribble-underline">offer you!</span>
        </h2>

        <div className="offers-list">
          {featuresData.map((offer) => (
            <div key={offer.id} className="offers-row">
              <div className="offers-row-left">
                <p>{offer.leftText}</p>
              </div>
              <div className="offers-row-right">
                <h3>{offer.rightText}</h3>
                <ArrowRight className="row-arrow-icon" size={28} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Offers;
