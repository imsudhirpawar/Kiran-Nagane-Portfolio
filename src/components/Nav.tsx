import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { CONTACT } from "../data";

const LINKS = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Career", href: "#career" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Scroll progress */}
      <motion.div
        aria-hidden
        className="fixed inset-x-0 top-0 z-[80] h-[3px] origin-left bg-accent"
        style={{ scaleX }}
      />

      <header
        className={`fixed inset-x-0 top-[3px] z-[70] transition-all duration-500 ${
          scrolled ? "bg-paper/85 backdrop-blur-xl shadow-[0_1px_0_rgba(23,21,18,0.12)]" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 py-3 sm:px-8">
          {/* Logo */}
          <a href="#top" aria-label="Kiran Nagane — home" className="flex items-end gap-2 leading-none">
            <span className="font-display text-[34px] tracking-tight text-ink">
              KN<span className="align-top text-[13px] text-accent">®</span>
            </span>
            <span className="mb-[3px] hidden font-mono text-[9px] uppercase leading-[1.35] tracking-[0.18em] text-ink/70 sm:block">
              Art<br />Director
            </span>
          </a>

          {/* Center links */}
          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="link-sweep font-mono text-[11px] uppercase tracking-[0.2em] text-ink/85 hover:text-ink"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Right cluster */}
          <div className="flex items-center gap-2 sm:gap-4">
            <a
              href={`tel:${CONTACT.phoneHref}`}
              className="hidden items-center gap-2 rounded-full border border-ink/20 py-1.5 pl-2 pr-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/80 lg:flex"
              title={CONTACT.phone}
            >
              <span className="h-2 w-2 animate-pulse-dot rounded-full bg-green-500" />
              Open to work
            </a>
            <a
              href="#contact"
              className="group hidden items-center gap-1.5 rounded-full bg-ink py-2 pl-4 pr-2 font-mono text-[10px] uppercase tracking-[0.2em] text-paper transition-colors hover:bg-accent hover:text-ink sm:flex"
            >
              Hire me
              <ArrowUpRight size={14} strokeWidth={2.4} className="transition-transform duration-300 group-hover:rotate-45" />
            </a>
            {/* Burger */}
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/25 text-ink md:hidden"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            initial={{ clipPath: "circle(0% at calc(100% - 44px) 24px)" }}
            animate={{ clipPath: "circle(142% at calc(100% - 44px) 24px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 44px) 24px)" }}
            transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[75] flex flex-col bg-ink text-paper"
          >
            <div className="flex items-center justify-between px-5 py-3">
              <span className="font-display text-[30px] text-paper">
                KN<span className="align-top text-[12px] text-accent">®</span>
              </span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-paper/30"
              >
                <X size={18} />
              </button>
            </div>
            <nav className="flex flex-1 flex-col justify-center px-6" aria-label="Mobile">
              {[...LINKS, { label: "Contact", href: "#contact" }].map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.18 + i * 0.07, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex items-baseline gap-4 border-b border-paper/10 py-4"
                >
                  <span className="font-mono text-[10px] text-accent">0{i + 1}</span>
                  <span className="font-display text-[15vw] leading-none tracking-tight text-paper transition-colors duration-300 group-hover:text-accent sm:text-7xl">
                    {l.label.toUpperCase()}
                  </span>
                </motion.a>
              ))}
            </nav>
            <div className="px-6 pb-8 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/60">
              <p>{CONTACT.email}</p>
              <p className="mt-1">{CONTACT.phone} — Mumbai, India</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
