import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Testimonial.css";

gsap.registerPlugin(ScrollTrigger);

/* ====== Reviews: naya review chahiye to bas yahan object add karo ====== */
const reviews = [
  {
    text: "Lorem Ipsum is simply dummy text of the printing and type setting industry. Lorem Ipsum has been the industry's post standard dummy text ever since the",
    name: "Firdous Moh",
    role: "Partner",
    avatar: "https://t3.ftcdn.net/jpg/06/07/84/82/360_F_607848231_w5iFN4tMmtI2woJjMh7Q8mGvgARnzHgQ.jpg",
  },
  {
    text: "Fresh eggs every morning and the birds are clearly well looked after. Delivery is always on time and the quality never drops.",
    name: "Rahul Verma",
    role: "Customer",
    avatar: "https://t3.ftcdn.net/jpg/19/43/61/78/360_F_1943617882_OtI32xAnfk7LmKkX6I24Rltm54eYJIKs.jpg",
  },
  {
    text: "We have worked with this farm for three years. Honest pricing, healthy stock and a team that actually picks up the phone.",
    name: "Anita Sharma",
    role: "Retailer",
    avatar: "https://storage.ghost.io/c/6d/21/6d217297-aa70-41fe-b68d-e29e411dd3ed/content/images/2022/03/sigmund-MQ2xYBHImKM-unsplash--1--1.jpg",
  },
];

/* ====== Gallery images (9 chahiye 3x3 ke liye) ====== */
const photos = [
  "https://plus.unsplash.com/premium_photo-1661846554697-5455ec0812f2?q=80&w=1167&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  "https://images.pexels.com/photos/17765441/pexels-photo-17765441.jpeg",
  "https://images.pexels.com/photos/41342664/pexels-photo-41342664.jpeg",
  "https://images.unsplash.com/photo-1648141499246-97a0eb56c2fd?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  "https://images.unsplash.com/photo-1541329444622-e85b1a8980df?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  "https://images.pexels.com/photos/9264906/pexels-photo-9264906.jpeg",
  "https://images.unsplash.com/photo-1758589421265-6396816c178c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  "https://images.unsplash.com/photo-1441122456239-401e92b73c65?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  "https://images.pexels.com/photos/20496286/pexels-photo-20496286.jpeg",
];

export default function Testimonial() {
  const [current, setCurrent] = useState(0); // abhi konsa review dikh raha hai
  const root = useRef(null);
  const slideRefs = useRef([]);
  const busy = useRef(false); // animation chal rahi ho to naya click ignore

  /* 1. Gallery: scroll karke section aate hi images ek ek karke khulengi */
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".tm-tile",
        { opacity: 0, scale: 0.6, clipPath: "inset(50% 50% 50% 50%)" },
        {
          opacity: 1,
          scale: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.25, // har image ke beech ka gap
          scrollTrigger: {
            trigger: ".tm-gallery",  // jab ye gallery screen me aaye
            start: "top 75%",        // gallery ka top screen ke 75% par pahunche tab shuru
            toggleActions: "play none none none", // sirf ek baar chalega
            // har baar dobara chalane ke liye: "play none none reset"
          },
        }
      );
    }, root);

    return () => ctx.revert(); // cleanup
  }, []);

  /* 2. Slider: jab bhi current badle, naya review animate hoke aaye */
  useEffect(() => {
    const el = slideRefs.current[current];
    if (!el) return;

    gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.4 });
    const tween = gsap.fromTo(
      el.children,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        onComplete: () => (busy.current = false),
      }
    );

    return () => tween.kill();
  }, [current]);

  /* Purana review hatao, phir state badlo */
  const goTo = (next) => {
    if (busy.current || next === current) return;
    busy.current = true;

    gsap.to(slideRefs.current[current].children, {
      y: -25,
      opacity: 0,
      duration: 0.4,
      stagger: 0.05,
      ease: "power2.in",
      onComplete: () => setCurrent(next),
    });
  };

  /* 3. Auto-play: har 4.5 sec me agla review */
  useEffect(() => {
    const timer = setInterval(() => {
      goTo((current + 1) % reviews.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [current]);

  return (
    <section className="tm-section" ref={root}>
      {/* LEFT: heading + slider */}
      <div className="tm-left">
        <h2 className="tm-title">What They’re Saying</h2>

        <div className="tm-slider">
          {reviews.map((r, i) => (
            <div
              key={r.name}
              ref={(el) => (slideRefs.current[i] = el)}
              className={`tm-slide ${i === current ? "active" : ""}`}
            >
              <p className="tm-quote">“ {r.text} ”</p>
              <img className="tm-avatar" src={r.avatar} alt={r.name} />
              <div className="tm-name">{r.name}</div>
              <div className="tm-role">{r.role}</div>
            </div>
          ))}
        </div>

        <div className="tm-dots">
          {reviews.map((_, i) => (
            <button
              key={i}
              className={`tm-dot ${i === current ? "active" : ""}`}
              aria-label={`Review ${i + 1}`}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      </div>

      {/* RIGHT: 3x3 gallery */}
      <div className="tm-gallery">
        {photos.map((src, i) => (
          <div className="tm-tile" key={i}>
            <img src={src} alt={`Gallery ${i + 1}`} />
          </div>
        ))}
      </div>
    </section>
  );
}