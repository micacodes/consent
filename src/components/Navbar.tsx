"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Flame,
  GraduationCap,
  Heart,
  Menu,
  Mountain,
  X,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";

const ACTIVITIES = [
  {
    href: "/activities/hikes",
    label: "Hiking & Adventures",
    desc: "Conquering Kenya's peaks together",
    icon: Mountain,
    accent: "text-green-600 bg-green-50",
  },
  {
    href: "/activities/choma-fest",
    label: "Choma Fest",
    desc: "Grill, music & networking",
    icon: Flame,
    accent: "text-orange-600 bg-orange-50",
  },
  {
    href: "/activities/csr",
    label: "Community Outreach",
    desc: "Muthiga Hope Center & CSR",
    icon: Heart,
    accent: "text-red-600 bg-red-50",
  },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname() || "/";

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const isActivitiesActive = pathname.startsWith("/activities");

  const linkClass = (href: string) =>
    `relative py-1 text-sm font-semibold transition-colors whitespace-nowrap ${
      isActive(href)
        ? "text-red-600"
        : "text-zinc-700 hover:text-red-600"
    }`;

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-black/[0.06] shadow-[0_1px_12px_rgba(0,0,0,0.04)]">
      {/* Subtle Kenyan tricolor hairline */}
      <div className="grid grid-cols-3 h-[3px] w-full">
        <span className="bg-black" />
        <span className="bg-red-600" />
        <span className="bg-green-600" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-[72px]">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="relative h-11 w-11 rounded-full overflow-hidden ring-2 ring-black/10 group-hover:ring-red-600 transition">
              <Image
                src="/consent.jpeg"
                alt="The Consent_KE Logo"
                fill
                className="object-cover"
              />
            </div>
            <div className="leading-none">
              <span className="text-lg md:text-xl font-black text-black tracking-tighter block">
                CONSENT<span className="text-red-600">_KE</span> 🇰🇪
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 hidden sm:block mt-0.5">
                Est. 2019 &bull; KU
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6">
            <Link href="/about" className={linkClass("/about")}>
              About
            </Link>

            <div className="relative group">
              <button
                type="button"
                className={`flex items-center gap-1 py-4 text-sm font-semibold transition-colors whitespace-nowrap ${
                  isActivitiesActive
                    ? "text-red-600"
                    : "text-zinc-700 group-hover:text-red-600"
                }`}
              >
                Activities
                <ChevronDown
                  size={15}
                  className="group-hover:rotate-180 transition-transform duration-200"
                />
              </button>

              <div className="absolute top-full left-0 w-72 bg-white border border-black/[0.08] rounded-2xl shadow-2xl shadow-black/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-2 group-hover:translate-y-0 p-2">
                {ACTIVITIES.map(({ href, label, desc, icon: Icon, accent }) => (
                  <Link
                    key={href}
                    href={href}
                    className={`flex items-start gap-3 p-3 rounded-xl transition ${
                      isActive(href) ? "bg-zinc-100" : "hover:bg-zinc-50"
                    }`}
                  >
                    <span
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${accent}`}
                    >
                      <Icon size={17} />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-zinc-900 leading-tight">
                        {label}
                      </p>
                      <p className="text-xs text-zinc-500 mt-0.5">{desc}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/hall-of-fame"
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-bold transition whitespace-nowrap ${
                isActive("/hall-of-fame")
                  ? "bg-black text-amber-300 shadow-sm"
                  : "bg-amber-50 text-zinc-900 border border-amber-200/80 hover:bg-black hover:text-amber-300 hover:border-black"
              }`}
            >
              <GraduationCap size={15} />
              <span>Hall of Fame</span>
            </Link>

            <Link href="/marketplace" className={linkClass("/marketplace")}>
              Marketplace
            </Link>
            <Link
              href="/members-cabinet"
              className={linkClass("/members-cabinet")}
            >
              Members Cabinet
            </Link>
            <Link href="/constitution" className={linkClass("/constitution")}>
              Constitution
            </Link>
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center">
            <Link
              href={SITE_CONFIG.whatsappLink}
              target="_blank"
              className="bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-full text-sm font-bold transition shadow-md shadow-green-600/20 whitespace-nowrap"
            >
              Join Us
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            <Link
              href="/hall-of-fame"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-black text-amber-300 text-xs font-bold"
            >
              <GraduationCap size={14} />
              <span>&apos;26</span>
            </Link>
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
              className="text-black p-2 rounded-lg hover:bg-zinc-100 transition"
            >
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-black/[0.06] absolute w-full left-0 shadow-2xl z-50">
          <div className="px-4 pt-3 pb-6 space-y-1">
            <Link
              href="/about"
              onClick={() => setIsOpen(false)}
              className={`block px-3 py-2.5 rounded-xl text-sm font-semibold ${
                isActive("/about")
                  ? "bg-red-50 text-red-600"
                  : "text-zinc-800 hover:bg-zinc-50"
              }`}
            >
              About Us
            </Link>

            <div className="pt-2 pb-1 px-3">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">
                Activities
              </p>
            </div>
            {ACTIVITIES.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold ${
                  isActive(href)
                    ? "bg-red-50 text-red-600"
                    : "text-zinc-700 hover:bg-zinc-50"
                }`}
              >
                <Icon size={16} className="text-red-600" />
                {label}
              </Link>
            ))}

            <div className="my-2 border-t border-zinc-100" />

            <Link
              href="/hall-of-fame"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2.5 px-3 py-3 rounded-xl text-sm font-bold bg-zinc-950 text-amber-300"
            >
              <GraduationCap size={17} />
              Class of 2026 Hall of Fame
            </Link>
            <Link
              href="/marketplace"
              onClick={() => setIsOpen(false)}
              className={`block px-3 py-2.5 rounded-xl text-sm font-semibold ${
                isActive("/marketplace")
                  ? "bg-red-50 text-red-600"
                  : "text-zinc-800 hover:bg-zinc-50"
              }`}
            >
              Student Marketplace
            </Link>
            <Link
              href="/members-cabinet"
              onClick={() => setIsOpen(false)}
              className={`block px-3 py-2.5 rounded-xl text-sm font-semibold ${
                isActive("/members-cabinet")
                  ? "bg-red-50 text-red-600"
                  : "text-zinc-800 hover:bg-zinc-50"
              }`}
            >
              Members Cabinet
            </Link>
            <Link
              href="/constitution"
              onClick={() => setIsOpen(false)}
              className={`block px-3 py-2.5 rounded-xl text-sm font-semibold ${
                isActive("/constitution")
                  ? "bg-red-50 text-red-600"
                  : "text-zinc-800 hover:bg-zinc-50"
              }`}
            >
              Constitution
            </Link>

            <div className="pt-3">
              <Link
                href={SITE_CONFIG.whatsappLink}
                target="_blank"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-full text-sm font-bold transition shadow-md"
              >
                Join Us on WhatsApp
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
