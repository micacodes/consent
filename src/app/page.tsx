import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Crown,
  Flame,
  GraduationCap,
  Heart,
  Mountain,
  Scale,
  ShoppingBag,
  Users,
} from "lucide-react";
import Hero from "@/components/Hero";
import { CLASS_OF_2026 } from "@/lib/hallOfFame";
import { SITE_CONFIG } from "@/lib/data";

const SPOTLIGHT_IDS = [43, 30, 1, 2, 11, 6]; // Shitanda, Melody, Abel, Albright, Dorcus, Washington

const COMMUNITY_PILLARS = [
  {
    title: "Hiking & Adventures",
    tag: "Adventure",
    description:
      "Conquering mountains across Kenya together — our signature Sea of Humanity.",
    href: "/activities/hikes",
    image: "/IMG_2485.jpg",
    icon: Mountain,
    span: "lg:col-span-7",
  },
  {
    title: "Members Cabinet",
    tag: "Spotlight",
    description:
      "Celebrating extraordinary members — featuring Joan Joy, Miss Independent International Africa.",
    href: "/members-cabinet",
    image: "/JJ3.jpeg",
    icon: Crown,
    span: "lg:col-span-5",
  },
  {
    title: "Choma Fest",
    tag: "Networking",
    description:
      "Where the sizzle meets the story — great food, live music, and big ideas.",
    href: "/activities/choma-fest",
    image: "/choma3.jpg",
    icon: Flame,
    span: "lg:col-span-4",
  },
  {
    title: "Community Outreach",
    tag: "CSR Impact",
    description:
      "Giving back beyond the campus gate at Muthiga Hope Center, Gatundu.",
    href: "/activities/csr",
    image: "/Muthiga (1).jpg",
    icon: Heart,
    span: "lg:col-span-4",
  },
  {
    title: "Student Marketplace",
    tag: "Enterprise",
    description:
      "Spotlighting the hustles, bakeries, fashion, and businesses of the Consent_KE family.",
    href: "/marketplace",
    image: "/pappsy.jpeg",
    icon: ShoppingBag,
    span: "lg:col-span-4",
  },
];

