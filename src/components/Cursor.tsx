import { useEffect, useRef, useState } from "react";

/**
 * Custom cursor — orange dot + trailing ring.
 * Ring expands into a labelled "pill" over elements carrying [data-cursor].
 * Mounts only on fine-pointer (mouse) devices.
 */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let label = "";
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      }
      const target = (e.target as HTMLElement).closest?.("[data-cursor]") as HTMLElement | null;
      const next = target?.dataset.cursor ?? "";
      if (next !== label) {
        label = next;
        if (labelRef.current) labelRef.current.textContent = label;
        if (ringRef.current) ringRef.current.dataset.mode = label ? "label" : "idle";
      }
    };

    const tick = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        aria-hidden
        className="custom-cursor-decoration pointer-events-none fixed left-0 top-0 z-[100] h-2 w-2 rounded-full bg-accent"
      />
      {/* Ring / labelled pill */}
      <div
        ref={ringRef}
        data-mode="idle"
        aria-hidden
        className="custom-cursor-decoration group pointer-events-none fixed left-0 top-0 z-[100] flex h-9 w-9 items-center justify-center rounded-full border border-ink/60 bg-transparent transition-[width,height,background-color,border-color] duration-300 data-[mode=label]:h-16 data-[mode=label]:w-16 data-[mode=label]:border-transparent data-[mode=label]:bg-accent"
      >
        <span
          ref={labelRef}
          className="font-mono text-[10px] font-medium uppercase tracking-widest text-ink opacity-0 transition-opacity duration-200 group-data-[mode=label]:opacity-100"
        />
      </div>
    </>
  );
}
