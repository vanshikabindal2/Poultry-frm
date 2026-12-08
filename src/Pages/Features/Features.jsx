import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "./Features.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const features = [
  {
    title: "Products Range",
    text: "We offer a wide variety of fresh poultry and eggs, raised with care for every customer.",
    icon: (
      <>
        <path d="M9 14l4-7h38l4 7v41H9zM9 20h46M26 7l-2 13v9l8-4 8 4v-9L38 7" />
        <path d="M16 42h12M32 42h3M16 48h7" />
      </>
    ),
  },
  {
    title: "Quality Matters",
    text: "Every product reflects our promise of freshness, family tradition, and animal respect.",
    icon: (
      <>
        <circle cx="32" cy="24" r="20" />
        <circle cx="32" cy="24" r="14" />
        <path d="M32 15l3 6 6 1-4.500 4.500 1 6.500-5.500-3-5.500 3 1-6.500L23 22l6-1z" />
        <path d="M18 38L5 53h10v9l12-19M46 38l13 15H49v9L37 43" />
      </>
    ),
  },
  {
    title: "Satisfaction",
    text: "We build trust through honest service and fresh poultry that exceeds expectations.",
    icon: (
      <>
        <path d="M16 26v-4a16 16 0 0132 0v4" />
        <rect x="10" y="23" width="7" height="14" rx="3" />
        <rect x="47" y="23" width="7" height="14" rx="3" />
        <path d="M18 22c10 0 17-3 20-8 2 5 5 7 8 8M18 28c0 22 28 22 28 0" />
        <path d="M25 29q2-3 4 0M35 29q2-3 4 0M27 35q5 4 10 0M50 37q0 8-14 7" />
        <path d="M24 44L8 53v8h48v-8l-16-9M18 49l24 12M46 49L22 61" />
      </>
    ),
  },
  {
    title: "Free Shipping",
    text: "Enjoy farm-fresh deliveries right to your door, fast, reliable, and completely free.",
    icon: (
      <>
        <path d="M8 26v35h48V26L46 18M8 26l10-8M8 26l24 19 24-19M8 61l19-20M56 61L37 41" />
        <path d="M18 33V6h28v27M25 12h14v13H25zM30 12v7h4v-7M22 30h10" />
      </>
    ),
  },
];

// Upar aur neeche ka brush jaisa wavy edge
function Wave({ position }) {
  return (
    <svg
      className={`wave wave-${position}`}
      viewBox="0 0 1440 40"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        className="wave-soft"
        d="M0 14C180 2 330 24 520 16S880 0 1060 14s280 8 380-4V40H0z"
      />
      <path d="M0 24C160 12 340 32 540 24S900 12 1080 24s260 6 360-4V40H0z" />
    </svg>
  );
}

export default function Features() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Animation sirf tab jab user ne "reduce motion" on nahi kiya
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray(".feature", sectionRef.current);
        const cleanups = [];

        cards.forEach((card, i) => {
          const icon = card.querySelector(".feature-icon");
          const shapes = icon.querySelectorAll("path, circle, rect");

          // Scroll karne par: card upar aaye, icon draw ho, phir text dikhe
          const tl = gsap.timeline({
            delay: i * 0.15,
            scrollTrigger: { trigger: card, start: "top 85%", once: true },
          });

          tl.from(card, { y: 50, autoAlpha: 0, duration: 0.7, ease: "power3.out" });

          shapes.forEach((shape) => {
            const length = shape.getTotalLength();
            tl.fromTo(
              shape,
              { strokeDasharray: length, strokeDashoffset: length },
              {
                strokeDashoffset: 0,
                duration: 1.2,
                ease: "power2.inOut",
                clearProps: "strokeDasharray,strokeDashoffset",
              },
              0.2
            );
          });

          tl.from(
            card.querySelectorAll("h3, p"),
            { y: 18, autoAlpha: 0, duration: 0.5, stagger: 0.12, ease: "power2.out" },
            0.45
          );

          // Hover par icon uchhle
          const enter = () =>
            gsap.to(icon, { y: -10, scale: 1.12, duration: 0.35, ease: "back.out(2)", overwrite: "auto" });
          const leave = () =>
            gsap.to(icon, { y: 0, scale: 1, duration: 0.35, ease: "power2.out", overwrite: "auto" });

          card.addEventListener("mouseenter", enter);
          card.addEventListener("mouseleave", leave);
          cleanups.push(() => {
            card.removeEventListener("mouseenter", enter);
            card.removeEventListener("mouseleave", leave);
            gsap.killTweensOf(icon);
            gsap.set(icon, { clearProps: "transform" });
          });
        });

        // Wavy edges halke halke hilte rahein
        gsap.to(".wave-soft", {
          scaleY: 1.35,
          transformOrigin: "bottom center",
          duration: 2.5,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });

        return () => cleanups.forEach((fn) => fn());
      });
    },
    { scope: sectionRef }
  );
  return (
    <section className="features" ref={sectionRef}>
      <Wave position="top" />

      <div className="features-body">
        <div className="features-grid">
          {features.map((item) => (
            <article className="feature" key={item.title}>
              <svg className="feature-icon" viewBox="0 0 64 68" aria-hidden="true">
                {item.icon}
              </svg>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>

      <Wave position="bottom" />
    </section>
  );
}