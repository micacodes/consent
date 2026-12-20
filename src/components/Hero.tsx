"use client";

import Link from "next/link";
import Image from "next/image";
import { SITE_CONFIG } from "@/lib/data";
import { ArrowRight, GraduationCap, X } from "lucide-react";
import { useEffect, useState, useCallback } from "react";

const BG_PHOTOS = [
  "/Muthiga (5).jpg",
  "/Muthiga (31).jpg",
  "/Muthiga (22).jpg",
];

const SLIDE_DURATION = 5500;

const Hero = () => {
  const [cardDismissed, setCardDismissed] = useState(false);
  const [current, setCurrent] = useState(0);

  const goTo = useCallback((next: number) => {
    setCurrent(next);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setCurrent((prev) => (prev + 1) % BG_PHOTOS.length);
    }, SLIDE_DURATION);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    document.body.classList.add("hide-whatsapp-now");
    return () => {
      document.body.classList.remove("hide-whatsapp-now");
    };
  }, []);

  return (
    <section className="relative min-h-[88vh] w-full flex items-center overflow-hidden bg-black hero-section">
      {/* 1. BACKGROUND CAROUSEL */}
      <div className="absolute inset-0 z-0">
        {BG_PHOTOS.map((src, i) => (
          <div
            key={src}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              i === current ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={src}
              alt={`The Consent_KE community moment ${i + 1}`}
              fill
              priority={i === 0}
              className="object-cover object-center scale-[1.02]"
            />
          </div>
        ))}

        {/* Rich editorial dark scrims */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/25" />
      </div>

      {/* 2. FOREGROUND CONTENT */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-20 lg:py-24">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2.5 mb-5 sm:mb-6 border-l-4 border-red-600 pl-3.5">
            <span className="text-red-500 font-black tracking-[0.22em] uppercase text-xs sm:text-sm">
              Est. 2019
            </span>
            <span className="text-zinc-500 text-xs">&bull;</span>
            <span className="text-zinc-200 text-xs sm:text-sm font-semibold uppercase tracking-widest">
              Kenyatta University Students &amp; Alumni
            </span>
          </div>

          <h1 className="text-[clamp(2.9rem,9.5vw,6.8rem)] font-black text-white leading-[0.94] tracking-tighter mb-5 drop-shadow-xl">
            THE <br />
            CONSENT<span className="text-red-600">_KE</span>
          </h1>

          <p className="text-base sm:text-xl text-zinc-200 font-normal mb-8 max-w-xl leading-relaxed">
            {SITE_CONFIG.subtitle} Informed dialogue, brotherhood, sisterhood,
            and leadership beyond campus.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-col sm:flex-row flex-wrap gap-3.5">
            <Link
              href="/hall-of-fame"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full font-bold text-sm sm:text-base bg-red-600 text-white hover:bg-red-700 transition shadow-xl shadow-red-600/30"
            >
              <GraduationCap size={19} />
              Class of 2026 Hall of Fame
              <ArrowRight size={17} />
            </Link>

            <Link
              href="/about"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm sm:text-base bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-md transition"
            >
              About Us
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-10 sm:mt-12 grid grid-cols-3 gap-4 sm:gap-8 max-w-md border-t border-white/15 pt-6">
            <div>
              <p className="text-2xl sm:text-3xl font-black text-white">1,000+</p>
              <p className="text-[11px] sm:text-xs text-zinc-400 uppercase tracking-wider mt-0.5">
                Members
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-black text-amber-400">47</p>
              <p className="text-[11px] sm:text-xs text-zinc-400 uppercase tracking-wider mt-0.5">
                Class of &apos;26
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-black text-white">2019</p>
              <p className="text-[11px] sm:text-xs text-zinc-400 uppercase tracking-wider mt-0.5">
                Founded
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. CAROUSEL DOTS */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {BG_PHOTOS.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`rounded-full transition-all duration-300 ${
              i === current
                ? "w-7 h-2 bg-red-600"
                : "w-2 h-2 bg-white/40 hover:bg-white/75"
            }`}
          />
        ))}
      </div>

      {/* 4. FLOATING HALL OF FAME 2026 SPOTLIGHT CARD (DESKTOP) */}
      {!cardDismissed && (
        <div className="hidden lg:block absolute bottom-8 right-8 z-30 w-72">
          <div className="relative bg-zinc-950/90 backdrop-blur-md rounded-2xl border border-white/15 shadow-2xl overflow-hidden">
            <div className="grid grid-cols-3 h-1 w-full">
              <span className="bg-black" />
              <span className="bg-red-600" />
              <span className="bg-green-600" />
            </div>
            <button
              type="button"
              onClick={() => setCardDismissed(true)}
              aria-label="Dismiss Hall of Fame spotlight"
              className="absolute top-3 right-3 z-10 p-1 rounded-full bg-white/10 hover:bg-white/20 text-zinc-300 transition"
            >
              <X size={13} />
            </button>

            <div className="p-4">
              <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-amber-300 mb-3">
                <GraduationCap size={13} />
                <span>New &bull; 11th Dec 2026</span>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-3">
                <div className="relative aspect-[4/5] rounded-lg overflow-hidden bg-zinc-900">
                  <Image
                    src={encodeURI("/hall-of-fame-2026/Shitanda Okello.jpeg")}
                    alt="Shitanda Okello"
                    fill
                    sizes="120px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="relative aspect-[4/5] rounded-lg overflow-hidden bg-zinc-900">
                  <Image
                    src={encodeURI("/hall-of-fame-2026/Melody Mwongeli.jpeg")}
                    alt="Melody Mwongeli"
                    fill
                    sizes="120px"
                    className="object-cover object-top"
                  />
                </div>
              </div>

              <p className="text-white font-black text-sm leading-tight">
                Class of 2026 Hall of Fame
              </p>
              <p className="text-zinc-400 text-xs mt-1">
                Celebrating 47 KU graduands &amp; their legacy.
              </p>

              <Link
                href="/hall-of-fame"
                className="mt-3 inline-flex items-center justify-center gap-2 w-full bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase tracking-wider py-2.5 rounded-xl transition"
              >
                Explore Gallery <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
