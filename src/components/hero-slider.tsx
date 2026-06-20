"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  {
    src: "/hero-estate.png",
    alt: "Contemporary luxury villa overlooking tropical hills",
  },
  {
    src: "/property-cottage.png",
    alt: "Luxury cottage with a lush landscaped garden",
  },
  {
    src: "/property-bungalow.png",
    alt: "Modern bungalow estate at sunset",
  },
];

export function HeroSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      <div className="hero-slides" aria-live="off">
        {slides.map((slide, index) => (
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            priority={index === 0}
            className={`hero-image ${active === index ? "is-active" : ""}`}
            sizes="100vw"
            key={slide.src}
          />
        ))}
      </div>
      <div className="hero-shade" />
      <div className="hero-slider-controls" aria-label="Hero slides">
        <span className="hero-slide-count">
          0{active + 1} <i /> 0{slides.length}
        </span>
        <div className="hero-dots">
          {slides.map((slide, index) => (
            <button
              type="button"
              className={active === index ? "is-active" : ""}
              onClick={() => setActive(index)}
              aria-label={`Show slide ${index + 1}`}
              aria-current={active === index ? "true" : undefined}
              key={slide.src}
            />
          ))}
        </div>
      </div>
    </>
  );
}
