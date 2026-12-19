"use client";

import { useState, useEffect } from "react";

const slides = [
  {
    id: 1,
    title: "Aqlli gadjetlar",
    subtitle: "Yangi kolleksiya",
    price: "675 000 so‘mdan",
    gradient: "from-[#7c5cff] via-[#6b4ce6] to-[#5a3fd4]",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=500&fit=crop",
  },
  {
    id: 2,
    title: "Sport va fitnes",
    subtitle: "Faol hayot uchun",
    price: "165 000 so‘mdan",
    gradient: "from-[#00b4d8] via-[#0096c7] to-[#0077b6]",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=500&fit=crop",
  },
  {
    id: 3,
    title: "Premium aksessuarlar",
    subtitle: "Uslubingizni to‘ldiring",
    price: "185 000 so‘mdan",
    gradient: "from-[#ff4d9e] via-[#e63980] to-[#c9184a]",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=500&fit=crop",
  },
  {
    id: 4,
    title: "Uy uchun tanlov",
    subtitle: "Qulaylik va dizayn",
    price: "95 000 so‘mdan",
    gradient: "from-[#2d6a4f] via-[#40916c] to-[#52b788]",
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&h=500&fit=crop",
  },
];

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, 4000); // har 4 soniyada
    return () => clearInterval(timer);
  }, []);

  const go = (i) => setCurrent(i);
  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);
  const next = () => setCurrent((c) => (c + 1) % slides.length);

  return (
    <div className="relative mb-10 overflow-hidden rounded-2xl">
      {/* Slides */}
      <div className="relative h-[220px] sm:h-[280px] md:h-[320px]">
        {slides.map((slide, i) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              i === current ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <div className={`flex h-full bg-gradient-to-r ${slide.gradient}`}>
              {/* Text */}
              <div className="flex flex-1 flex-col justify-center px-6 sm:px-10 md:px-14">
                <p className="mb-1 text-sm font-medium text-white/70">{slide.subtitle}</p>
                <h2 className="mb-3 text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
                  {slide.title}
                </h2>
                <span className="inline-flex w-fit items-center rounded-full bg-white px-4 py-1.5 text-sm font-bold text-[#5a3fd4]">
                  {slide.price}
                </span>
              </div>

              {/* Image */}
              <div className="relative hidden w-[45%] items-center justify-center sm:flex">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="h-[85%] max-h-[260px] w-auto rounded-2xl object-cover shadow-2xl"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Arrows */}
      <button
        onClick={prev}
        className="absolute left-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur transition hover:bg-black/50"
        aria-label="Oldingi"
      >
        ‹
      </button>
      <button
        onClick={next}
        className="absolute right-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur transition hover:bg-black/50"
        aria-label="Keyingi"
      >
        ›
      </button>

      {/* Dots */}
      <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => go(i)}
            className={`h-2 rounded-full transition-all ${
              i === current ? "w-6 bg-white" : "w-2 bg-white/40 hover:bg-white/60"
            }`}
            aria-label={`Slayd ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
