import "./BigTastyAbout.css";


const points = [
  "We have over 50 partner restaurants and attend many local markets.",
  "Enjoy premium poultry at home from our specially cared-for farm.",
];

export default function BigTastyAbout() {
  return (
    <section className="bigtasty-about">
      <div className="bigtasty-content">
        <span className="bigtasty-tagline bigtasty-reveal bigtasty-d1">
          Big, fat, tasty franks
        </span>

        <h2 className="bigtasty-title bigtasty-reveal bigtasty-d2">
          We’re ready to welcome new flocks before the chicks even hatch
        </h2>

        <p className="bigtasty-lead bigtasty-reveal bigtasty-d3">
          We nurture every flock with heart and care for the best results.
        </p>

        <ul className="bigtasty-list">
          {points.map((text, i) => (
            <li key={i} className={`bigtasty-item bigtasty-reveal bigtasty-d${i + 4}`}>
              <svg className="bigtasty-check" viewBox="0 0 32 32" aria-hidden="true">
                <circle cx="16" cy="16" r="16" fill="#f7cf1f" />
                <path
                  d="M9 16.5l5 5 9-10"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>{text}</span>
            </li>
          ))}
        </ul>

        <a href="/products" className="bigtasty-btn bigtasty-reveal bigtasty-d6">
          See our products
        </a>
      </div>

      <div className="bigtasty-visual bigtasty-reveal">
        <div className="bigtasty-blob">
          <img src='https://images.pexels.com/photos/41287968/pexels-photo-41287968.jpeg' alt="Brown hen looking out of a coop window" />
        </div>
        <div className="bigtasty-strokes" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </section>
  );
}