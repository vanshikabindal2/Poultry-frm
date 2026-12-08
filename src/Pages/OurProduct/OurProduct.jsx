import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "./OurProduct.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const products = [
  {
    icon: "🥚",
    title: "Egg",
    description: "Our eggs are 100% organic, farm fresh.",
  },
  {
    icon: "🐣",
    title: "Chicks",
    description:
      "We distribute our chicks to our farms only after 21 days of incubation to ensure they are healthy.",
  },
  {
    icon: "🌾",
    title: "Feed",
    description:
      "No chemicals whatsoever are included in the feed that we give to our farm animals so that their products are 100% farm fresh and organic.",
  },
  {
    icon: "🍗",
    title: "Processed Meat",
    description:
      "Our processed meat contains salt and other permitted preservatives that greatly enhance their shelf life. They also contain probiotics to aid in digestion.",
  },
];

const OurProduct = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const q = gsap.utils.selector(section);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // ---------- 1. Heading ----------
        const head = gsap.timeline({
          scrollTrigger: { trigger: section, start: "top 75%" },
        });

        head
          .from(q(".products-label"), { scaleX: 0, autoAlpha: 0, duration: 0.7, ease: "back.out(1.7)" })
          .from(q(".products-label span"), { scaleX: 0, duration: 0.4 })
          .from(q(".word"), { yPercent: 110, rotation: 8, duration: 0.8, stagger: 0.08, ease: "power4.out" }, "-=0.5")
          .from(q(".products-heading p"), { autoAlpha: 0, letterSpacing: "8px", duration: 0.8 }, "-=0.4");

        // ---------- 2. Cards signboard ki tarah jhool kar khulte hain ----------
        const grid = q(".products-grid")[0];

        q(".card-slot").forEach((slot) => {
          const pick = gsap.utils.selector(slot);

          const tl = gsap.timeline({
            // ek line ke cards baari-baari aayenge
            delay: (slot.offsetLeft - grid.offsetLeft) / grid.offsetWidth * 0.7,
            scrollTrigger: { trigger: slot, start: "top 82%", once: true },
          });

          tl.from(pick(".card-motion"), {
            rotationX: -95,
            transformPerspective: 900,
            duration: 1.8,
            ease: "elastic.out(1, 0.45)",
          })
            .from(pick(".card-motion"), { autoAlpha: 0, duration: 0.25 }, 0)
            .from(pick(".icon-motion"), { y: -90, scale: 0, duration: 1, ease: "bounce.out" }, 0.35)
            .from(pick(".product-card h3, .product-card p"), { y: 25, autoAlpha: 0, duration: 0.5, stagger: 0.12 }, 0.45)
            .from(pick(".product-line"), { scaleX: 0, duration: 0.6, ease: "power3.out" }, 0.6)
            // neeche ki green wave bharti hui upar aati hai
            .from(pick(".product-bottom"), { y: 45, duration: 0.9, ease: "back.out(3)" }, 0.7);
        });

        // ---------- 3. Scroll ki speed se cards hawa mein hilte hain ----------
        const swing = q(".card-motion").map((el) =>
          gsap.quickSetter(el, "rotation", "deg")
        );
        const wind = { angle: 0 };
        const apply = () =>
          swing.forEach((set, i) => set(wind.angle * (i % 2 ? 0.7 : 1)));
        const clamp = gsap.utils.clamp(-9, 9);

        ScrollTrigger.create({
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const angle = clamp(self.getVelocity() / -180);
            if (Math.abs(angle) > Math.abs(wind.angle)) {
              wind.angle = angle;
              gsap.to(wind, {
                angle: 0,
                duration: 1.6,
                ease: "elastic.out(1, 0.3)",
                overwrite: true,
                onUpdate: apply,
              });
            }
          },
        });

        // ---------- 4. Icons halke-halke float karte hain ----------
        gsap.to(q(".icon-float"), {
          y: -8,
          duration: 1.4,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          stagger: 0.25,
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section className="products-section" ref={sectionRef}>
      <div className="products-container">

        <div className="products-heading">
          <div className="products-label">
            <span></span>
            Our Products
            <span></span>
          </div>

          <h2>
            <span className="word-mask"><span className="word">What</span></span>
            {" "}
            <span className="word-mask"><span className="word">We</span></span>
            {" "}
            <span className="word-mask"><span className="word">Provide</span></span>
            {" "}
            <span className="word-mask"><span className="word">For</span></span>
            {" "}
            <span className="word-mask"><span className="word">Your</span></span>
            <br />
            <strong>
              <span className="word-mask"><span className="word">Better</span></span>
              {" "}
              <span className="word-mask"><span className="word">Health</span></span>
            </strong>
          </h2>

          <p>Natural • Healthy • Reliable</p>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <div className="card-slot" key={product.title}>
              <div className="card-motion">
                <div className="product-card">

                  <div className="product-icon">
                    <span className="icon-float">
                      <span className="icon-motion">{product.icon}</span>
                    </span>
                  </div>

                  <h3>{product.title}</h3>

                  <div className="product-line"></div>

                  <p>{product.description}</p>

                  <div className="product-bottom"></div>

                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default OurProduct;