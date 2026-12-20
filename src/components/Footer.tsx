import { ArrowUp, ArrowUpRight } from "lucide-react";
import { CONTACT } from "../data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-line-paper bg-ink text-paper">
      <div className="mx-auto max-w-[1600px] px-5 pt-14 sm:px-8 lg:px-12">
        {/* Top row */}
        <div className="flex flex-col justify-between gap-10 border-b border-line-paper pb-12 md:flex-row md:items-end">
          <div>
            <a href="#top" className="font-display text-6xl leading-none text-paper sm:text-7xl">
              KN<span className="align-top text-2xl text-accent">®</span>
            </a>
            <p className="mt-3 max-w-[260px] font-mono text-[9px] uppercase leading-relaxed tracking-[0.22em] text-paper/50">
              {CONTACT.name}<br />{CONTACT.role}<br />{CONTACT.location}
            </p>
          </div>

          <nav className="grid grid-cols-2 gap-x-14 gap-y-2 sm:grid-cols-3" aria-label="Footer">
            {[
              ["Work", "#work"],
              ["About", "#about"],
              ["Services", "#services"],
              ["Career", "#career"],
              ["Contact", "#contact"],
              ["Top", "#top"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="link-sweep w-fit font-mono text-[10px] uppercase tracking-[0.25em] text-paper/65 hover:text-paper"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="space-y-2 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/60">
            <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2 transition-colors hover:text-accent">
              {CONTACT.email} <ArrowUpRight size={11} />
            </a>
            <a href={`tel:${CONTACT.phoneHref}`} className="flex items-center gap-2 transition-colors hover:text-accent">
              {CONTACT.phone} <ArrowUpRight size={11} />
            </a>
            <a href={CONTACT.drive} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-accent transition-colors hover:text-paper">
              Full archive — Google Drive <ArrowUpRight size={11} />
            </a>
          </div>
        </div>

        {/* Colossal cropped wordmark */}
        <div className="relative h-[16vw] min-h-[110px] select-none sm:h-[15vw]" aria-hidden>
          <span className="absolute left-1/2 top-4 w-full -translate-x-1/2 text-center font-display text-[19vw] leading-none tracking-tight text-outline-paper opacity-90 sm:top-6 sm:text-[17.5vw]">
            KIRAN®
          </span>
        </div>
      </div>

      {/* Legal bar */}
      <div className="relative border-t border-line-paper">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-3 px-5 py-4 font-mono text-[8px] uppercase tracking-[0.25em] text-paper/45 sm:px-8 sm:text-[9px] lg:px-12">
          <p>© {year} Kiran Rajesh Nagane — All rights reserved</p>
          <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-accent">
            LinkedIn <ArrowUpRight size={11} />
          </a>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-paper/25 text-paper transition-colors hover:border-accent hover:bg-accent hover:text-ink"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
