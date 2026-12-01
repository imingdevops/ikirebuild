import { useEffect, useRef, useState } from "react";
import "./HeroSlider.css";
// const SLIDES = [
//   {
//     img: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1600&q=80",
//     title: (
//       <>
//         Roster Beton <span>Berkualitas</span>
//       </>
//     ),
//     desc: "Solusi ventilasi & estetika untuk rumah modern. Kuat, tahan lama, desain simpel.",
//     cta: "Lihat Produk",
//   },
//   {
//     img: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=1600&q=80",
//     title: (
//       <>
//         Motif <span>Modern</span> & Elegan
//       </>
//     ),
//     desc: "Beragam pilihan roster beton untuk mempercantik fasad dan sirkulasi udara.",
//     cta: "Lihat Koleksi",
//   },
//   {
//     img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
//     title: (
//       <>
//         Kuat & <span>Tahan Lama</span>
//       </>
//     ),
//     desc: "Dibuat dari beton berkualitas tinggi, cocok untuk eksterior maupun interior.",
//     cta: "Pesan Sekarang",
//   },
// ];

const productImages = Object.entries(
  import.meta.glob("/src/assets/product/*.{jpg,jpeg}", {
    eager: true,
    query: "?url",
    import: "default",
  }),
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, imageUrl]) => imageUrl);

const slideContent = [
  {
    title: (
      <>
        Roster Beton <span>Berkualitas</span>
      </>
    ),
    desc: "Solusi ventilasi & estetika untuk rumah modern. Kuat, tahan lama, desain simpel.",
    cta: "Lihat Produk",
  },
  {
    title: (
      <>
        Motif <span>Modern</span> & Elegan
      </>
    ),
    desc: "Beragam pilihan roster beton untuk mempercantik fasad dan sirkulasi udara.",
    cta: "Lihat Koleksi",
  },
  {
    title: (
      <>
        Kuat & <span>Tahan Lama</span>
      </>
    ),
    desc: "Dibuat dari beton berkualitas tinggi, cocok untuk eksterior maupun interior.",
    cta: "Pesan Sekarang",
  },
];

const SLIDES = productImages.map((img, i) => ({
  img,
  ...slideContent[i % slideContent.length],
}));

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const autoRef = useRef(null);
  const touchStart = useRef(0);

  const goTo = (idx) => {
    const len = SLIDES.length;
    setCurrent(((idx % len) + len) % len);
  };

  const startAuto = () => {
    stopAuto();
    autoRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % SLIDES.length);
    }, 5000);
  };
  const stopAuto = () => {
    if (autoRef.current) {
      clearInterval(autoRef.current);
      autoRef.current = null;
    }
  };

  useEffect(() => {
    startAuto();
    return stopAuto;
  }, []);

  const manual = (idx) => {
    goTo(idx);
    startAuto();
  };

  return (
    <section
      className="hero-slider"
      onMouseEnter={stopAuto}
      onMouseLeave={startAuto}
      onTouchStart={(e) => {
        touchStart.current = e.changedTouches[0].screenX;
        stopAuto();
      }}
      onTouchEnd={(e) => {
        const diff = touchStart.current - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 40) manual(current + (diff > 0 ? 1 : -1));
        else startAuto();
      }}
    >
      {SLIDES.map((s, i) => (
        <div
          key={i}
          className={`slide ${i === current ? "active" : ""}`}
          style={{ backgroundImage: `url('${s.img}')` }}
        >
          <div className="hero-text">
            <h1>{s.title}</h1>
            <p>{s.desc}</p>
            <a href="#produk" className="btn-hero">
              <i className="fas fa-arrow-right"></i> {s.cta}
            </a>
          </div>
        </div>
      ))}
      {/* 
      <button
        className="slider-arrow prev"
        onClick={() => manual(current - 1)}
        aria-label="Sebelumnya"
      >
        <i className="fas fa-chevron-left"></i>
      </button>
      <button
        className="slider-arrow next"
        onClick={() => manual(current + 1)}
        aria-label="Berikutnya"
      >
        <i className="fas fa-chevron-right"></i>
      </button> */}

      {/* <div className="slider-dots">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            className={`dot ${i === current ? "active" : ""}`}
            onClick={() => manual(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div> */}
    </section>
  );
}
