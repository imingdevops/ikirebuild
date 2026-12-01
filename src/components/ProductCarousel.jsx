import { useEffect, useRef, useState, useCallback } from "react";

const PRODUCTS = [
  {
    icon: "fa-border-all",
    name: "Roster Minimalis",
    desc: "Motif kotak sederhana, cocok untuk fasad modern.",
    price: 28000,
  },
  {
    icon: "fa-grip",
    name: "Roster Lubang",
    desc: "Lubang segi enam, sirkulasi udara optimal.",
    price: 32000,
  },
  {
    icon: "fa-th",
    name: "Roster Persegi",
    desc: "Motif kotak-kotak klasik, kuat dan presisi.",
    price: 27500,
  },
  {
    icon: "fa-crown",
    name: "Roster Dekoratif",
    desc: "Motif geometris eksklusif, tampilan premium.",
    price: 35000,
  },
  {
    icon: "fa-square-full",
    name: "Roster Solid",
    desc: "Permukaan rata, cocok untuk aksen dinding.",
    price: 26000,
  },
  {
    icon: "fa-diamond",
    name: "Roster Diamond",
    desc: "Motif belah ketupat, elegan dan berkelas.",
    price: 33500,
  },
];

const formatRp = (n) => "Rp " + n.toLocaleString("id-ID");

export default function ProductCarousel() {
  const trackRef = useRef(null);
  const autoRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(3);
  const [pages, setPages] = useState(1);

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector(".product-card");
    if (!card) return;
    const cardW = card.offsetWidth;
    const gap = parseFloat(getComputedStyle(track).gap) || 16;
    const trackW = track.clientWidth;
    const vis = Math.max(1, Math.round((trackW + gap) / (cardW + gap)));
    setVisible(vis);
    setPages(Math.max(1, PRODUCTS.length - vis + 1));
  }, []);

  const scrollToIndex = useCallback(
    (i, smooth = true) => {
      const track = trackRef.current;
      if (!track) return;
      const card = track.querySelector(".product-card");
      if (!card) return;
      const cardW = card.offsetWidth;
      const gap = parseFloat(getComputedStyle(track).gap) || 16;
      const max = Math.max(0, PRODUCTS.length - visible);
      let target = i;
      if (target < 0) target = max;
      if (target > max) target = 0;
      setIndex(target);
      track.scrollTo({
        left: target * (cardW + gap),
        behavior: smooth ? "smooth" : "auto",
      });
    },
    [visible],
  );

  useEffect(() => {
    measure();
    const onResize = () => measure();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [measure]);

  // auto slide
  useEffect(() => {
    const start = () => {
      stop();
      autoRef.current = setInterval(() => {
        setIndex((prev) => {
          const max = Math.max(0, PRODUCTS.length - visible);
          const next = prev + 1 > max ? 0 : prev + 1;
          const track = trackRef.current;
          if (track) {
            const card = track.querySelector(".product-card");
            const cardW = card?.offsetWidth || 0;
            const gap = parseFloat(getComputedStyle(track).gap) || 16;
            track.scrollTo({ left: next * (cardW + gap), behavior: "smooth" });
          }
          return next;
        });
      }, 3500);
    };
    const stop = () => {
      if (autoRef.current) {
        clearInterval(autoRef.current);
        autoRef.current = null;
      }
    };
    start();
    return stop;
  }, [visible]);

  // sinkron dots saat user scroll manual
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let t;
    const onScroll = () => {
      clearTimeout(t);
      t = setTimeout(() => {
        const card = track.querySelector(".product-card");
        if (!card) return;
        const cardW = card.offsetWidth;
        const gap = parseFloat(getComputedStyle(track).gap) || 16;
        const newIdx = Math.round(track.scrollLeft / (cardW + gap));
        setIndex(newIdx);
      }, 100);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="produk-section">
      <div className="produk-header">
        <h2>Roster Pilihan</h2>
        <a href="#semua">
          Lihat semua{" "}
          <i className="fas fa-arrow-right" style={{ fontSize: "0.8em" }}></i>
        </a>
      </div>

      <div
        className="carousel-wrapper"
        onMouseEnter={() => autoRef.current && clearInterval(autoRef.current)}
        onMouseLeave={() => {
          // restart handled by effect re-run? cukup reload interval
          if (!autoRef.current) {
            // restart dengan interval sederhana
            autoRef.current = setInterval(() => {
              setIndex((prev) => {
                const max = Math.max(0, PRODUCTS.length - visible);
                const next = prev + 1 > max ? 0 : prev + 1;
                const track = trackRef.current;
                if (track) {
                  const card = track.querySelector(".product-card");
                  const cardW = card?.offsetWidth || 0;
                  const gap = parseFloat(getComputedStyle(track).gap) || 16;
                  track.scrollTo({
                    left: next * (cardW + gap),
                    behavior: "smooth",
                  });
                }
                return next;
              });
            }, 3500);
          }
        }}
      >
        <button
          className="carousel-btn prev"
          onClick={() => scrollToIndex(index - 1)}
          aria-label="Geser kiri"
        >
          <i className="fas fa-chevron-left"></i>
        </button>
        <button
          className="carousel-btn next"
          onClick={() => scrollToIndex(index + 1)}
          aria-label="Geser kanan"
        >
          <i className="fas fa-chevron-right"></i>
        </button>

        <div className="carousel-track" ref={trackRef} id="produk">
          {PRODUCTS.map((p, i) => (
            <div className="product-card" key={i}>
              <div className="product-icon">
                <i className={`fas ${p.icon}`}></i>
              </div>
              <h3>{p.name}</h3>
              <p className="product-desc">{p.desc}</p>
              <div className="price">
                {formatRp(p.price)} <small>/ pcs</small>
              </div>
              <button className="btn">
                <i className="fas fa-shopping-cart"></i> Beli
              </button>
            </div>
          ))}
        </div>

        <div className="carousel-indicators">
          {Array.from({ length: pages }).map((_, i) => (
            <button
              key={i}
              className={`dot ${i === index ? "active" : ""}`}
              onClick={() => scrollToIndex(i)}
              aria-label={`Halaman ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
