import React from "react";
import "./Product.css";

// Banner background image
const heroBg =
  "https://images.unsplash.com/photo-1779817272773-0ad582159066?q=80&w=1331&auto=format&fit=crop";

const img = (id, w) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`;

// Product details
const products = [
  { id: 1, name: "Aseel Rooster Chicken", price: "₹3,800 / bird", img: img("1441122456239-401e92b73c65", 1171), text: "Mature Aseel roosters, well suited for breeding and showing." },
  { id: 2, name: "Aseel Chicken", price: "₹4,000 / bird", img: img("1553531009-c4605f302b47", 1074), text: "Sturdy, healthy Aseel birds from a trusted Kerala breeder." },
  { id: 3, name: "Aseel Chicks", img: img("1723357018190-c0163698165b", 1170), text: "Female chicks over 3 months old in black, grey and brown colours." },
  { id: 4, name: "Aseel Breed Country", img: img("1770982699023-4b3e8389a10d", 1170), text: "Pure Aseel country breed." },
  { id: 5, name: "Aseel Country Chicken", img: img("1680052851602-a49f3872f21f", 1172), text: "Pure Aseel country chicken." },
  { id: 6, name: "Aseel Eggs", img: img("1648141499246-97a0eb56c2fd", 735), text: "Fresh Aseel eggs available. Ask about current stock." },
];

// Farm highlights
const perks = [
  { icon: "✔", text: "High Quality Products" },
  { icon: "🤝", text: "Trusted & Reliable Farm" },
  { icon: "♥", text: "Healthy & Nutritious Poultry" },
];

// Single product card
function ProductCard({ product }) {
  const message = `Hello, I am interested in ${product.name}. Please share more details.`;

  return (
    <div className="rpf-card">
      <div className="rpf-card-img">
        <img src={product.img} alt={product.name} loading="lazy" />
      </div>

      <div className="rpf-card-info">
        <h3>{product.name}</h3>
        <span className={`rpf-badge ${product.price ? "rpf-dark" : "rpf-light"}`}>
          {product.price || "Best price on request"}
        </span>
        <p>{product.text}</p>
        <a
          className="rpf-enquire-btn"
          href={`https://wa.me/?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Enquire
          <span className="rpf-arrow">→</span>
        </a>
      </div>
    </div>
  );
}

export default function Product() {
  return (
    <div className="rpf">
      {/* Products Banner */}
      <section className="rpf-hero">
        <img className="rpf-hero-bg" src={heroBg} alt="Poultry farm" />
        <div className="rpf-hero-overlay"></div>

        <div className="rpf-hero-content">
          <h1>Products</h1>
          <div className="rpf-crumb">
            <a href="/">Home</a>
            <span>›</span>
            <span>Products</span>
          </div>
        </div>
      </section>

      {/* Products List */}
      <main className="rpf-products">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </main>

      {/* Farm Highlights */}
      <footer className="rpf-footer">
        <ul>
          {perks.map((perk) => (
            <li key={perk.text}>
              <span className="rpf-perk-icon">{perk.icon}</span>
              {perk.text}
            </li>
          ))}
        </ul>
        <div className="rpf-footer-note">Your Trusted Poultry Partner</div>
      </footer>
    </div>
  );
}