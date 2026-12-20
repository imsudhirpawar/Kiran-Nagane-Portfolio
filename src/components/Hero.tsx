import { motion } from "framer-motion";
import { ArrowDownRight, Download } from "lucide-react";
import { CONTACT } from "../data";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section id="top" className="blueprint relative flex min-h-[100svh] flex-col overflow-hidden bg-paper pt-20 sm:pt-24">
      <div className="mx-auto grid w-full max-w-[1600px] flex-1 grid-cols-1 items-center gap-10 px-5 pb-12 sm:px-8 lg:grid-cols-12 lg:gap-0 lg:px-12">
        {/* ——— Type block ——— */}
        <div className="relative z-10 lg:col-span-7">
          {/* Headline */}
          <h1 className="font-display uppercase leading-[0.86] tracking-tight text-ink">
            <motion.span
              initial={{ y: "108%", rotate: 2 }}
              animate={{ y: 0, rotate: 0 }}
              transition={{ duration: 0.9, ease, delay: 0.18 }}
              className="block overflow-hidden pb-[0.08em]"
            >
              <span className="block text-[clamp(4.6rem,17vw,13.5rem)]">KIRAN</span>
            </motion.span>

            <motion.span
              initial={{ y: "108%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, ease, delay: 0.32 }}
              className="block overflow-hidden pb-[0.06em]"
            >
              <span className="text-outline block text-[clamp(4.6rem,17vw,13.5rem)]">NAGANE</span>
            </motion.span>

            <motion.span
              initial={{ opacity: 0, x: -30, rotate: -6 }}
              animate={{ opacity: 1, x: 0, rotate: -2.5 }}
              transition={{ duration: 0.8, ease, delay: 0.55 }}
              className="mt-2 block font-serif text-[clamp(1.6rem,4.6vw,3.4rem)] normal-case italic leading-none text-accent-deep sm:mt-4"
            >
              {CONTACT.role}
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.7 }}
            className="mt-5 max-w-md text-[13px] leading-relaxed text-ink/75 sm:mt-6 sm:text-sm"
          >
            I lead the visual direction of campaigns and edit videos for digital, social, and outdoor formats.
          </motion.p>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <a href="#work" className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-ink hover:bg-ink hover:text-paper">
              Explore the portfolio <ArrowDownRight size={17} />
            </a>
            <a href={CONTACT.resume} download className="inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4">
              Download résumé <Download size={15} />
            </a>
          </div>
        </div>

        {/* ——— Portrait block ——— */}
        <div className="relative z-0 flex items-end justify-center lg:col-span-5 lg:justify-end">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.4 }}
            className="relative"
          >
            {/* Arch-masked portrait */}
            <div className="relative w-[min(66vw,300px)] sm:w-[min(52vw,380px)] lg:w-[min(38vw,460px)]">
              <div
                aria-hidden
                className="absolute inset-0 -translate-x-4 translate-y-4 rounded-t-full rounded-b-[2rem] bg-accent"
              />
              <img
                src="/images/profile.jpeg"
                alt={CONTACT.name}
                width={400}
                height={400}
                fetchPriority="high"
                className="relative aspect-[4/5] w-full select-none rounded-t-full rounded-b-[2rem] border-2 border-ink/80 object-cover object-top"
                draggable={false}
              />
            </div>

            {/* Signature-ish tag */}
            <p className="pointer-events-none absolute -bottom-4 left-1 font-serif text-xl italic text-ink/60 sm:text-2xl">
              — Kiran
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
