const PETALS = Array.from({ length: 22 }).map((_, i) => ({
  id: i,
  left: `${(i * 47) % 100}%`,
  delay: `${(i * 0.7) % 9}s`,
  duration: `${9 + (i % 7)}s`,
  size: 10 + (i % 10),
  drift: `${-50 + ((i * 17) % 100)}px`,
  kind: i % 5 === 0 ? "❤" : i % 3 === 0 ? "❀" : "❁",
  opacity: 0.28 + (i % 5) * 0.08,
}));

const SPARKS = Array.from({ length: 16 }).map((_, i) => ({
  id: i,
  top: `${(i * 19) % 90}%`,
  left: `${(i * 31) % 96}%`,
  delay: `${(i * 0.4) % 3}s`,
}));

export function Atmosphere() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[4] overflow-hidden">
      {PETALS.map((p) => (
        <span
          key={p.id}
          className="petal text-rose-200"
          style={{
            left: p.left,
            fontSize: p.size,
            animationDelay: p.delay,
            animationDuration: p.duration,
            opacity: p.opacity,
            ["--drift" as string]: p.drift,
          }}
        >
          {p.kind}
        </span>
      ))}
      {SPARKS.map((s) => (
        <span
          key={s.id}
          className="animate-sparkle absolute h-1 w-1 rounded-full bg-gold"
          style={{ top: s.top, left: s.left, animationDelay: s.delay }}
        />
      ))}
    </div>
  );
}

export function AmbientOrbs({ tone }: { tone?: "gold" | "rose" }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className={`absolute -left-20 top-10 h-64 w-64 rounded-full blur-3xl ${
          tone === "rose" ? "bg-rose-700/25" : "bg-amber-600/20"
        }`}
      />
      <div
        className={`absolute -right-16 top-40 h-72 w-72 rounded-full blur-3xl ${
          tone === "rose" ? "bg-pink-500/15" : "bg-rose-800/20"
        }`}
      />
      <div className="absolute bottom-0 left-1/3 h-56 w-56 rounded-full bg-gold/10 blur-3xl" />
    </div>
  );
}
