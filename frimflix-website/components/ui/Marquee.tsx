export function Marquee({ items }: { items: string[] }) {
  const track = [...items, ...items];

  return (
    <div className="overflow-hidden border-y border-line bg-ink py-5">
      <div className="marquee-track flex w-max items-center gap-10">
        {track.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex items-center gap-10 font-display text-2xl font-bold uppercase tracking-tightest text-paper md:text-4xl"
          >
            {item}
            <span aria-hidden className="text-paper/30">
              &#9670;
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
