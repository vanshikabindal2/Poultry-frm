import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Stats.css";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { target: 46, suffix: "k", label: "Areas" },
  { target: 35, suffix: "+", label: "Experience" },
  { target: 30, suffix: "T", label: "Products" },
  { target: 10, suffix: "K", label: "Customers" },
];

function Blob() {
  return (
    <svg className="stats__blob" viewBox="0 0 230 240" aria-hidden="true">
      <path
        fill="#214517"
        d="M120 6C175 2 222 40 226 100c4 60-30 120-82 136-45 14-92-10-116-60C6 130 8 70 48 36 68 18 94 8 120 6z"
      />
    </svg>
  );
}

function Spark() {
  return (
    <svg
      className="stats__spark"
      viewBox="0 0 46 46"
      fill="none"
      stroke="#f7c922"
      strokeWidth="5"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M32 4l-4 14M18 22L4 28M40 20l-14 6" />
    </svg>
  );
}

export default function Stats() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray(".stats__item");

      items.forEach((item, i) => {
        const numEl = item.querySelector(".stats__num");
        const target = Number(item.dataset.target);
        const suffix = item.dataset.suffix || "";

        if (reduce) {
          numEl.textContent = target + suffix;
          return;
        }

        const trigger = { trigger: item, start: "top 85%", once: true };

        // blob pop-in
        gsap.from(item, {
          scale: 0.7,
          opacity: 0,
          duration: 0.8,
          ease: "back.out(1.7)",
          delay: i * 0.12,
          scrollTrigger: trigger,
        });

        // number 0 se target tak
        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration: 2.2,
          delay: i * 0.12,
          ease: "power1.out",
          scrollTrigger: trigger,
          onUpdate: () => {
            numEl.textContent = Math.round(counter.val) + suffix;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert(); // cleanup
  }, []);

  return (
    <section className="stats" ref={sectionRef}>
      <p className="stats__tag">High-quality eggs</p>
      <h2 className="stats__title">
        Our results show how we keep improving quality every day
      </h2>
      <p className="stats__sub">
        We’re proud to see our hard work reflected in every egg we deliver.
      </p>

      <div className="stats__grid">
        {STATS.map((s) => (
          <div
            className="stats__item"
            key={s.label}
            data-target={s.target}
            data-suffix={s.suffix}
          >
            <Blob />
            <Spark />
            <div className="stats__num">0{s.suffix}</div>
            <div className="stats__label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}