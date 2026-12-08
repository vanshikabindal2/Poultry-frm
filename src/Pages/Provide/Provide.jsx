import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Provide.css";

gsap.registerPlugin(ScrollTrigger);

const demos = [
  {
    tagline: "Freshness You Can Trust, Quality You Deserve.",
    title: "Fresh eggs and chicken you can bring home with confidence",
    lead: "Our journey has just begun, and quality and cleanliness are at the heart of everything we do.",
    text: "Whether you need supplies for your home, shop or restaurant, share your requirement with us and we will be happy to help.",
    button: "CONTACT US",
    card: "Fresh from our farm, handled with hygiene",
    image: "https://images.pexels.com/photos/27083559/pexels-photo-27083559.jpeg",
  },
];

function ProvideSection({
  tagline,
  title,
  lead,
  text,
  button,
  card,
  image,
  link = "#contact",
}) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      // Left content: ek ek karke upar aata hua
      tl.from(".provider-content > *", {
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
      })
        // Photo: right se slide
        .from(
          ".photo",
          {
            x: 150,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
          },
          0
        )
        // Green card: right se aake apni jagah (top-left) pe settle
        .from(
          ".card",
          {
            x: 200,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
          },
          0.3
        )
        // Spark icon: pop-in
        .from(
          ".spark",
          {
            scale: 0,
            rotate: -90,
            opacity: 0,
            duration: 0.6,
            ease: "back.out(2)",
            transformOrigin: "center",
          },
          0.9
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="provider" ref={sectionRef}>
      <div className="provider-content">
        <p className="tagline">{tagline}</p>
        <h2>{title}</h2>
        <p className="lead">{lead}</p>
        <p className="text">{text}</p>
        <a href={link} className="btn">{button}</a>
      </div>

      <div className="visual">
        <div className="photo">
          <img src={image} alt="Fresh farm products" />
        </div>

        <svg className="spark" viewBox="0 0 50 50" aria-hidden="true">
          <path d="M40 5l4 18M16 17l17 16M5 40l22 6" />
        </svg>

        <div className="card">{card}</div>
      </div>
      
    </section>
  );
}

export default function App() {
  return (
    <>
      {demos.map((demo) => (
        <ProvideSection key={demo.title} {...demo} />
      ))}
    </>
  );
}