export default function Home() {
  const spotlightGraduands = SPOTLIGHT_IDS.map((id) =>
    CLASS_OF_2026.find((g) => g.id === id)
  ).filter((g): g is NonNullable<typeof g> => Boolean(g));

  return (
    <main className="min-h-screen bg-white">
      {/* 1. FULL-BLEED HERO */}
      <Hero />

      {/* 2. CLASS OF 2026 HALL OF FAME SPOTLIGHT BAND */}
      <section className="bg-zinc-950 text-white py-20 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(220,38,38,0.18),transparent_50%),radial-gradient(circle_at_bottom_left,rgba(217,119,6,0.14),transparent_50%)]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 text-amber-300 text-xs font-black uppercase tracking-[0.25em] mb-3">
                <GraduationCap size={16} />
                <span>11th December 2026 &bull; Kenyatta University</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter leading-none">
                Class of <span className="text-amber-400">2026</span> Hall of
                Fame
              </h2>
              <p className="mt-3 text-zinc-400 text-sm sm:text-base max-w-xl leading-relaxed">
                Celebrating Excellence. Honouring Legacy. Meet the{" "}
                {CLASS_OF_2026.length} remarkable Consent_KE graduands who
                crossed the stage.
              </p>
            </div>

            <Link
              href="/hall-of-fame"
              className="inline-flex items-center gap-2.5 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full text-xs sm:text-sm font-bold uppercase tracking-widest transition shadow-lg shadow-red-600/25 self-start md:self-auto shrink-0"
            >
              View All {CLASS_OF_2026.length} Graduands <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {spotlightGraduands.map((grad) => (
              <Link
                key={grad.id}
                href="/hall-of-fame"
                className="group block rounded-2xl overflow-hidden bg-zinc-900 ring-1 ring-white/10 hover:ring-amber-400/70 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src={encodeURI(grad.image)}
                    alt={grad.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 180px"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-3 bg-zinc-950 border-t border-white/10">
                  <p className="text-white font-bold text-xs truncate">
                    {grad.name}
                  </p>
                  <p className="text-amber-300 text-[10px] font-semibold truncate mt-0.5">
                    {grad.subtitle || "Class of 2026"}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. EXPLORE THE CONSENT_KE — BENTO SHOWCASE */}
      <section className="bg-[#F7F6F2] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-0.5 bg-red-600" />
              <span className="text-xs font-black uppercase tracking-[0.25em] text-red-600">
                Life Inside Consent_KE
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-zinc-950 uppercase tracking-tight leading-[0.98]">
              More Than a Forum.{" "}
              <span className="text-red-600">A Family.</span>
            </h2>
            <p className="mt-4 text-zinc-600 text-base sm:text-lg leading-relaxed">
              From trail summits and charity outreach to student businesses and
              alumni mentorship — explore everything that brings us together.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {COMMUNITY_PILLARS.map(
              ({ title, tag, description, href, image, icon: Icon, span }) => (
                <Link
                  key={href}
                  href={href}
                  className={`group relative overflow-hidden rounded-2xl bg-zinc-950 min-h-[300px] sm:min-h-[340px] flex flex-col justify-end p-6 sm:p-8 shadow-md hover:shadow-2xl transition-all duration-500 ${span}`}
                >
                  <Image
                    src={image}
                    alt={title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/15 group-hover:via-black/35 transition-colors" />

                  <div className="relative z-10">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-[0.2em] border border-white/15 mb-3">
                      <Icon size={12} className="text-amber-300" />
                      {tag}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
                      {title}
                    </h3>
                    <p className="mt-2 text-zinc-200 text-sm leading-relaxed max-w-md">
                      {description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-amber-300 group-hover:translate-x-1 transition-transform">
                      Explore <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              )
            )}
          </div>
        </div>
      </section>

      {/* 4. IDENTITY & JOIN BANNER */}
      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center bg-zinc-950 text-white rounded-3xl p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-2xl">
            <div className="grid grid-cols-3 h-1.5 w-full absolute top-0 left-0">
              <span className="bg-black" />
              <span className="bg-red-600" />
              <span className="bg-green-600" />
            </div>

            <div className="lg:col-span-7">
              <span className="text-red-500 text-xs font-black uppercase tracking-[0.25em]">
                Once Consent_KE, Always Consent_KE
              </span>
              <h2 className="mt-3 text-3xl sm:text-5xl font-black uppercase tracking-tight leading-[1.02]">
                Consent Is Not Just a Word.{" "}
                <span className="text-red-500">It&apos;s Our Principle.</span>
              </h2>
              <p className="mt-5 text-zinc-300 text-base sm:text-lg leading-relaxed max-w-xl">
                {SITE_CONFIG.description} Join 1,000+ Kenyatta University
                students and alumni shaping conversations that matter.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3">
              <Link
                href={SITE_CONFIG.whatsappLink}
                target="_blank"
                className="inline-flex items-center justify-center gap-2.5 bg-green-600 hover:bg-green-700 text-white px-7 py-4 rounded-2xl font-bold text-sm uppercase tracking-widest transition shadow-lg"
              >
                Join Our WhatsApp Channel <ArrowRight size={17} />
              </Link>
              <div className="grid grid-cols-2 gap-3">
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/15 text-white px-4 py-3.5 rounded-2xl font-bold text-xs uppercase tracking-wider transition"
                >
                  <Users size={15} className="text-amber-300" />
                  Meet the Team
                </Link>
                <Link
                  href="/constitution"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/15 text-white px-4 py-3.5 rounded-2xl font-bold text-xs uppercase tracking-wider transition"
                >
                  <Scale size={15} className="text-red-400" />
                  Constitution
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
