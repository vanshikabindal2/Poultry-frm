import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import "./Gallery.css";
import hen1 from "../../assets/hen1.jpeg";
import hen2 from "../../assets/hen2.jpeg";
import hen3 from "../../assets/hen3.jpeg";
import hen4 from "../../assets/hen4.jpeg";
import hen5 from "../../assets/hen5.jpeg";
import hen6 from "../../assets/hen6.jpeg";
import hen7 from "../../assets/hen7.jpeg";
import hen8 from "../../assets/hen8.jpeg";
import hen9 from "../../assets/hen9.jpeg";
import hen10 from "../../assets/hen10.jpeg";
import hen11  from "../../assets/hen11.jpeg";
import hen12  from "../../assets/hen12.jpeg";
import hen13  from "../../assets/hen13.jpeg";
import video1 from "../../assets/video1.mp4";
import video2 from "../../assets/video2.mov";
import video3 from "../../assets/video3.mp4";
import video4 from "../../assets/video4.mp4";
import video5 from "../../assets/video5.mp4";
import video6 from "../../assets/video6.mp4";

const DEMO_ITEMS = [
  { id: 1, type: "photo", src: hen1 },
  { id: 2, type: "photo", src: hen2 },
  { id: 3, type: "photo", src: hen3 },
  { id: 4, type: "photo", src: hen4 },
  { id: 5, type: "photo", src: hen5 },
  { id: 6, type: "photo", src: hen6 },
  { id: 7, type: "photo", src: hen7 },
  { id: 8, type: "photo", src: hen8 },
  { id: 9, type: "photo", src: hen9 },
  { id: 10, type: "photo", src: hen10 },
  { id: 11, type: "photo", src: hen11 },
  { id: 12, type: "photo", src: hen12 },
  { id: 13, type: "photo", src: hen13 },

  { id: 10, type: "video", src: video1 },
  { id: 11, type: "video", src: video2 },
  { id: 12, type: "video", src: video3 },
  { id: 13, type: "video", src: video4 },
  { id: 14, type: "video", src: video5 },
  { id: 15, type: "video", src: video6 },
];


const DEMO_STATS = [
  { value: "5000+", label: "Assel birds" },
  { value: "8+", label: "Years of experience" },
  { value: "Daily", label: "Fresh supply" },
];


const FILTER_TABS = [
  { key: "all", label: "All" },
  { key: "photo", label: "Photos" },
  { key: "video", label: "Videos" },
];

const ITEMS_PER_PAGE = 8;


