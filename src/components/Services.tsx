import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Asterisk, Plus } from "lucide-react";
import { SERVICES } from "../data";

export default function Services() {
  const [open, setOpen] = useState(0);

  return (
    <section id="services" className="relative border-t border-line-paper bg-ink text-paper">
      <div className="mx-auto grid max-w-[1600px] gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-12 lg:gap-14 lg:px-12">
        {/* Sticky left rail */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-paper/60">
              <Asterisk size={14} className="text-accent" /> ( 03 ) — What I Do
            </p>
            <h2 className="mt-3 font-display uppercase leading-[0.92] tracking-tight">
              <span className="block text-[clamp(2.6rem,6vw,5.5rem)] text-paper">Full-Stack</span>
              <span className="block text-[clamp(2.6rem,6vw,5.5rem)] text-outline-paper">Creative</span>
              <span className="block font-serif text-[clamp(2.2rem,5vw,4.5rem)] normal-case italic text-accent">for brands.</span>
            </h2>
            <p className="mt-6 max-w-xs text-[13px] leading-relaxed text-paper/65">
              Art direction, video editing and motion graphics, outdoor and print design, and social content.
            </p>
            <a
              href="#contact"
              className="group mt-8 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-accent"
            >
              Get in touch
              <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1.5" />
            </a>
          </div>
        </div>

        {/* Accordion rows */}
        <div className="lg:col-span-8">
          {SERVICES.map((s, i) => {
            const isOpen = open === i;
            return (
              <div key={s.title} className="border-b border-line-paper first:border-t">
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center gap-4 py-5 text-left sm:gap-8 sm:py-7"
                >
                  <span className="font-mono text-[10px] text-accent sm:text-xs">/{String(i + 1).padStart(2, "0")}</span>
                  <span
                    className={`flex-1 font-display text-xl uppercase leading-none tracking-tight transition-colors duration-300 sm:text-3xl lg:text-4xl ${
                      isOpen ? "text-accent" : "text-paper group-hover:text-paper"
                    }`}
                  >
                    {s.title}
                  </span>
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-400 sm:h-12 sm:w-12 ${
                      isOpen ? "rotate-45 border-accent bg-accent text-ink" : "border-paper/25 text-paper group-hover:border-accent group-hover:text-accent"
                    }`}
                  >
                    <Plus size={18} strokeWidth={2.2} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="body"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-6 pb-6 pl-9 sm:grid-cols-[1.2fr_1fr] sm:pl-16 sm:pb-8">
                        <p className="max-w-md text-[13px] leading-relaxed text-paper/70">{s.desc}</p>
                        <ul className="flex flex-wrap content-start gap-2">
                          {s.deliverables.map((d) => (
                            <li
                              key={d}
                              className="h-fit rounded-full border border-paper/20 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.15em] text-paper/70"
                            >
                              {d}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
          <p className="mt-6 font-mono text-[9px] uppercase leading-relaxed tracking-[0.2em] text-paper/35">
            From campaign concept through production and delivery
          </p>
        </div>
      </div>
    </section>
  );
}
