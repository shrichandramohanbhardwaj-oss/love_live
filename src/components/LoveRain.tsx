import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function LoveFab() {
  const [drops, setDrops] = useState<{ id: number; x: number; glyph: string; left: number }[]>([]);

  const rain = () => {
    const batch = Array.from({ length: 18 }).map((_, i) => ({
      id: Date.now() + i,
      x: 0,
      left: 6 + Math.random() * 88,
      glyph: i % 4 === 0 ? "I ❤ U" : i % 3 === 0 ? "❀" : "❤",
    }));
    setDrops((d) => [...d, ...batch]);
    window.setTimeout(() => {
      setDrops((d) => d.filter((x) => !batch.some((b) => b.id === x.id)));
    }, 2400);
  };

  return (
    <>
      <button
        type="button"
        onClick={rain}
        aria-label="Pyaar barsao"
        className="animate-heartbeat fixed bottom-24 left-4 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 to-rose-800 text-2xl shadow-[0_10px_30px_rgba(196,30,74,0.45)] ring-2 ring-gold/50"
      >
        💗
      </button>
      <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
        <AnimatePresence>
          {drops.map((d) => (
            <motion.span
              key={d.id}
              initial={{ y: -20, opacity: 0, scale: 0.6 }}
              animate={{ y: "100vh", opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2.2, ease: "easeIn" }}
              className="absolute top-0 font-script text-2xl text-rose-200"
              style={{ left: `${d.left}%` }}
            >
              {d.glyph}
            </motion.span>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
