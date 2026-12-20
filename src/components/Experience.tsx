import { Asterisk, AtSign, Briefcase, Check, Download, GraduationCap, MapPin, Wrench } from "lucide-react";
import { CONTACT, EDUCATION, EXPERIENCE, TOOLS } from "../data";

export default function Experience() {
  return (
    <section id="career" className="relative border-t border-ink/10 bg-paper">
      <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        {/* Header */}
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-ink/15 pb-5 sm:mb-16">
          <div>
            <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-ink/60">
              <Asterisk size={14} className="text-accent" /> ( 04 ) — Career Track
            </p>
            <h2 className="mt-3 font-display uppercase leading-[0.9] tracking-tight">
              <span className="block text-[clamp(2.6rem,8vw,6.5rem)] text-ink">The Road</span>
              <span className="text-outline block text-[clamp(2.6rem,8vw,6.5rem)]">So Far</span>
            </h2>
          </div>
          <a href={CONTACT.resume} download className="flex shrink-0 items-center gap-2 text-sm font-semibold underline underline-offset-4">
            Download résumé <Download size={16} />
          </a>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* ——— Timeline ——— */}
          <ol className="relative border-l-2 border-ink/15 pl-6 sm:pl-10 lg:col-span-7">
            {EXPERIENCE.map((job, index) => (
              <li key={job.period} className="relative pb-9 last:pb-0 sm:pb-12">
                {/* Node */}
                <span
                  aria-hidden
                  className={`absolute -left-[31px] top-1.5 h-4 w-4 rounded-full border-2 sm:-left-[47px] ${
                    index === 0 ? "border-ink bg-accent ring-4 ring-accent/30" : "border-ink/40 bg-paper"
                  }`}
                />
                <div
                  className={`rounded-2xl border p-5 transition-shadow duration-300 sm:p-6 ${
                    index === 0
                      ? "border-ink bg-ink text-paper shadow-[6px_6px_0_var(--color-accent)]"
                      : "border-ink/15 bg-paper2 hover:shadow-[6px_6px_0_rgba(23,21,18,0.15)]"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className={`font-mono text-[9px] uppercase tracking-[0.25em] sm:text-[10px] ${index === 0 ? "text-accent" : "text-ink/55"}`}>
                      {job.period}
                    </p>
                    {index === 0 && (
                      <span className="flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 font-mono text-[8px] font-bold uppercase tracking-[0.2em] text-ink">
                        <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-ink" /> Latest role
                      </span>
                    )}
                  </div>

                  <h3 className={`mt-2 font-display text-xl uppercase leading-[1.02] tracking-tight sm:text-2xl ${index === 0 ? "text-paper" : "text-ink"}`}>
                    {job.role}
                  </h3>

                  <p className={`mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold sm:text-xs ${index === 0 ? "text-paper/85" : "text-ink/80"}`}>
                    <span className="flex items-center gap-1.5"><Briefcase size={12} />{job.company}</span>
                    <span className={`flex items-center gap-1.5 font-normal ${index === 0 ? "text-paper/55" : "text-ink/50"}`}><MapPin size={12} />{job.place}</span>
                    {job.ig && (
                      <a
                        href={job.ig}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${job.company} on Instagram`}
                        className={`transition-colors hover:text-accent ${index === 0 ? "text-accent" : "text-ink/50"}`}
                      >
                        <AtSign size={13} />
                      </a>
                    )}
                  </p>

                  <ul className="mt-3 space-y-1.5">
                    {job.points.map((pt) => (
                      <li key={pt} className={`flex items-start gap-2 text-[11px] leading-snug sm:text-[12px] ${index === 0 ? "text-paper/70" : "text-ink/65"}`}>
                        <Check size={12} strokeWidth={3} className="mt-0.5 shrink-0 text-accent" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>

          {/* ——— Side rail ——— */}
          <div className="space-y-6 lg:col-span-5">
            {/* Tools */}
            <div className="rounded-2xl border border-ink/15 bg-paper2 p-6 sm:p-7">
              <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-ink/60">
                <Wrench size={13} className="text-accent" /> Arsenal
              </p>
              <ul className="mt-4 divide-y divide-ink/10">
                {TOOLS.map((tool) => (
                  <li key={tool} className="flex items-center gap-2.5 py-2.5 text-sm font-semibold text-ink">
                    <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" /> {tool}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {["Art Direction", "Outdoor Advertising", "Photo Retouching", "Motion Graphics", "Video Editing", "Print Design"].map((chip) => (
                  <span key={chip} className="rounded-full border border-ink/20 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-ink/60">
                    {chip}
                  </span>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="rounded-2xl border border-ink/15 bg-paper2 p-6 sm:p-7">
              <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-ink/60">
                <GraduationCap size={14} className="text-accent" /> Education
              </p>
              <ul className="mt-4 divide-y divide-ink/10">
                {EDUCATION.map((e) => (
                  <li key={e.title} className="grid grid-cols-[74px_1fr] gap-3 py-3">
                    <span className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.12em] text-ink/50">
                      {e.period}
                    </span>
                    <span>
                      <span className="block text-[12px] font-bold leading-snug text-ink">{e.title}</span>
                      <span className="mt-0.5 block text-[10px] leading-snug text-ink/55">{e.org}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quote block */}
            <div className="rounded-2xl bg-accent p-6 text-ink sm:p-7">
              <p className="font-serif text-[19px] italic leading-snug sm:text-[22px]">
                Open to art direction and video editing roles.
              </p>
              <footer className="mt-4 font-mono text-[9px] uppercase tracking-[0.25em] text-ink/70">
                Mumbai, India
              </footer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
