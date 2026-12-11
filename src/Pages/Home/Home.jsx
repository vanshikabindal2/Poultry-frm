import { useState, useEffect, useRef } from "react";
import "./Home.css";
import WePrioritize from "../WePriotize/WePriotize";
import Provide from "../Provide/Provide";
import Features from "../Features/Features";
import Stats from "../Stats/Stats";
import OurService from "../OurServices/OurService";
import OurProduct from "../OurProduct/OurProduct";
import Testimonial from "../Testimonial/Testimonial";
import Cta from "../CTA/Cta";

// image ko chhota karke mangwate hai taaki page jaldi khule
const SIZE = "?auto=compress&cs=tinysrgb&w=1200";

const slides = [
  {
    image: "https://images.pexels.com/photos/19972937/pexels-photo-19972937.jpeg",
    kicker: "No antibiotics, no growth stimulants!",
    title: "Fresh eggs for you every day!",
    text: "From farm to table, our eggs are simply incredible.",
    btn: "Contact us",
    link: "#contact",
  },
  {
    image: "https://images.pexels.com/photos/11350102/pexels-photo-11350102.jpeg",
    kicker: "Free-range and happy",
    title: "Healthy hens, happy farm",
    text: "Our birds roam in open space with clean water and natural feed, every single day.",
    btn: "About us",
    link: "#about",
  },
  {
    image: "https://images.pexels.com/photos/35877058/pexels-photo-35877058.jpeg",
    kicker: "Quality you can taste",
    title: "Farm-fresh poultry, delivered with care",
    text: "Clean farms, honest feed and fast delivery, so your family always gets the best.",
    btn: "Our products",
    link: "#products",
  },
];

export default function Home() {
  const [current, setCurrent] = useState(0);
  const startX = useRef(0);

  function showSlide(number) {
    // last ke baad pehli slide, aur pehli se pehle last
    setCurrent((number + slides.length) % slides.length);
  }

  // har 5.5 second me agli slide
  useEffect(() => {
    const timer = setTimeout(() => showSlide(current + 1), 5500);
    return () => clearTimeout(timer);
  }, [current]);

  // mobile me swipe
  function handleTouchStart(e) {
    startX.current = e.touches[0].clientX;
  }

  function handleTouchEnd(e) {
    const distance = e.changedTouches[0].clientX - startX.current;
    if (distance > 50) showSlide(current - 1);
    if (distance < -50) showSlide(current + 1);
  }

  return (
    <>
      <section
        className="hero"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {slides.map((slide, i) => (
          <div key={slide.title} className={i === current ? "slide active" : "slide"}>
            <img
              className="photo"
              src={slide.image + SIZE}
              alt={slide.title}
              fetchPriority={i === 0 ? "high" : "low"}
            />
            <div className="caption">
              <span className="kicker">{slide.kicker}</span>
              <h1>{slide.title}</h1>
              <p>{slide.text}</p>
              <a href={slide.link} className="hero-btn">
                {slide.btn}
              </a>
            </div>
          </div>
        ))}

        <button
          className="hero-arrow prev"
          aria-label="Previous slide"
          onClick={() => showSlide(current - 1)}
        />
        <button
          className="hero-arrow next"
          aria-label="Next slide"
          onClick={() => showSlide(current + 1)}
        />

        <div className="hero-dots">
          {slides.map((slide, i) => (
            <button
              key={slide.title}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => showSlide(i)}
            >
              {i === current && <i />}
            </button>
          ))}
        </div>
      </section>

      <WePrioritize />
      <Provide />
      <Features />
      <Stats />
      <OurService />
      <OurProduct />
      <Testimonial />
      <Cta />
    </>
  );
}