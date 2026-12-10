
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

const MENU = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  {
    label: "Products",
    href: "/products",
    // sub: [
    //   { label: "Fresh Eggs", href: "/products/fresh-eggs" },
    //   { label: "Organic Chicken", href: "/products/organic-chicken" },
    //   { label: "Poultry Feed", href: "/products/poultry-feed" },
    // ],
  },
  { label: "Contact us", href: "/contact" },
];

const BRAND = "CoopFarm";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openSub, setOpenSub] = useState(null);

  const location = useLocation();
  const currentPath = location.pathname;

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 250);
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 991) {
        setMenuOpen(false);
        setOpenSub(null);
      }
    };

    window.addEventListener("resize", onResize);

    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setOpenSub(null);
  }, [location.pathname]);

  const handleItemClick = (item, e) => {
    if (item.sub && window.innerWidth <= 991) {
      e.preventDefault();
      setOpenSub(openSub === item.label ? null : item.label);
    } else {
      setMenuOpen(false);
    }
  };

  const navClass = [
    "navbar",
    scrolled && "scrolled",
    hidden && !menuOpen && "hide",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <header className={navClass}>
        <div className="nav-inner">

          <Link to="/" className="logo" aria-label="CoopFarm home">
            <svg viewBox="0 0 60 60" aria-hidden="true">
              <circle className="ring" cx="30" cy="30" r="27" />
              <path
                className="egg"
                d="M30 12c8 0 13 10 13 18a13 13 0 0 1-26 0c0-8 5-18 13-18z"
              />
              <path className="check" d="M23 31l5 5 10-11" />
            </svg>

            <span className="logo-text" aria-hidden="true">
              {BRAND.split("").map((ch, i) => (
                <span key={i} style={{ "--i": i }}>
                  {ch}
                </span>
              ))}
            </span>
          </Link>

          <button
            className={`burger ${menuOpen ? "open" : ""}`}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <i></i>
            <i></i>
            <i></i>
          </button>

          <ul className={`menu ${menuOpen ? "open" : ""}`}>
            {MENU.map((item) => {
              const isActive =
                item.href === "/"
                  ? currentPath === "/"
                  : currentPath === item.href ||
                    currentPath.startsWith(item.href + "/");

              const isSubActive = item.sub?.some(
                (sub) => currentPath === sub.href
              );

              return (
                <li
                  key={item.label}
                  className={[
                    item.sub && "has-sub",
                    openSub === item.label && "open",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  <Link
                    to={item.href}
                    className={isActive || isSubActive ? "active" : ""}
                    onClick={(e) => handleItemClick(item, e)}
                  >
                    {item.label}
                    {item.sub && <b className="caret"></b>}
                  </Link>

                  {item.sub && (
                    <ul className="sub">
                      {item.sub.map((sub) => (
                        <li key={sub.label}>
                          <Link
                            to={sub.href}
                            className={
                              currentPath === sub.href ? "active" : ""
                            }
                            onClick={() => setMenuOpen(false)}
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </header>

      <div
        className={`overlay ${menuOpen ? "show" : ""}`}
        onClick={() => setMenuOpen(false)}
      />
    </>
  );
}
