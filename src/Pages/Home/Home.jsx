import { useState, useEffect, useRef } from "react";
import "./Home.css";
import WePrioritize from "../WePriotize/WePriotize"
import Provide from '../Provide/Provide'
import Features from "../Features/Features";
import Stats from "../Stats/Stats";
import OurService from "../OurServices/OurService";
import OurProduct from "../OurProduct/OurProduct";
import Cta from "../CTA/Cta";
import Testimonial from "../Testimonial/Testimonial";
const SLIDES = [
  {
    image: "https://images.pexels.com/photos/19972937/pexels-photo-19972937.jpeg",
    kicker: "No antibiotics, no growth stimulants!",
    title: "Fresh eggs for you every day!",
    text: "From farm to table, our eggs are simply incredible.",
    btn: "Contact us",
    href: "#contact",
  },
  {
    image: "https://images.pexels.com/photos/11350102/pexels-photo-11350102.jpeg",
    kicker: "Free-range and happy",
    title: "Healthy hens, happy farm",
    text: "Our birds roam in open space with clean water and natural feed, every single day.",
    btn: "About us",
    href: "#about",
  },
  {
    image: "https://images.pexels.com/photos/35877058/pexels-photo-35877058.jpeg",
    kicker: "Quality you can taste",
    title: "Farm-fresh poultry, delivered with care",
    text: "Clean farms, honest feed and fast delivery, so your family always gets the best.",
    btn: "Our products",
    href: "#products",
  },
];

const DURATION = 5500; // ms

export default function Home() {
  const [index, setIndex] = useState(0);
  const touchX = useRef(null);
  const total = SLIDES.length;

  const go = (n) => setIndex((n + total) % total);

  /* Autoplay (restarts whenever slide changes) */
  useEffect(() => {
    const t = setTimeout(() => go(index + 1), DURATION);
    return () => clearTimeout(t);
  }, [index]);

  const onTouchStart = (e) => (touchX.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const d = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(d) > 50) go(index + (d < 0 ? 1 : -1));
    touchX.current = null;
  };

  return (
    <>
    <section
      className="hero"
      style={{ "--dur": `${DURATION}ms` }}
      aria-roledescription="carousel"
      aria-label="CoopFarm highlights"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {SLIDES.map(({ image, kicker, title, text, btn, href }, i) => (
        <div key={title} className={`slide ${i === index ? "active" : ""}`}>
          <img className="photo" src={image} alt="" />
          <div className="caption">
            <span className="kicker">{kicker}</span>
            <h1>{title}</h1>
            <p>{text}</p>
            <a href={href} className="hero-btn">{btn}</a>
          </div>
        </div>
      ))}

      <button className="hero-arrow prev" aria-label="Previous slide" onClick={() => go(index - 1)} />
      <button className="hero-arrow next" aria-label="Next slide" onClick={() => go(index + 1)} />

      <div className="hero-dots">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            className={i === index ? "active" : ""}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => go(i)}
          >
            {i === index && <i key={index} />}
          </button>
        ))}
      </div>
    </section>
    <WePrioritize/>
    <Provide/>
    <Features/>
    <Stats/>
    <OurService/>
  <OurProduct/>
    <Testimonial/>
  <Cta/>

    </>
  );
}