export default function Gallery({
  items = DEMO_ITEMS,
  farmName = "Our Poultry Farm",
  title = "Our Farm Gallery",
  subtitle = "See our farm, Assels, Chick's and our daily work through photos and videos.",
  stats = DEMO_STATS,
  contactLabel = "Contact us for a farm visit",
  contactHref = "/contact",
}) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [openIndex, setOpenIndex] = useState(null); // null means the lightbox is closed

  // Keep only the items that match the selected tab
  const filteredItems = useMemo(() => {
    if (activeFilter === "all") return items;
    return items.filter((item) => item.type === activeFilter);
  }, [items, activeFilter]);

  // How many items each tab has (shown as a small number on the tab)
  const tabCounts = useMemo(
    () => ({
      all: items.length,
      photo: items.filter((item) => item.type === "photo").length,
      video: items.filter((item) => item.type === "video").length,
    }),
    [items]
  );

  const itemsOnScreen = filteredItems.slice(0, visibleCount);
  const remainingCount = filteredItems.length - visibleCount;

  function handleFilterChange(filterKey) {
    setActiveFilter(filterKey);
    setVisibleCount(ITEMS_PER_PAGE); // start from the first page for the new filter
  }

  // Lightbox controls: close, next, previous
  const closeLightbox = useCallback(() => setOpenIndex(null), []);

  const showNext = useCallback(() => {
    setOpenIndex((current) => (current + 1) % filteredItems.length);
  }, [filteredItems.length]);

  const showPrevious = useCallback(() => {
    setOpenIndex((current) => (current - 1 + filteredItems.length) % filteredItems.length);
  }, [filteredItems.length]);

  return (
    <section className="gallery-section" id="gallery">
      <div className="gallery-container">
        {/* ---------- Header ---------- */}
        <header className="gallery-header">
          <div className="gallery-header-text">
            <p className="gallery-farm-name">{farmName}</p>
            <h2 className="gallery-title">{title}</h2>
            <p className="gallery-subtitle">{subtitle}</p>
          </div>
          <a className="gallery-contact-button" href={contactHref}>
            {contactLabel}
          </a>
        </header>

        {/* ---------- Stats strip ---------- */}
        {stats.length > 0 && (
          <dl className="gallery-stats">
            {stats.map((stat) => (
              <div className="gallery-stat" key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {/* ---------- Filter tabs ---------- */}
        <div className="gallery-tabs" role="tablist" aria-label="Gallery filter">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.key}
              role="tab"
              aria-selected={activeFilter === tab.key}
              className={"gallery-tab" + (activeFilter === tab.key ? " is-active" : "")}
              onClick={() => handleFilterChange(tab.key)}
            >
              {tab.label}
              <span className="gallery-tab-count">{tabCounts[tab.key]}</span>
            </button>
          ))}
        </div>

        {/* ---------- Photo and video grid ---------- */}
        {itemsOnScreen.length === 0 ? (
          <p className="gallery-empty">There are no photos or videos in this section yet.</p>
        ) : (
          // Changing the key replays the entrance animation when the filter changes
          <div className="gallery-grid" key={activeFilter}>
            {itemsOnScreen.map((item, position) => (
              <GalleryItem
                key={item.id}
                item={item}
                position={position}
                onOpen={() => setOpenIndex(position)}
              />
            ))}
          </div>
        )}

        {remainingCount > 0 && (
          <div className="gallery-more">
            <button
              className="gallery-more-button"
              onClick={() => setVisibleCount((count) => count + ITEMS_PER_PAGE)}
            >
              Show more ({remainingCount})
            </button>
          </div>
        )}
      </div>

      {/* ---------- Large view (lightbox) ---------- */}
      {openIndex !== null && filteredItems[openIndex] && (
        <Lightbox
          items={filteredItems}
          currentIndex={openIndex}
          onClose={closeLightbox}
          onNext={showNext}
          onPrevious={showPrevious}
          onSelect={setOpenIndex}
        />
      )}
    </section>
  );
}

/* ------------------------------------------------------------------
   3. ONE TILE IN THE GRID (a photo or a video)
------------------------------------------------------------------- */
function GalleryItem({ item, position, onOpen }) {
  const videoRef = useRef(null);
  const isVideo = item.type === "video";

  // Videos play a muted preview on hover and rewind when the mouse leaves
  function playPreview() {
    if (videoRef.current) videoRef.current.play().catch(() => {});
  }

  function stopPreview() {
    if (!videoRef.current) return;
    videoRef.current.pause();
    videoRef.current.currentTime = 0.1;
  }

  const sizeClass = item.size ? ` size-${item.size}` : "";

  return (
    <button
      className={"gallery-item" + sizeClass}
      style={{ animationDelay: `${Math.min(position, 9) * 55}ms` }}
      onClick={onOpen}
      onMouseEnter={isVideo ? playPreview : undefined}
      onMouseLeave={isVideo ? stopPreview : undefined}
      onFocus={isVideo ? playPreview : undefined}
      onBlur={isVideo ? stopPreview : undefined}
      aria-label={`Open ${isVideo ? "video" : "photo"}: ${item.title || ""}`}
    >
      {isVideo ? (
        <video
          ref={videoRef}
          src={withFirstFrame(item.src)}
          poster={item.poster}
          muted
          loop
          playsInline
          preload="metadata"
        />
      ) : (
        <img src={item.src} alt={item.title || "Farm photo"} loading="lazy" />
      )}

      {isVideo && (
        <span className="gallery-play-badge" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18">
            <path d="M8 5v14l11-7z" fill="currentColor" />
          </svg>
        </span>
      )}

      <span className="gallery-item-info">
        {item.category && <span className="gallery-tag">{item.category}</span>}
        {item.title && <span className="gallery-item-title">{item.title}</span>}
      </span>
    </button>
  );
}

