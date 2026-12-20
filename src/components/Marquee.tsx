interface MarqueeProps {
  items: string[];
  className?: string;
  itemClassName?: string;
  separator?: string;
  reverse?: boolean;
  durationSeconds?: number;
}

export default function Marquee({
  items,
  className = "",
  itemClassName = "",
  separator = "✦",
  reverse = false,
  durationSeconds = 30,
}: MarqueeProps) {
  const row = [...items, ...items];
  return (
    <div className={`marquee-paused overflow-hidden whitespace-nowrap ${className}`} aria-hidden>
      <div
        className={`animate-marquee inline-flex w-max items-center ${reverse ? "marquee-reverse" : ""}`}
        style={{ animationDuration: `${durationSeconds}s` }}
      >
        {row.map((item, i) => (
          <span key={i} className={`inline-flex items-center ${itemClassName}`}>
            <span>{item}</span>
            <span className="mx-6 text-accent sm:mx-10">{separator}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
