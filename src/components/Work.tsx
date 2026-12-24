import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Asterisk, ChevronLeft, ChevronRight, Maximize, Minimize, Pause, Play, X, ZoomIn } from "lucide-react";
import { CONTACT, WORK_FILTERS, WORK_GALLERIES, type WorkCategory, type WorkItem } from "../data";

const ease = [0.22, 1, 0.36, 1] as const;

function MotionPreview({ work, enabled, className }: { work: WorkItem; enabled: boolean; className: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const visible = useInView(video, { amount: 0.65 });
  const source = work.preview ?? work.video;

  useEffect(() => {
    const player = video.current;
    if (!player) return;
    if (enabled && visible) {
      player.muted = true;
      void player.play().catch(() => {});
    } else {
      player.pause();
    }
    return () => player.pause();
  }, [enabled, visible, source]);

  return (
    <video ref={video} src={source} poster={work.src} muted loop playsInline preload="none" aria-hidden="true" style={{ aspectRatio: work.aspectRatio, objectFit: work.fit ?? "contain" }} className={className} />
  );
}

export default function Work() {
  const [filter, setFilter] = useState<WorkCategory>("Videos");
  const [active, setActive] = useState<WorkItem | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const collection = useRef<WorkItem[]>(WORK_GALLERIES.Videos);

  const stage = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const reducedMotion = useReducedMotion();
  const [previewPreference, setPreviewPreference] = useState<boolean | null>(null);
  const previews = previewPreference ?? !reducedMotion;
  const filtered: WorkItem[] = WORK_GALLERIES[filter];
  const hasMultipleProjects = collection.current.length > 1;

  useEffect(() => {
    const sync = () => setExpanded(stage.current !== null && document.fullscreenElement === stage.current);
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);

  useEffect(() => {
    if (active && !dialog.current?.open) dialog.current?.showModal();
  }, [active]);

  function open(work: WorkItem, items: WorkItem[]) {
    collection.current = items;
    setActive(work);
  }

  function step(direction: number) {
    const items = collection.current;
    setActive((current) => {
      const index = items.findIndex((work) => work.id === current?.id);
      return items[(index + direction + items.length) % items.length];
    });
  }

  function toggleFullscreen() {
    if (stage.current && document.fullscreenElement === stage.current) {
      void document.exitFullscreen().catch(() => {});
    } else {
      setExpanded(!expanded);
      if (!expanded && stage.current?.requestFullscreen) {
        void stage.current.requestFullscreen().catch(() => {});
      }
    }
  }

  return (
    <section id="work" className="relative border-t border-ink/10 bg-paper">
      <div className="mx-auto max-w-[1600px] px-5 pb-16 pt-8 sm:px-8 sm:pb-24 sm:pt-12 lg:px-12">
        {/* Header row */}
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-ink/15 pb-3 sm:mb-6 sm:flex-nowrap sm:pb-4">
          <div>
            <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-ink/60">
              <Asterisk size={14} className="text-accent" /> ( 02 ) — Portfolio
            </p>
            <h2 className="mt-2 whitespace-nowrap font-display text-[clamp(2.35rem,8vw,6.5rem)] uppercase leading-[0.95] tracking-tight">
              Proof of <span className="text-outline">Work<span className="text-accent-deep" style={{ WebkitTextStroke: "0" }}>.</span></span>
            </h2>
          </div>
          <a
            href={CONTACT.drive}
            target="_blank"
            rel="noreferrer"
            className="group hidden items-center gap-2 border-b-2 border-ink pb-1 font-mono text-[10px] uppercase tracking-[0.25em] text-ink transition-colors hover:border-accent hover:text-accent-deep sm:flex"
          >
            Full archive
            <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        {/* Filter chips */}
        <div className="mb-4 flex flex-wrap items-center gap-2 sm:mb-6">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter works">
            {WORK_FILTERS.map((f) => {
              const isActive = f === filter;
              const count = WORK_GALLERIES[f].length;
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setFilter(f)}
                  className={`rounded-full border px-4 py-2 font-mono text-[9px] uppercase tracking-[0.2em] transition-all duration-300 sm:text-[10px] ${
                    isActive
                      ? "border-ink bg-ink text-paper shadow-[4px_4px_0_var(--color-accent)]"
                      : "border-ink/25 bg-transparent text-ink/70 hover:border-ink hover:text-ink"
                  }`}
                >
                  {f} <span className={isActive ? "text-accent" : "text-ink/40"}>· {count}</span>
                </button>
              );
            })}
          </div>
          {filtered.some((work) => work.video) && (
            <button
              type="button"
              onClick={() => setPreviewPreference(!previews)}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-ink/75 hover:bg-paper2 hover:text-ink"
            >
              {previews ? <Pause size={15} /> : <Play size={15} />}
              {previews ? "Pause previews" : "Play previews"}
            </button>
          )}
          <span className="ml-auto hidden font-mono text-[10px] uppercase tracking-[0.25em] text-ink/45 md:inline">
            {filtered.length} {filtered.length === 1 ? "project" : "projects"}
          </span>
        </div>

        {/* Masonry grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease }}
            className="columns-2 gap-3 sm:columns-3 sm:gap-4 xl:columns-4"
          >
            {filtered.map((w) => (
              <button
                key={w.id}
                type="button"
                onClick={() => open(w, filtered)}
                data-cursor="View"
                aria-label={w.video ? `Play ${w.title} — ${w.tag}` : `View ${w.title}`}
                className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-xl border border-ink/15 bg-ink/[0.06] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:mb-4"
              >
                {w.video ? (
                  <MotionPreview work={w} enabled={previews && !active} className="card-wipe block aspect-video w-full object-contain" />
                ) : (
                  <img
                    src={w.src}
                    alt={w.title}
                    loading="lazy"
                    decoding="async"
                    style={{ aspectRatio: w.aspectRatio, objectFit: w.fit }}
                    className="block h-auto w-full object-contain"
                  />
                )}
                {/* Hover / focus overlay */}
                <span className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/90 via-ink/25 to-transparent p-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 sm:p-4">
                  <span className="font-mono text-[8px] uppercase tracking-[0.25em] text-accent sm:text-[9px]">
                    {filter}
                  </span>
                  <span className="mt-1 font-display text-[13px] uppercase leading-tight tracking-wide text-paper sm:text-base">
                    {w.title}
                  </span>
                  <span className="mt-1 hidden font-mono text-[8px] uppercase tracking-[0.15em] text-paper/60 sm:block">
                    {w.tag}
                  </span>
                </span>
                <span className={`absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-accent text-ink ${w.video ? "" : "opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"}`}>
                  {w.video ? <Play size={16} fill="currentColor" /> : <ZoomIn size={15} />}
                </span>
              </button>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Drive strip */}
        <a
          href={CONTACT.drive}
          target="_blank"
          rel="noreferrer"
          data-cursor="Open"
          className="group mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-ink/15 bg-paper2 p-5 transition-colors hover:border-ink sm:mt-12 sm:flex-row sm:items-center sm:p-7"
        >
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-ink/55">Want to see more?</p>
            <p className="mt-1 font-display text-xl uppercase leading-tight text-ink sm:text-2xl">
              The complete archive lives on <span className="font-serif normal-case italic text-accent-deep">Google Drive</span>
            </p>
          </div>
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink text-paper transition-all duration-300 group-hover:rotate-45 group-hover:bg-accent group-hover:text-ink">
            <ArrowUpRight size={20} />
          </span>
        </a>
      </div>

      <dialog
        ref={dialog}
        aria-label={active ? `Project viewer — ${active.title}` : "Project viewer"}
        onClose={() => {
          if (stage.current && document.fullscreenElement === stage.current) void document.exitFullscreen().catch(() => {});
          setActive(null);
          setExpanded(false);
        }}
        onCancel={(event) => {
          if (!expanded) return;
          event.preventDefault();
          toggleFullscreen();
        }}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onKeyDown={(event) => {
          if (!hasMultipleProjects || event.target instanceof HTMLVideoElement) return;
          if (event.key === "ArrowLeft") step(-1);
          if (event.key === "ArrowRight") step(1);
        }}
        className={`m-auto max-w-none bg-ink text-paper backdrop:bg-ink/90 ${expanded ? "h-dvh max-h-none w-full" : "max-h-[95dvh] w-[min(94vw,1100px)] rounded-xl border border-paper/25"}`}
      >
        {active && (
          <div ref={stage} className={`flex flex-col bg-ink p-4 text-paper sm:p-6 ${expanded ? "h-dvh" : ""}`}>
            <div className="mb-3 flex items-center justify-between gap-4">
              <p className="font-mono text-xs uppercase tracking-wider text-accent">{filter}</p>
              <div className="flex items-center gap-2">
                <button type="button" aria-label={expanded ? "Exit fullscreen" : "Fullscreen"} onClick={toggleFullscreen} className="rounded-full border border-paper/30 p-2 hover:bg-paper hover:text-ink">
                  {expanded ? <Minimize size={20} /> : <Maximize size={20} />}
                </button>
                <button autoFocus type="button" aria-label="Close project viewer" onClick={() => dialog.current?.close()} className="rounded-full border border-paper/30 p-2 hover:bg-paper hover:text-ink">
                  <X size={20} />
                </button>
              </div>
            </div>
            <div className={`grid min-h-0 place-items-center ${expanded ? "relative flex-1" : ""}`}>
              {active.video ? (
                <video
                  key={active.id}
                  src={active.video}
                  poster={active.src}
                  controls
                  autoPlay
                  muted
                  playsInline
                  aria-label={`${active.title} — ${active.tag}`}
                  className={`w-full object-contain ${expanded ? "h-full" : "max-h-[65dvh]"}`}
                />
              ) : (
                <img src={active.src} alt={active.title} className={`block h-auto w-auto max-w-full object-contain ${expanded ? "absolute inset-0 m-auto max-h-full" : "max-h-[65dvh]"}`} />
              )}
            </div>
            <div className={`mt-4 flex items-center gap-3 ${hasMultipleProjects ? "justify-between" : "justify-center"}`}>
              {hasMultipleProjects && (
                <button type="button" onClick={() => step(-1)} aria-label="Previous project" className="rounded-full border border-paper/30 p-2 hover:bg-paper hover:text-ink">
                  <ChevronLeft size={20} />
                </button>
              )}
              <div className="text-center">
                <p className="font-display text-lg uppercase sm:text-2xl">{active.title}</p>
                <p className="text-sm text-paper/70">{active.tag}</p>
              </div>
              {hasMultipleProjects && (
                <button type="button" onClick={() => step(1)} aria-label="Next project" className="rounded-full border border-paper/30 p-2 hover:bg-paper hover:text-ink">
                  <ChevronRight size={20} />
                </button>
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