/* ------------------------------------------------------------------
   4. LIGHTBOX (large view with a thumbnail strip)
------------------------------------------------------------------- */
function Lightbox({ items, currentIndex, onClose, onNext, onPrevious, onSelect }) {
  const item = items[currentIndex];
  const swipeStartX = useRef(null);
  const activeThumbRef = useRef(null);

  // Keyboard: Esc closes, left and right arrows move between items.
  // The page behind stays locked from scrolling while the lightbox is open.
  useEffect(() => {
    function handleKey(event) {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onNext();
      if (event.key === "ArrowLeft") onPrevious();
    }

    window.addEventListener("keydown", handleKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose, onNext, onPrevious]);

  // Keep the selected thumbnail centered in the strip
  useEffect(() => {
    if (activeThumbRef.current) {
      activeThumbRef.current.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    }
  }, [currentIndex]);

  // On phones, swipe left or right to change item
  function handleTouchStart(event) {
    swipeStartX.current = event.touches[0].clientX;
  }

  function handleTouchEnd(event) {
    if (swipeStartX.current === null) return;
    const distance = event.changedTouches[0].clientX - swipeStartX.current;
    if (distance < -50) onNext();
    if (distance > 50) onPrevious();
    swipeStartX.current = null;
  }

  // Clicking inside the content should not close the lightbox
  const stopClick = (event) => event.stopPropagation();

  return (
    <div
      className="gallery-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={item.title || "Gallery"}
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="lightbox-top-bar" onClick={stopClick}>
        <span className="lightbox-counter">
          {currentIndex + 1} / {items.length}
        </span>
        <button className="lightbox-button" onClick={onClose} aria-label="Close">
          ✕
        </button>
      </div>

      {items.length > 1 && (
        <>
          <button
            className="lightbox-button lightbox-arrow arrow-left"
            onClick={(event) => {
              stopClick(event);
              onPrevious();
            }}
            aria-label="Previous"
          >
            ‹
          </button>
          <button
            className="lightbox-button lightbox-arrow arrow-right"
            onClick={(event) => {
              stopClick(event);
              onNext();
            }}
            aria-label="Next"
          >
            ›
          </button>
        </>
      )}

      {/* Changing the key replays the zoom animation for each new item */}
      <figure className="lightbox-figure" key={item.id} onClick={stopClick}>
        {item.type === "video" ? (
          <video src={item.src} poster={item.poster} controls autoPlay playsInline />
        ) : (
          <img src={item.src} alt={item.title || "Farm photo"} />
        )}
        <figcaption>
          <strong>{item.title}</strong>
          {item.category && <span className="gallery-tag">{item.category}</span>}
          {item.desc && <p>{item.desc}</p>}
        </figcaption>
      </figure>

      <div className="lightbox-thumbs" onClick={stopClick}>
        {items.map((thumb, index) => (
          <button
            key={thumb.id}
            ref={index === currentIndex ? activeThumbRef : null}
            className={"lightbox-thumb" + (index === currentIndex ? " is-active" : "")}
            onClick={() => onSelect(index)}
            aria-label={`Open item ${index + 1}`}
          >
            {thumb.type === "video" ? (
              <video src={withFirstFrame(thumb.src)} poster={thumb.poster} muted preload="metadata" playsInline />
            ) : (
              <img src={thumb.src} alt="" loading="lazy" />
            )}
            {thumb.type === "video" && <span className="lightbox-thumb-play">▶</span>}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------
   5. SMALL HELPER
   Adds #t=0.1 to a video link so the browser shows its first frame
   as a preview instead of a black box.
------------------------------------------------------------------- */
function withFirstFrame(url) {
  return url.includes("#") ? url : url + "#t=0.1";
}