
import { useEffect, useRef, useState } from "react";
import "./Footer.css";

const links = [
  { label: "Home", href: "/home" },
  { label: "About Us", href: "/about" },
  { label: "Product", href: "/products" },
  { label: "Contact Us", href: "/contact" },
];

const socials = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/your-page",
    icon: "M12 2.04C6.5 2.04 2 6.53 2 12.06c0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.52 1.49-3.9 3.78-3.9 1.1 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7A10 10 0 0 0 22 12.06C22 6.53 17.5 2.04 12 2.04Z",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@jojocherukode9810",
    icon: "M21.6 7.2a2.5 2.5 0 0 0-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.83.43A2.5 2.5 0 0 0 2.4 7.2C2 8.78 2 12 2 12s0 3.22.4 4.8a2.5 2.5 0 0 0 1.77 1.77C5.75 19 12 19 12 19s6.25 0 7.83-.43a2.5 2.5 0 0 0 1.77-1.77C22 15.22 22 12 22 12s0-3.22-.4-4.8ZM10 15V9l5.2 3-5.2 3Z",
  },
];

function Logo() {
  return (
    <a href="/home" className="ft__logo">
      <svg viewBox="0 0 40 46" width="34" height="40">
        <path
          d="M20 2C9 2 2 16 2 27c0 10 8 17 18 17s18-7 18-17C38 16 31 2 20 2Z"
          fill="#fff"
          stroke="#8aa09a"
          strokeWidth="1.4"
        />
        <circle
          cx="20"
          cy="27"
          r="11.5"
          fill="#f5c81b"
          stroke="#214517"
          strokeWidth="2.4"
        />
        <path
          d="M14.5 27l4 4 7.5-8"
          fill="none"
          stroke="#214517"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </svg>
      <span>CoopFarm</span>
    </a>
  );
}

function Hill() {
  return (
    <svg
      className="ft__hill"
      viewBox="0 0 640 250"
      preserveAspectRatio="xMaxYMax meet"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hillGreen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#86c444" />
          <stop offset="100%" stopColor="#4c9a2b" />
        </linearGradient>

        <linearGradient id="darkGreen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6fb235" />
          <stop offset="100%" stopColor="#3f8a25" />
        </linearGradient>
      </defs>

      <path
        d="M470 250V108C520 88 580 70 640 52V250Z"
        fill="url(#darkGreen)"
      />

      <path
        d="M0 250C90 244 170 210 250 168C320 132 390 112 470 108C530 106 600 90 640 70V250Z"
        fill="url(#hillGreen)"
      />

      <path
        d="M520 250C528 200 540 150 575 112C600 104 625 100 640 98V250Z"
        fill="#7d6a43"
      />

      <path
        d="M552 250C556 205 566 160 592 120"
        stroke="#9f8c5a"
        strokeWidth="10"
        fill="none"
        strokeLinecap="round"
      />

      <path
        d="M300 250L505 112"
        stroke="#8c836f"
        strokeWidth="22"
        strokeLinecap="round"
      />

      <path
        d="M300 250L505 112"
        stroke="#b9b09b"
        strokeWidth="22"
        strokeDasharray="9 7"
      />

      <g stroke="#5b5230" strokeWidth="2">
        <path d="M205 182V160M225 172V150M245 162V140M265 152V130" />
        <path d="M205 163L265 133M205 175L265 145" />
      </g>

      <g className="ft__house">
        <rect x="283" y="108" width="150" height="52" fill="#1b1e1c" />
        <rect x="283" y="156" width="150" height="6" fill="#e9ece6" />

        <path d="M270 112L322 64L440 80L440 116Z" fill="#171a18" />
        <path d="M270 112L322 64L448 82L438 100L322 80Z" fill="#6aa52e" />
        <path d="M322 64L448 82L444 88L322 70Z" fill="#8cc74c" />

        <rect x="372" y="54" width="10" height="22" fill="#111" />

        <g fill="#e8ece6">
          <rect x="318" y="86" width="16" height="18" />
          <rect x="372" y="112" width="15" height="17" />
        </g>

        <g fill="#2a2e2c">
          <rect x="321" y="89" width="10" height="12" />
          <rect x="375" y="115" width="9" height="11" />
        </g>

        <path d="M440 120H500V160H440Z" fill="#1b1e1c" />
        <path d="M432 124L452 98L506 108L500 124Z" fill="#6aa52e" />

        <g className="ft__smoke" fill="#fff">
          <circle cx="377" cy="48" r="5" />
        </g>
      </g>

      <g
        className="ft__grass"
        stroke="#a6dd5f"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      >
        <path d="M120 232l-3-12M126 232l2-14M132 232l5-11" />
        <path d="M240 200l-3-12M246 200l2-14M252 200l5-11" />
        <path d="M455 150l-3-10M461 150l2-12M467 150l5-9" />
      </g>
    </svg>
  );
}

export default function Footer() {
  const footerRef = useRef(null);

  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  // Footer visible hone par animation start hogi.
  useEffect(() => {
    const footer = footerRef.current;

    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(footer);

    return () => observer.disconnect();
  }, []);

  // Newsletter form submit handle karta hai.
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    setSent(true);
    setEmail("");

    setTimeout(() => {
      setSent(false);
    }, 3000);
  };

  return (
    <footer
      ref={footerRef}
      className={`ft ${visible ? "is-in" : ""}`}
    >
      <div className="ft__wave">
        <svg viewBox="0 0 2400 40" preserveAspectRatio="none">
          <path
            d="M0 0H2400V22Q2100 42 1800 22T1200 22T600 22T0 22Z"
            fill="#fff"
          />
        </svg>
      </div>

      <div className="ft__inner">

        {/* Farm Logo and Social Links */}
        <div className="ft__col ft__brand" style={{ "--i": 0 }}>
          <Logo />

          <p>
            At our poultry farm, customers can enjoy high-quality poultry
            products produced with care and attention to every detail.
          </p>

          <div className="ft__social">
            {socials.map((social, i) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit our ${social.name} page`}
                style={{ "--k": i }}
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d={social.icon} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* Website Navigation */}
        <div className="ft__col" style={{ "--i": 1 }}>
          <h4>Our Links</h4>

          <ul className="ft__links">
            {links.map((link, i) => (
              <li key={link.label} style={{ "--k": i }}>
                <a href={link.href}>
                  <svg viewBox="0 0 24 24" className="ft__chev">
                    <path d="M9 5l7 7-7 7" />
                  </svg>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter Section */}
        <div className="ft__col ft__news" style={{ "--i": 2 }}>
          <h4>Newsletter</h4>

          <p>Receive news straight to your inbox.</p>

          <form onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Your Email"
              aria-label="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <button type="submit">
              {sent ? "THANKS!" : "SEND"}
            </button>
          </form>
        </div>

      </div>

      <Hill />
    </footer>
  );
}
