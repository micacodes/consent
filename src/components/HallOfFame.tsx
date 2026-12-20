"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  LayoutGrid,
  Maximize2,
  Pause,
  Play,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import {
  CLASS_OF_2026,
  HALL_OF_FAME_2026,
  type Graduand,
} from "@/lib/hallOfFame";
import { SITE_CONFIG } from "@/lib/data";

type FilterMode = "all" | "titled";
type ViewMode = "editorial" | "compact";

export default function HallOfFame() {
  const [query, setQuery] = useState("");
  const [filterMode, setFilterMode] = useState<FilterMode>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("editorial");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const titledCount = useMemo(
    () => CLASS_OF_2026.filter((g) => Boolean(g.subtitle)).length,
    []
  );

  const filteredGraduands = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return CLASS_OF_2026.filter((g) => {
      if (filterMode === "titled" && !g.subtitle) return false;
      if (!trimmed) return true;
      return (
        g.name.toLowerCase().includes(trimmed) ||
        (g.subtitle && g.subtitle.toLowerCase().includes(trimmed))
      );
    });
  }, [query, filterMode]);

  const activeGraduand =
    activeIndex !== null && filteredGraduands[activeIndex]
      ? filteredGraduands[activeIndex]
      : null;

  // Keyboard shortcuts + scroll lock when lightbox is open
  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveIndex(null);
        setIsPlaying(false);
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredGraduands.length
        );
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredGraduands.length) % filteredGraduands.length
        );
      } else if (e.key === " ") {
        e.preventDefault();
        setIsPlaying((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, filteredGraduands.length]);

  // Auto-play gala slideshow inside lightbox
  useEffect(() => {
    if (!isPlaying || activeIndex === null || filteredGraduands.length <= 1) {
      return;
    }
    const timer = setInterval(() => {
      setActiveIndex((prev) =>
        prev === null ? null : (prev + 1) % filteredGraduands.length
      );
    }, 3500);
    return () => clearInterval(timer);
  }, [isPlaying, activeIndex, filteredGraduands.length]);

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredGraduands.length
    );
  };

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredGraduands.length) % filteredGraduands.length
    );
  };

  const closeLightbox = () => {
    setActiveIndex(null);
    setIsPlaying(false);
  };

  const startSlideshow = () => {
    if (filteredGraduands.length === 0) return;
    setActiveIndex(0);
    setIsPlaying(true);
  };

  const openGraduandById = (id: number) => {
    setQuery("");
    setFilterMode("all");
    const idx = CLASS_OF_2026.findIndex((g) => g.id === id);
    if (idx !== -1) {
      setActiveIndex(idx);
      setIsPlaying(false);
    }
  };

  const featuredLeft = CLASS_OF_2026.find((g) => g.id === 43); // Shitanda Okello
  const featuredRight = CLASS_OF_2026.find((g) => g.id === 30); // Melody Mwongeli

  const showSplitInterlude =
    viewMode === "editorial" &&
    filterMode === "all" &&
    query.trim() === "" &&
    filteredGraduands.length > 24;

  const firstHalf = showSplitInterlude
    ? filteredGraduands.slice(0, 24)
    : filteredGraduands;
  const secondHalf = showSplitInterlude ? filteredGraduands.slice(24) : [];

  const renderEditorialCard = (grad: Graduand, globalIdx: number, localIdx: number) => {
    const isOffsetColumn = localIdx % 2 === 1;
    const numberTag = String(grad.id).padStart(2, "0");

    if (viewMode === "compact") {
      return (
        <button
          key={grad.id}
          type="button"
          onClick={() => {
            setActiveIndex(globalIdx);
            setIsPlaying(false);
          }}
          className="group relative aspect-[3/4] w-full text-left overflow-hidden rounded-xl bg-zinc-950 shadow-sm hover:shadow-xl border border-black/10 hover:border-red-600/70 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-red-600"
        >
          <Image
            src={encodeURI(grad.image)}
            alt={`${grad.name} — The Consent_KE Class of 2026`}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 20vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/55 to-transparent pt-14 pb-3 px-3">
            <p className="text-white font-extrabold text-xs sm:text-sm leading-tight">
              {grad.name}
            </p>
            {grad.subtitle && (
              <p className="mt-0.5 text-amber-300 text-[10px] font-semibold truncate">
                {grad.subtitle}
              </p>
            )}
          </div>
        </button>
      );
    }

    return (
      <div
        key={grad.id}
        className={isOffsetColumn ? "lg:translate-y-8" : undefined}
      >
        <button
          type="button"
          onClick={() => {
            setActiveIndex(globalIdx);
            setIsPlaying(false);
          }}
          className="group relative flex flex-col w-full text-left bg-white rounded-2xl p-2.5 pb-0 shadow-[0_8px_30px_rgba(0,0,0,0.06)] hover:shadow-[0_22px_50px_rgba(0,0,0,0.14)] border border-black/[0.06] hover:border-red-600/40 transition-all duration-500 hover:-translate-y-1.5 overflow-hidden focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2"
        >
          {/* Unobstructed Portrait Frame */}
          <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-zinc-900">
            <Image
              src={encodeURI(grad.image)}
              alt={`${grad.name} — The Consent_KE Class of 2026`}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />

            {/* Subtle top catalog badge */}
            <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-black/65 backdrop-blur-md text-[10px] font-black tracking-[0.18em] text-amber-300 border border-white/15">
              #{numberTag}
            </span>

            {/* Hover expand button cue */}
            <span className="absolute top-2.5 right-2.5 p-2 rounded-full bg-black/65 backdrop-blur-md text-white border border-white/15 opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300">
              <Maximize2 size={13} />
            </span>
          </div>

          {/* Museum Nameplate Below Photo (Zero text overlapping the portrait) */}
          <div className="px-2 pt-3.5 pb-4 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">
                <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
                <span>Class of 2026</span>
              </div>
              <h3 className="mt-1 text-zinc-950 font-black text-sm sm:text-base tracking-tight leading-snug group-hover:text-red-700 transition-colors">
                {grad.name}
              </h3>
            </div>

            {grad.subtitle && (
              <div className="mt-2">
                <span className="inline-block px-2.5 py-1 rounded-md bg-amber-50 border border-amber-200/80 text-amber-900 text-[11px] font-bold leading-tight">
                  {grad.subtitle}
                </span>
              </div>
            )}
          </div>

          {/* Animated Kenyan tricolor hairline along bottom edge on hover */}
          <div className="h-1 w-full bg-zinc-100 overflow-hidden">
            <div className="h-full w-0 group-hover:w-full transition-all duration-500 grid grid-cols-3">
              <span className="bg-black" />
              <span className="bg-red-600" />
              <span className="bg-green-600" />
            </div>
          </div>
        </button>
      </div>
    );
  };

  return (
    <main className="bg-[#F7F6F2] min-h-screen">
      {/* HERO BANNER */}
      <section className="relative bg-black text-white overflow-hidden">
        {/* Kenyan tricolor hairline */}
        <div className="grid grid-cols-3 h-1.5 w-full">
          <div className="bg-black" />
          <div className="bg-red-600" />
          <div className="bg-green-600" />
        </div>

        {/* Subtle editorial ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(220,38,38,0.25),transparent_48%),radial-gradient(circle_at_bottom_left,rgba(217,119,6,0.2),transparent_48%)]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Featured Portrait — Shitanda Okello */}
            {featuredLeft && (
              <div className="hidden lg:block lg:col-span-3">
                <button
                  type="button"
                  onClick={() => openGraduandById(featuredLeft.id)}
                  className="group block w-full rounded-2xl overflow-hidden bg-zinc-950 ring-1 ring-white/20 hover:ring-amber-400/70 shadow-2xl shadow-black/70 transition-all duration-300 hover:-translate-y-1 text-left focus:outline-none focus:ring-2 focus:ring-amber-400"
                >
                  <div className="relative w-full aspect-[4/5] overflow-hidden bg-zinc-900">
                    <Image
                      src={encodeURI(featuredLeft.image)}
                      alt={featuredLeft.name}
                      fill
                      priority
                      quality={100}
                      sizes="320px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="px-4 py-3 bg-zinc-950 border-t border-white/10 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-white font-extrabold text-sm tracking-tight leading-tight">
                        {featuredLeft.name}
                      </p>
                      <p className="text-amber-300 text-[10px] font-bold uppercase tracking-widest mt-0.5">
                        Class of 2026
                      </p>
                    </div>
                    <span className="w-2 h-2 rounded-full bg-red-600 shrink-0" />
                  </div>
                </button>
              </div>
            )}

            {/* Center Editorial Title */}
            <div className="lg:col-span-6 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-amber-300 text-xs font-bold uppercase tracking-[0.2em] mb-6">
                <GraduationCap size={16} />
                <span>{HALL_OF_FAME_2026.eyebrow}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black uppercase tracking-tighter leading-[0.95]">
                THE CONSENT<span className="text-red-600">_KE</span>
                <span className="block mt-2">
                  CLASS OF <span className="text-amber-400">2026</span>
                </span>
                <span className="block mt-1">HALL OF FAME</span>
              </h1>

              <p className="mt-5 text-sm sm:text-lg text-gray-300 font-medium tracking-widest uppercase">
                {HALL_OF_FAME_2026.tagline}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-bold uppercase tracking-widest text-gray-300">
                <span className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full">
                  <Award size={15} className="text-amber-400" />
                  {CLASS_OF_2026.length} Graduands
                </span>
                <span className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full">
                  <Sparkles size={15} className="text-red-500" />
                  Kenyatta University
                </span>
                <a
                  href="#graduands"
                  className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-full transition shadow-lg shadow-red-600/30"
                >
                  Meet the Class <ArrowRight size={15} />
                </a>
              </div>

              {/* Mobile / Tablet Featured Pair */}
              {featuredLeft && featuredRight && (
                <div className="mt-8 grid grid-cols-2 gap-4 max-w-sm mx-auto lg:hidden">
                  {[featuredLeft, featuredRight].map((grad) => (
                    <button
                      key={grad.id}
                      type="button"
                      onClick={() => openGraduandById(grad.id)}
                      className="group block rounded-xl overflow-hidden bg-zinc-950 ring-1 ring-white/20 shadow-xl text-left"
                    >
                      <div className="relative w-full aspect-[4/5] overflow-hidden bg-zinc-900">
                        <Image
                          src={encodeURI(grad.image)}
                          alt={grad.name}
                          fill
                          priority
                          quality={100}
                          sizes="200px"
                          className="object-cover object-top"
                        />
                      </div>
                      <div className="px-3 py-2 bg-zinc-950 border-t border-white/10">
                        <p className="text-white font-bold text-xs leading-tight">
                          {grad.name}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Featured Portrait — Melody Mwongeli */}
            {featuredRight && (
              <div className="hidden lg:block lg:col-span-3">
                <button
                  type="button"
                  onClick={() => openGraduandById(featuredRight.id)}
                  className="group block w-full rounded-2xl overflow-hidden bg-zinc-950 ring-1 ring-white/20 hover:ring-amber-400/70 shadow-2xl shadow-black/70 transition-all duration-300 hover:-translate-y-1 text-left focus:outline-none focus:ring-2 focus:ring-amber-400"
                >
                  <div className="relative w-full aspect-[4/5] overflow-hidden bg-zinc-900">
                    <Image
                      src={encodeURI(featuredRight.image)}
                      alt={featuredRight.name}
                      fill
                      priority
                      quality={100}
                      sizes="320px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="px-4 py-3 bg-zinc-950 border-t border-white/10 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-white font-extrabold text-sm tracking-tight leading-tight">
                        {featuredRight.name}
                      </p>
                      <p className="text-amber-300 text-[10px] font-bold uppercase tracking-widest mt-0.5">
                        Class of 2026
                      </p>
                    </div>
                    <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
                  </div>
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* TRIBUTE MESSAGE */}
      <section className="bg-white border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-8 h-0.5 bg-red-600" />
                <span className="text-xs font-black uppercase tracking-[0.25em] text-red-600">
                  Our Tribute
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-black tracking-tight leading-tight uppercase">
                Celebrating Excellence.{" "}
                <span className="text-red-600">Honouring Legacy.</span>
              </h2>
              <p className="mt-4 text-sm text-gray-500 leading-relaxed">
                Dedicated to the Kenyatta University graduands of The Consent_KE
                who walked the stage on 11th December 2026.
              </p>
            </div>

            <div className="lg:col-span-8 space-y-4">
              {HALL_OF_FAME_2026.tribute.slice(0, 3).map((paragraph, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 text-gray-700 text-base leading-relaxed"
                >
                  <GraduationCap
                    size={20}
                    className="text-red-600 shrink-0 mt-1"
                  />
                  <p>{paragraph}</p>
                </div>
              ))}

              <div className="mt-6 border-l-4 border-red-600 bg-[#F7F6F2] px-5 py-4 rounded-r-xl">
                <p className="text-black font-extrabold text-base sm:text-lg leading-snug">
                  🎓 {HALL_OF_FAME_2026.tribute[3]}
                </p>
                <p className="mt-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-green-700">
                  {HALL_OF_FAME_2026.closingMotto}{" "}
                  <span className="text-red-600">
                    {HALL_OF_FAME_2026.closingHome}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GRADUANDS EDITORIAL GALLERY */}
      <section
        id="graduands"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20"
      >
        {/* Section Heading + Slideshow CTA */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="w-8 h-0.5 bg-red-600" />
              <span className="text-xs font-black uppercase tracking-[0.25em] text-red-600">
                Commemorative Yearbook &bull; 2026
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-zinc-950 uppercase tracking-tight leading-none">
              The Graduands{" "}
              <span className="text-zinc-400 font-bold text-xl sm:text-2xl">
                ({filteredGraduands.length}
                {query.trim() || filterMode !== "all"
                  ? ` of ${CLASS_OF_2026.length}`
                  : ""}
                )
              </span>
            </h2>
          </div>

          <button
            type="button"
            onClick={startSlideshow}
            disabled={filteredGraduands.length === 0}
            className="inline-flex items-center justify-center gap-2.5 bg-zinc-950 hover:bg-red-600 disabled:opacity-40 text-white px-6 py-3 rounded-full text-xs sm:text-sm font-bold uppercase tracking-widest transition shadow-md self-start lg:self-auto"
          >
            <Play size={15} className="fill-current" />
            Play Gala Slideshow
          </button>
        </div>

        {/* Sleek Filter, Search & Layout Toolbar */}
        <div className="mb-10 p-3 sm:p-4 bg-white rounded-2xl border border-black/[0.06] shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setFilterMode("all");
                setActiveIndex(null);
              }}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition ${
                filterMode === "all"
                  ? "bg-black text-white shadow-sm"
                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
              }`}
            >
              All Graduands ({CLASS_OF_2026.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setFilterMode("titled");
                setActiveIndex(null);
              }}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition ${
                filterMode === "titled"
                  ? "bg-red-600 text-white shadow-sm"
                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
              }`}
            >
              Honours &amp; Courses ({titledCount})
            </button>
          </div>

          {/* Search + View Toggle */}
          <div className="flex items-center gap-2.5">
            <div className="relative flex-1 md:w-72">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(null);
                }}
                placeholder="Search graduand or course..."
                aria-label="Search graduands by name or course"
                className="w-full pl-9 pr-9 py-2 rounded-full border border-zinc-200 bg-zinc-50 text-sm text-zinc-900 placeholder-zinc-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setActiveIndex(null);
                  }}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-black transition"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            {/* Layout Mode Switch */}
            <div className="inline-flex items-center p-1 rounded-full bg-zinc-100 border border-zinc-200 shrink-0">
              <button
                type="button"
                onClick={() => setViewMode("editorial")}
                title="Editorial Gallery View"
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition ${
                  viewMode === "editorial"
                    ? "bg-white text-black shadow-sm"
                    : "text-zinc-500 hover:text-black"
                }`}
              >
                <Sparkles size={13} />
                <span className="hidden sm:inline">Editorial</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("compact")}
                title="Compact Wall View"
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition ${
                  viewMode === "compact"
                    ? "bg-white text-black shadow-sm"
                    : "text-zinc-500 hover:text-black"
                }`}
              >
                <LayoutGrid size={13} />
                <span className="hidden sm:inline">Compact</span>
              </button>
            </div>
          </div>
        </div>

        {/* Empty State or Gallery */}
        {filteredGraduands.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-zinc-300">
            <GraduationCap size={40} className="mx-auto text-zinc-400 mb-3" />
            <p className="text-lg font-bold text-zinc-800">
              No graduand matched &ldquo;{query}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setFilterMode("all");
              }}
              className="mt-4 inline-flex items-center gap-2 bg-black text-white px-5 py-2.5 rounded-full text-sm font-bold hover:bg-red-600 transition"
            >
              Show all {CLASS_OF_2026.length} graduands
            </button>
          </div>
        ) : (
          <>
            {/* First Gallery Section */}
            <div
              className={
                viewMode === "editorial"
                  ? "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-7 pb-10 lg:pb-14"
                  : "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4"
              }
            >
              {firstHalf.map((grad, idx) =>
                renderEditorialCard(grad, idx, idx)
              )}
            </div>

            {/* Milestone Editorial Interlude Ribbon (between #24 and #25) */}
            {showSplitInterlude && (
              <div className="my-6 lg:my-10 relative overflow-hidden rounded-2xl bg-zinc-950 text-white px-6 py-8 sm:px-12 sm:py-10 shadow-xl">
                <div className="grid grid-cols-3 h-1 w-full absolute top-0 left-0">
                  <span className="bg-black" />
                  <span className="bg-red-600" />
                  <span className="bg-green-600" />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_right,rgba(217,119,6,0.18),transparent_50%)]"
                />
                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
                  <div>
                    <p className="text-amber-300 text-xs font-black uppercase tracking-[0.28em]">
                      Kenyatta University &bull; 11th December 2026
                    </p>
                    <h3 className="mt-2 text-2xl sm:text-3xl font-black uppercase tracking-tight">
                      {CLASS_OF_2026.length} Stories of Resilience.{" "}
                      <span className="text-red-500">One Legacy.</span>
                    </h3>
                  </div>
                  <p className="text-sm text-zinc-300 max-w-md italic border-l-2 border-amber-400 pl-4 text-left">
                    &ldquo;From the friendships built and memories shared to the
                    challenges overcome, each graduand has contributed to the
                    story of The Consent_KE.&rdquo;
                  </p>
                </div>
              </div>
            )}

            {/* Second Gallery Section */}
            {secondHalf.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-7 pb-10 lg:pb-14">
                {secondHalf.map((grad, idx) =>
                  renderEditorialCard(grad, idx + 24, idx)
                )}
              </div>
            )}
          </>
        )}

        {/* CLOSING BANNER */}
        <div className="mt-16 relative overflow-hidden bg-black text-white rounded-2xl p-8 sm:p-14 text-center shadow-2xl">
          <div className="grid grid-cols-3 h-1.5 w-full absolute top-0 left-0">
            <span className="bg-black" />
            <span className="bg-red-600" />
            <span className="bg-green-600" />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.2),transparent_65%)]"
          />
          <div className="relative z-10 max-w-2xl mx-auto">
            <GraduationCap
              size={36}
              className="mx-auto text-amber-400 mb-4"
            />
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter leading-tight">
              {HALL_OF_FAME_2026.closingMotto}
            </h2>
            <p className="mt-3 text-lg sm:text-2xl font-black uppercase tracking-wider text-red-500">
              {HALL_OF_FAME_2026.closingHome}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href={SITE_CONFIG.whatsappLink}
                target="_blank"
                className="inline-flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white px-8 py-3.5 rounded-full font-bold uppercase text-sm tracking-widest transition shadow-lg"
              >
                Celebrate With Us on WhatsApp <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CINEMA LIGHTBOX & GALA SLIDESHOW MODAL */}
      {activeGraduand && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeGraduand.name}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          {/* Top Bar Controls */}
          <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 flex items-center gap-2.5">
            {filteredGraduands.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsPlaying((prev) => !prev);
                }}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition ${
                  isPlaying
                    ? "bg-red-600 text-white"
                    : "bg-white/10 hover:bg-white/20 text-white"
                }`}
              >
                {isPlaying ? <Pause size={14} /> : <Play size={14} />}
                <span>{isPlaying ? "Pause" : "Slideshow"}</span>
              </button>
            )}
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close photo view"
              className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
            >
              <X size={22} />
            </button>
          </div>

          {/* Prev button */}
          {filteredGraduands.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              aria-label="Previous graduand"
              className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition"
            >
              <ChevronLeft size={28} />
            </button>
          )}

          {/* Photo + Caption */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl flex flex-col items-center"
          >
            <div className="relative w-full h-[68vh] sm:h-[74vh]">
              <Image
                src={encodeURI(activeGraduand.image)}
                alt={activeGraduand.name}
                fill
                quality={100}
                sizes="(max-width: 768px) 95vw, 768px"
                className="object-contain"
                priority
              />
            </div>

            <div className="mt-4 text-center">
              <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                {activeGraduand.name}
              </h3>
              {activeGraduand.subtitle && (
                <p className="mt-1 text-sm sm:text-base font-semibold text-amber-300">
                  {activeGraduand.subtitle}
                </p>
              )}
              <p className="mt-1.5 text-xs font-bold uppercase tracking-widest text-zinc-400">
                Class of 2026 &bull; {activeIndex + 1} /{" "}
                {filteredGraduands.length}
                {isPlaying ? " • Playing" : ""}
              </p>
            </div>
          </div>

          {/* Next button */}
          {filteredGraduands.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              aria-label="Next graduand"
              className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition"
            >
              <ChevronRight size={28} />
            </button>
          )}
        </div>
      )}
    </main>
  );
}
