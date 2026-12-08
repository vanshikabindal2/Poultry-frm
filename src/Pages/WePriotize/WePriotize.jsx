import { useState } from "react";
import "./WePriotize.css";
// Real photo (Pexels). Apni photo lagani ho toh bas ye link badlo
const myImage = "https://images.pexels.com/photos/17012269/pexels-photo-17012269/free-photo-of-portrait-of-a-hen.jpeg?auto=compress&cs=tinysrgb&w=1200";

const POINTS = [
  {
    title: "Modern, bright barns",
    text: "Clean, well-ventilated barns with daylight and temperature control give every bird comfort.",
    icon: (
      <>
        <path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" />
        <path d="M9 21v-6h6v6" />
      </>
    ),
  },
  {
    title: "Fresh, quality eggs",
    text: "Collected daily and graded by hand, so what reaches you is always fresh.",
    icon: <path d="M12 3c4 0 7 5 7 9a7 7 0 0 1-14 0c0-4 3-9 7-9z" />,
  },
  {
    title: "Reliable wholesale delivery",
    text: "On-time delivery at wholesale prices, scheduled around your business.",
    icon: (
      <>
        <path d="M1 6h13v10H1zM14 10h5l3 3v3h-8z" />
        <circle cx="6" cy="18" r="2" />
        <circle cx="18" cy="18" r="2" />
      </>
    ),
  },
];

export default function WePriotize({ phone = "+1 (123) 456-7890" }) {
  const [sent, setSent] = useState(false);
  const tel = "tel:" + phone.replace(/[^\d+]/g, "");

  return (
    <section className="ps">
      <div className="ps-wrap ps-grid">
        <div className="ps-visual">
          <div className="ps-egg">
            <img src={myImage} alt="Hen at our farm" />
          </div>
          <div className="ps-badge">
            <b>100%</b>
            <span>free-range, fed on natural grain</span>
          </div>
        </div>

        <div>
          <h1 className="ps-title">Healthy poultry, raised with family care</h1>
          <p className="ps-lead">
            Every bird on our farm gets clean air, daylight and space to move. That is why our meat and eggs taste the way they should.
          </p>

          <ul className="ps-points">
            {POINTS.map((p) => (
              <li key={p.title}>
                <span className="ps-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {p.icon}
                  </svg>
                </span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="ps-order">
            <div className="ps-order-txt">
              <small>How can I place an order?</small>
              <a className="ps-num" href={tel}>{phone}</a>
            </div>
            <button className="ps-btn" type="button" disabled={sent} onClick={() => setSent(true)}>
              {sent ? "Request sent" : "Request a call back"}
            </button>
            
          </div>
        </div>
      </div>
    </section>
  );
}