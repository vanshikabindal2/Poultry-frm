
import React from "react";
import { Link } from "react-router-dom";
import "./cta.css";

const cta = ({ variant = "dark" }) => {
  return (
    <section className="cta-section">
      <div className={`cta-banner cta-${variant}`}>

        {/* Decorative Leaves */}
        <div className="cta-leaves cta-leaves-left">
          <span></span>
          <span></span>
          <span></span>
        </div>

        <div className="cta-leaves cta-leaves-right">
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Heading */}
        <div className="cta-heading">
          <div className="cta-label">
            <span className="cta-leaf-icon">❧</span>
            LET'S WORK TOGETHER
          </div>

          <h2>
            We Supply Fresh Products
            <br />
            <strong>To Your Business</strong>
          </h2>
        </div>

        {/* Description */}
        <div className="cta-description">
          <p>
            Freshness, quality and trust in every product.
            We are committed to delivering the best
            products to your business.
          </p>
        </div>

        {/* Button */}
        <div className="cta-action">
          <Link to="/contact" className="cta-button">
            Contact Us
            <span>→</span>
          </Link>

          <div className="cta-tagline">
            Let's grow together
          </div>
        </div>

      </div>
    </section>
  );
};

export default cta;
