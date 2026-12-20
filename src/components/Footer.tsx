import Link from "next/link";
import Image from "next/image";
import { SITE_CONFIG } from "@/lib/data";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-zinc-950 text-zinc-400 relative overflow-hidden">
      {/* Kenyan tricolor hairline */}
      <div className="grid grid-cols-3 h-1 w-full">
        <span className="bg-black" />
        <span className="bg-red-600" />
        <span className="bg-green-600" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3 mb-4">
              <div className="relative h-11 w-11 rounded-full overflow-hidden ring-2 ring-white/15">
                <Image
                  src="/consent.jpeg"
                  alt="The Consent_KE Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <span className="text-2xl font-black text-white tracking-tighter">
                CONSENT<span className="text-red-600">_KE</span> 🇰🇪
              </span>
            </Link>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
              {SITE_CONFIG.description}
            </p>
            <div className="mt-5 inline-block px-3.5 py-2 rounded-lg bg-white/5 border border-white/10">
              <p className="text-green-400 text-xs font-bold tracking-wider uppercase">
                🇰🇪 God Bless You, God Bless The Consent_KE
              </p>
            </div>
          </div>

          {/* Community Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-black uppercase tracking-[0.22em] text-white mb-4">
              Community
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-white transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/hall-of-fame"
                  className="text-amber-300 hover:text-amber-200 font-semibold transition"
                >
                  Class of 2026 Hall of Fame
                </Link>
              </li>
              <li>
                <Link
                  href="/members-cabinet"
                  className="hover:text-white transition"
                >
                  Members Cabinet
                </Link>
              </li>
              <li>
                <Link
                  href="/marketplace"
                  className="hover:text-white transition"
                >
                  Student Marketplace
                </Link>
              </li>
              <li>
                <Link
                  href="/constitution"
                  className="hover:text-white transition"
                >
                  Constitution
                </Link>
              </li>
            </ul>
          </div>

          {/* Activities */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-black uppercase tracking-[0.22em] text-white mb-4">
              Activities
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/activities/hikes"
                  className="hover:text-green-400 transition"
                >
                  Hiking &amp; Adventures
                </Link>
              </li>
              <li>
                <Link
                  href="/activities/choma-fest"
                  className="hover:text-orange-400 transition"
                >
                  Choma Fest
                </Link>
              </li>
              <li>
                <Link
                  href="/activities/csr"
                  className="hover:text-red-400 transition"
                >
                  Community Outreach
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-black uppercase tracking-[0.22em] text-white mb-4">
              Connect With Us
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href={SITE_CONFIG.whatsappLink}
                  target="_blank"
                  className="hover:text-green-400 transition"
                >
                  WhatsApp Channel
                </Link>
              </li>
              <li>
                <Link
                  href={SITE_CONFIG.instagramLink}
                  target="_blank"
                  className="hover:text-red-400 transition"
                >
                  Instagram (@theconsent_ke)
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-white transition"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <p>&copy; {currentYear} The Consent_KE. All rights reserved.</p>
          <p>
            Once Consent_KE, Always Consent_KE &bull; Developed by{" "}
            <span className="text-zinc-300 font-semibold">micasoftwares</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
