import { useRef, type ReactNode, type MouseEvent, type TouchEvent } from "react";

export function GoldCorners({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`pointer-events-none absolute inset-2 text-gold/70 ${className}`}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      fill="none"
    >
      <path d="M0 18 V0 H18" stroke="currentColor" strokeWidth="1.4" />
      <path d="M82 0 H100 V18" stroke="currentColor" strokeWidth="1.4" />
      <path d="M100 82 V100 H82" stroke="currentColor" strokeWidth="1.4" />
      <path d="M18 100 H0 V82" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function Mandala({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none">
      <circle cx="100" cy="100" r="78" stroke="currentColor" strokeWidth="0.6" />
      <circle cx="100" cy="100" r="58" stroke="currentColor" strokeWidth="0.5" />
      <circle cx="100" cy="100" r="22" stroke="currentColor" strokeWidth="0.8" />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * Math.PI) / 6;
        const x1 = 100 + Math.cos(a) * 22;
        const y1 = 100 + Math.sin(a) * 22;
        const x2 = 100 + Math.cos(a) * 78;
        const y2 = 100 + Math.sin(a) * 78;
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="0.45" />;
      })}
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i * Math.PI) / 4;
        const x = 100 + Math.cos(a) * 40;
        const y = 100 + Math.sin(a) * 40;
        return <circle key={`p${i}`} cx={x} cy={y} r="3.2" stroke="currentColor" strokeWidth="0.6" />;
      })}
    </svg>
  );
}

export function TiltCard({
  children,
  className = "",
  max = 12,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const setTilt = (clientX: number, clientY: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (clientX - r.left) / r.width;
    const y = (clientY - r.top) / r.height;
    el.style.transform = `rotateY(${(x - 0.5) * max}deg) rotateX(${(0.5 - y) * max}deg) translateZ(8px)`;
  };

  const reset = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "rotateY(0deg) rotateX(0deg) translateZ(0)";
  };

  const onMove = (e: MouseEvent) => setTilt(e.clientX, e.clientY);
  const onTouch = (e: TouchEvent) => {
    const t = e.touches[0];
    if (t) setTilt(t.clientX, t.clientY);
  };

  return (
    <div className="perspective">
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={reset}
        onTouchMove={onTouch}
        onTouchEnd={reset}
        className={`preserve-3d transition-transform duration-200 ease-out ${className}`}
      >
        {children}
      </div>
    </div>
  );
}

export function ProgressRow({
  done,
  total,
  accent,
}: {
  done: number;
  total: number;
  accent: "gold" | "rose";
}) {
  const pct = Math.round((done / total) * 100);
  return (
    <div className="w-full">
      <div className="mb-1.5 flex items-center justify-between text-[11px] tracking-[0.22em] uppercase text-cream/70">
        <span className="font-display">Prem Yatra</span>
        <span className="font-dev">
          {done}/{total}
        </span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
        <div
          className={`h-full rounded-full transition-all duration-700 ${
            accent === "gold"
              ? "bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-600"
              : "bg-gradient-to-r from-rose-200 via-rose-400 to-rose-700"
          }`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export function SealButton({
  children,
  onClick,
  disabled,
  tone = "gold",
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  tone?: "gold" | "rose";
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`relative w-full overflow-hidden rounded-full px-6 py-3.5 font-dev text-base tracking-wide transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 ${
        tone === "gold"
          ? "bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-600 text-wine shadow-[0_10px_30px_rgba(232,197,107,0.28)]"
          : "bg-gradient-to-r from-rose-300 via-rose-500 to-rose-800 text-white shadow-[0_10px_30px_rgba(196,30,74,0.35)]"
      }`}
    >
      <span className="relative z-10">{children}</span>
      <span className="shimmer pointer-events-none absolute inset-0" />
    </button>
  );
}
