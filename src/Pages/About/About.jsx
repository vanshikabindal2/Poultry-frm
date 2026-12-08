// import "./About.css";


// export default function AboutBanner() {
//   return (
//     <>
//     <section className="about-banner">
//       <div
//         className="about-banner__bg"
//         style={{ backgroundImage: `url(${'https://images.pexels.com/photos/35377864/pexels-photo-35377864.jpeg'})` }}
//       />
//       <div className="about-banner__overlay" />

//       {/* Title + breadcrumb */}
//       <div className="about-banner__content">
//         <h1 className="about-banner__title">About Us</h1>

//         <nav className="about-banner__crumbs" aria-label="Breadcrumb">
//           <a href="/">Home</a>
//           <span>About Us</span>
//         </nav>
//       </div>
//     </section>
//     <section>

//     </section>
//     </>
//   );
// }

import { useEffect, useRef, useState } from "react";
import "./About.css";
import BigTastyAbout from "../BigTastyAbout/BigTastyAbout";
import Features from "../Features/Features";
import WhyChooseUs from "../WhyChooseUs/WhyChooseUs";

const SLIDES = [
  "https://images.pexels.com/photos/6294106/pexels-photo-6294106.jpeg",
  "https://images.pexels.com/photos/4911710/pexels-photo-4911710.jpeg",
  "https://images.pexels.com/photos/4911776/pexels-photo-4911776.jpeg",
  "https://images.pexels.com/photos/4911779/pexels-photo-4911779.jpeg",
];
// Left wali BADI image ke slides
const BIG_SLIDES = [
  "https://images.pexels.com/photos/30654338/pexels-photo-30654338.jpeg",
  "https://images.pexels.com/photos/7798621/pexels-photo-7798621.jpeg",
  "https://images.pexels.com/photos/4911704/pexels-photo-4911704.jpeg",
];
// "22 Years Experience" box ke background slides
const EXP_SLIDES = [
  "https://images.pexels.com/photos/6420/metal-easter-eggs-basket.jpg",
  
];
const SLIDE_DELAY = 4000; // ms (beech wali image)
const BIG_DELAY = 4800; // ms (badi image)
const EXP_DELAY = 3600; // ms (22 years box)

const POINTS = [
  "We are providing different services",
  "We are one of leading company",
  "Profitability is the primary goal of all business",
  "Learn how to grow your Business",
];

function ImageSlider({ images, delay = SLIDE_DELAY, dots = true }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(
      () => setActive((i) => (i + 1) % images.length),
      delay
    );
    return () => clearInterval(id);
  }, [paused, images.length, delay]);

  return (
    <div
      className="about-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {images.map((src, i) => (
        <div
          key={src + i}
          className={`about-slider__slide ${i === active ? "is-active" : ""}`}
          style={{ backgroundImage: `url(${src})` }}
          aria-hidden={i !== active}
        />
      ))}

      {dots && (
        <div className="about-slider__dots" role="tablist" aria-label="Slides">
          {images.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Slide ${i + 1}`}
              className={`about-slider__dot ${i === active ? "is-active" : ""}`}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function AboutIntro() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  // Section screen me aate hi ek baar entrance animation chalega
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className={`about-intro ${inView ? "is-in" : ""}`}>
      <div className="about-intro__grid">
        {/* Left tall image */}
        <div
          className="about-intro__photo about-intro__reveal"
          style={{ "--d": "0ms" }}
        >
          <ImageSlider images={BIG_SLIDES} delay={BIG_DELAY} />
        </div>

        {/* Middle column: experience box + slider */}
        <div className="about-intro__mid">
          <div
            className="about-intro__exp about-intro__reveal"
            style={{ "--d": "120ms" }}
          >
            <div className="about-intro__exp-bg">
              <ImageSlider images={EXP_SLIDES} delay={EXP_DELAY} dots={false} />
            </div>
            <div className="about-intro__exp-tint" />
           
            
          </div>

          <div
            className="about-intro__slider-wrap about-intro__reveal"
            style={{ "--d": "240ms" }}
          >
            <ImageSlider images={SLIDES} />
          </div>
        </div>

        {/* Right content */}
        <div className="about-intro__content">
          <h2
            className="about-intro__title about-intro__reveal"
            style={{ "--d": "200ms" }}
          >
            Welcome to Our Poultry And Egg Farm.
          </h2>

          <p
            className="about-intro__text about-intro__reveal"
            style={{ "--d": "320ms" }}
          >
          Providing fresh, healthy, and high-quality poultry products with a strong commitment to excellence, hygiene, customer satisfaction, and sustainable farming practices.
          </p>

          <ul className="about-intro__list">
            {POINTS.map((p, i) => (
              <li
                key={p}
                className="about-intro__reveal"
                style={{ "--d": `${440 + i * 90}ms` }}
              >
                <span className="about-intro__check">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      d="M5 12.5l4.5 4.5L19 7.5"
                      fill="none"
                      stroke="#14361f"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                {p}
              </li>
            ))}
          </ul>

          <a
            href="/about"
            className="about-intro__btn about-intro__reveal"
            style={{ "--d": "840ms" }}
          >
            <span>Contact US</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M7 17L17 7M9 7h8v8"
                fill="none"
                stroke="#14361f"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

export default function AboutBanner() {
  return (
    <>
      <section className="about-banner">
        <div
          className="about-banner__bg"
          style={{
            backgroundImage: `url(${"https://images.pexels.com/photos/35377864/pexels-photo-35377864.jpeg"})`,
          }}
        />
        <div className="about-banner__overlay" />

        {/* Title + breadcrumb */}
        <div className="about-banner__content">
          <h1 className="about-banner__title">About Us</h1>

          <nav className="about-banner__crumbs" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span>About Us</span>
          </nav>
        </div>
      </section>

      <AboutIntro />
      <BigTastyAbout/>
      <Features/>
      <WhyChooseUs/>
    </>
  );
}