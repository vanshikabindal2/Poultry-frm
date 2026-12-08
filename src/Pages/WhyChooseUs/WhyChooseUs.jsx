import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./WhyChooseUs.css";

// Apni images yahan lagao
// import bgImg from "../assets/why-bg.jpg";
// import henImg from "../assets/hen.jpg";
// import organicBadge from "../assets/organic-badge.svg";

gsap.registerPlugin(ScrollTrigger);

const points = [
   "Fresh and Healthy Poultry Products",
  "High Standards of Farm Hygiene",
  "Quality Feed and Proper Bird Care",
  "Trusted Service and Customer Satisfaction"
];

const WhyChooseUs = () => {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          once: true,
        },
      });

      // 1) Pehle image LEFT se aaye
      tl.from(imageRef.current, { x: -200, opacity: 0, duration: 1 })
        // 2) Phir text RIGHT se aaye
        .from(
          ".wcu-text-item",
          { x: 200, opacity: 0, duration: 0.8, stagger: 0.15 },
          "-=0.1"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="wcu"
      ref={sectionRef}
      style={{ backgroundImage: `url(${'https://images.unsplash.com/photo-1556316918-880f9e893822?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'})` }}
    >
      <div className="wcu-overlay" />

      <div className="wcu-container">
        {/* TEXT */}
        <div className="wcu-text">
          <h6 className="wcu-eyebrow wcu-text-item">WHY CHOOSE US</h6>
          <h2 className="wcu-title wcu-text-item">
            GET THE DIFFERENT TASTE HERE
          </h2>
          <p className="wcu-desc wcu-text-item">
           At our poultry farm, we believe in quality, care, and freshness. We maintain high standards of hygiene, ensure healthy poultry farming practices, and deliver fresh products while building long-term customer trust.
          </p>

          <ul className="wcu-list">
            {points.map((item, i) => (
              <li className="wcu-list-item wcu-text-item" key={i}>
                <svg
                  className="wcu-check"
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="wcu-image-wrap" ref={imageRef}>
          <img src='https://img.magnific.com/free-photo/hens-factory-chicken-cages_335224-1406.jpg?semt=ais_hybrid&w=740&q=80' alt="Organic product" className="wcu-badge" />
          <div className="wcu-image-card">
            <img src='https://plus.unsplash.com/premium_photo-1664303893633-1544fcd8baed?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' alt="Organic hen" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;