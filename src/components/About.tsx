import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/data";
import { FileText, Award, BookOpen, ArrowUpRight } from "lucide-react";

const TEAM_MEMBERS = [
  { name: "Mosinga", role: "Head of Comms", img: "/Mosinga.jpeg" },
  { name: "Juliet", role: "Head of Finance", img: "/Owino.jpeg" },
  { name: "Otema Beryl", role: "Head of Marketing", img: "/Beryl.jpeg" },
  { name: "Sandra", role: "Marketing Associate", img: "/Sandra.jpeg" },
  { name: "Darius", role: "Project Manager", img: "/Darius.jpeg" },
  { name: "Emmanuel", role: "Digital Marketing", img: "/Emmanuel.jpeg" },
];

const About = () => {
  return (
    <div id="about" className="bg-white">
      {/* ── EDITORIAL PAGE HEADER ── */}
      <section className="relative bg-zinc-950 text-white py-16 md:py-24 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(220,38,38,0.22),transparent_50%)]"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-0.5 bg-red-600" />
            <span className="text-xs font-black uppercase tracking-[0.25em] text-red-500">
              Est. 2019 &bull; Kenyatta University
            </span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tighter leading-[0.95] max-w-3xl">
            A Youth-Led Political &amp;{" "}
            <span className="text-red-600">Social Forum.</span>
          </h1>
          <p className="mt-5 text-zinc-300 text-base sm:text-xl max-w-2xl leading-relaxed">
            {SITE_CONFIG.description}
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* ── IDENTITY SECTION ── */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
            <div className="relative">
              <div className="absolute inset-0 border-2 border-red-600/80 rounded-2xl translate-x-3 translate-y-3 pointer-events-none" />
              <div className="relative bg-[#F7F6F2] p-8 sm:p-10 rounded-2xl border-l-8 border-green-600 shadow-lg">
                <h2 className="text-sm font-black uppercase tracking-[0.22em] text-black mb-4 flex items-center gap-2">
                  <Award className="text-red-600" size={18} /> Our Identity
                </h2>
                <p className="text-xl sm:text-2xl font-bold text-green-800 italic leading-relaxed">
                  &ldquo;Consent is not just a word! It&apos;s our principle. It
                  stands for informed dialogue, mutual respect and collective
                  agreement.&rdquo;
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <h2 className="text-3xl sm:text-4xl font-black text-zinc-950 tracking-tight leading-tight">
                Built by Students, Strengthened by Alumni.
              </h2>
              <p className="text-zinc-600 text-lg leading-relaxed">
                {SITE_CONFIG.description}
              </p>
              <p className="text-zinc-600 text-lg leading-relaxed">
                Established in 2019, we have grown to over{" "}
                <strong className="text-zinc-950">1,000 members</strong>. 95% of
                our members are Kenyatta University students and alumni
                dedicated to constructive dialogue, leadership, and impact.
              </p>
            </div>
          </div>

          {/* ── TEAM SECTION ── */}
          <div className="mb-24">
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-2">
                <span className="w-8 h-0.5 bg-red-600" />
                <p className="text-xs font-black uppercase tracking-[0.25em] text-red-600">
                  Meet the Team
                </p>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-zinc-950 tracking-tight uppercase">
                The Consent Rangers
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
              {TEAM_MEMBERS.map((member) => (
                <div
                  key={member.name}
                  className="group relative overflow-hidden rounded-2xl bg-zinc-100 shadow-md hover:shadow-xl transition-all duration-300 aspect-[3/4]"
                >
                  <Image
                    src={member.img}
                    alt={member.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-black/90 via-black/45 to-transparent">
                    <p className="text-white font-extrabold text-sm sm:text-base tracking-tight">
                      {member.name}
                    </p>
                    <p className="text-amber-300 text-[11px] font-bold uppercase tracking-wider mt-0.5">
                      {member.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── BIZ TALK SECTION ── */}
          <div className="bg-zinc-950 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden shadow-xl">
            <div className="grid grid-cols-3 h-1 w-full absolute top-0 left-0">
              <span className="bg-black" />
              <span className="bg-red-600" />
              <span className="bg-green-600" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight flex items-center gap-3 mb-8">
              <BookOpen className="text-red-500" /> Biz Talk Stories
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Link
                href="/THE BILLY. M BIZ TALK STORY.doc"
                target="_blank"
                className="bg-white/5 p-6 rounded-2xl border border-white/10 hover:border-red-500/70 hover:bg-white/[0.08] transition-all group flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-black text-green-400 uppercase tracking-widest">
                    Entrepreneurship
                  </span>
                  <h3 className="text-xl font-bold mt-2 group-hover:text-red-400 transition-colors">
                    The Billy M. Biz Talk Story
                  </h3>
                </div>
                <p className="text-zinc-400 text-sm mt-4 flex items-center gap-2 font-semibold">
                  <FileText size={15} /> Read Story{" "}
                  <ArrowUpRight
                    size={15}
                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </p>
              </Link>

              <Link
                href="/Miss Chatty Biz Talk story.docx"
                target="_blank"
                className="bg-white/5 p-6 rounded-2xl border border-white/10 hover:border-red-500/70 hover:bg-white/[0.08] transition-all group flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-black text-green-400 uppercase tracking-widest">
                    Community Voice
                  </span>
                  <h3 className="text-xl font-bold mt-2 group-hover:text-red-400 transition-colors">
                    Miss Chatty Biz Talk Story
                  </h3>
                </div>
                <p className="text-zinc-400 text-sm mt-4 flex items-center gap-2 font-semibold">
                  <FileText size={15} /> Read Story{" "}
                  <ArrowUpRight
                    size={15}
                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </p>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
