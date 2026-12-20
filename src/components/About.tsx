import { ArrowRight, ArrowUpRight, Asterisk, ChevronDown, MapPin, Palette, Rocket, Sparkles } from "lucide-react";

import { CONTACT } from "../data";

const FACTS = [
  { k: "Based in", v: CONTACT.location },
  { k: "Born in", v: "Maharashtra, India" },
  { k: "Full name", v: CONTACT.name },
  { k: "Experience", v: "5+ years in creative roles" },
  { k: "Degree", v: "PDP 3D Animation · B.Com" },
];

const PRINCIPLES = [
  { icon: Rocket, title: "Concept first", text: "Work from the campaign brief and develop a visual direction for the format and audience." },
  { icon: Palette, title: "Craft obsessively", text: "Carry the concept through typography, composition, editing and production." },
  { icon: Sparkles, title: "Deadline believer", text: "Coordinate design and video production around shared deadlines." },
];

export default function About() {
  return (
    <section id="about" className="blueprint-dark relative overflow-hidden bg-ink text-paper">
      {/* Giant backdrop word */}
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-6 left-0 select-none whitespace-nowrap font-display text-[22vw] leading-none text-paper/[0.045] lg:-bottom-10"
      >
        ABOUT
      </span>

      <div className="relative mx-auto max-w-[1600px] px-5 py-6 sm:px-8 sm:py-8 lg:px-12">
        <div className="grid gap-4 md:grid-cols-[1fr_1.15fr] md:items-center md:gap-10">
          <div>
            <p className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-paper/60">
              <Asterisk size={14} className="text-accent" /> ( 01 ) — The Profile
            </p>
            <h2 className="max-w-lg font-display text-[clamp(2rem,4.4vw,4.1rem)] uppercase leading-[0.97] tracking-tight">
              Design that{" "}
              <span className="whitespace-nowrap font-serif normal-case italic text-accent">speaks before</span>{" "}
              it sells.
            </h2>
          </div>

          <div className="max-w-xl space-y-2.5 text-sm leading-relaxed text-paper/75 sm:text-[15px]">
            <p>
              I’m a Mumbai-based art director and video editor with over five years of experience.
            </p>
            <p>
              At <span className="text-paper">The Brand Sigma (Podhigai Media Group)</span>, I led creative direction and worked with design and video teams to bring campaigns into production.
            </p>
            <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-semibold text-accent hover:underline">
              LinkedIn <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <details className="group/details mt-4 border-t border-line-paper">
          <summary className="mt-3 inline-flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-paper focus-visible:outline-paper [&::-webkit-details-marker]:hidden">
            See more <ChevronDown size={15} className="transition-transform group-open/details:rotate-180" />
          </summary>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-paper/75">
            My work spans outdoor advertising, print, digital campaigns and video. I also bring experience in photography and product imagery.
          </p>
          <div className="mt-4 grid items-start gap-4 md:grid-cols-[1.15fr_1fr] md:gap-6">
            {/* Principles */}
            <div className="grid gap-px overflow-hidden rounded-2xl border border-line-paper bg-line-paper sm:grid-cols-3">
              {PRINCIPLES.map((p) => (
                <div key={p.title} className="group bg-ink2 p-4 transition-colors duration-300 hover:bg-ink3">
                  <p.icon size={20} strokeWidth={1.6} className="text-accent transition-transform duration-300 group-hover:-translate-y-0.5" />
                  <h3 className="mt-3 font-display text-base uppercase tracking-wide text-paper">{p.title}</h3>
                  <p className="mt-2 text-[11px] leading-snug text-paper/55">{p.text}</p>
                </div>
              ))}
            </div>
            {/* Facts card */}
            <div className="min-w-0">
              <div className="rounded-2xl border border-line-paper bg-ink2 p-6 sm:p-8">
                <div className="flex items-center justify-between border-b border-line-paper pb-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-paper/60">Dossier</p>
                  <MapPin size={14} className="text-accent" />
                </div>
                <dl className="divide-y divide-line-paper">
                  {FACTS.map((f) => (
                    <div key={f.k} className="grid grid-cols-[92px_1fr] gap-3 py-3.5">
                      <dt className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.2em] text-paper/45">
                        {f.k}
                      </dt>
                      <dd className="text-[13px] font-medium leading-snug text-paper">{f.v}</dd>
                    </div>
                  ))}
                </dl>
                <a
                  href="#contact"
                  className="group mt-6 flex items-center justify-between rounded-xl bg-accent px-5 py-4 text-ink transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <span className="font-display text-lg uppercase tracking-wide">Let's work together</span>
                  <ArrowRight size={20} strokeWidth={2.4} className="transition-transform duration-300 group-hover:translate-x-1.5" />
                </a>
              </div>

              {/* Availability strip */}
              <div className="mt-4 flex items-center gap-3 rounded-2xl border border-accent/40 bg-accent/10 px-5 py-4">
                <span className="h-2.5 w-2.5 animate-pulse-dot rounded-full bg-green-400" />
                <p className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.18em] text-paper/75">
                  Open to full-time opportunities<br />
                  <span className="text-accent">Art direction &amp; video editing</span>
                </p>
              </div>
            </div>
          </div>
        </details>
      </div>
    </section>
  );
}
