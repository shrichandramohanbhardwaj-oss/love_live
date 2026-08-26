import { motion } from "framer-motion";
import type { RoleTheme } from "../data/content";
import { CHANDRA, finaleThanks } from "../data/content";
import { media } from "../media";
import { AmbientOrbs } from "./Atmosphere";
import { GoldCorners, Mandala, SealButton } from "./ui";

export function Finale({
  theme,
  onAgain,
  onHome,
}: {
  theme: RoleTheme;
  onAgain: () => void;
  onHome: () => void;
}) {
  const collage = [
    theme.photo,
    CHANDRA.photos[0],
    theme.photoAlt,
    CHANDRA.photos[1],
    media.lotusHeart,
    CHANDRA.photos[2],
  ];

  return (
    <motion.section
      className="grain relative min-h-dvh overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <img src={media.lotusHeart} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-b from-wine/70 via-wine/85 to-wine" />
      <AmbientOrbs tone={theme.accent === "rose" ? "rose" : "gold"} />
      <Mandala className="animate-spin-slow pointer-events-none absolute left-1/2 top-16 h-[26rem] w-[26rem] -translate-x-1/2 text-gold/15" />

      <div className="relative z-10 mx-auto flex min-h-dvh max-w-2xl flex-col items-center px-4 py-10 text-center safe-x safe-b">
        <motion.p
          className="font-display text-[11px] tracking-[0.4em] text-gold uppercase"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Forever · हमेशा
        </motion.p>

        <motion.h1
          className="love-3d mt-4 text-[4.4rem] sm:text-[6.5rem]"
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", delay: 0.15 }}
        >
          I Love You
        </motion.h1>

        <motion.p
          className="mt-2 font-hindi text-xl text-cream/90"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {theme.role === "maa" ? "माँ वर्षा रानी" : "प्रिय हिमाश्री भारद्वाज"}
        </motion.p>

        <div className="mt-6 flex items-center gap-3">
          <img src={theme.photo} alt="" className="h-20 w-20 rounded-full object-cover ring-2 ring-gold" />
          <span className="animate-heartbeat text-3xl">💞</span>
          <img src={CHANDRA.photos[0]} alt="" className="h-20 w-20 rounded-full object-cover ring-2 ring-gold" />
        </div>

        <div className="gold-frame silk-card relative mt-8 w-full rounded-3xl p-6">
          <GoldCorners />
          {theme.letter.map((p) => (
            <p key={p} className="mb-3 font-dev text-[15px] leading-7 text-cream/90">
              {p}
            </p>
          ))}
          <div className="ornament-line my-4" />
          {theme.shayari.map((s) => (
            <p key={s} className="mb-3 whitespace-pre-line font-hindi text-[15px] leading-8 text-gold/90">
              {s}
            </p>
          ))}
        </div>

        <div className="mt-8 grid w-full grid-cols-3 gap-2">
          {collage.map((src, i) => (
            <motion.img
              key={`${src}-${i}`}
              src={src}
              alt=""
              className="aspect-square w-full rounded-xl object-cover ring-1 ring-gold/40"
              initial={{ opacity: 0, rotate: i % 2 ? -6 : 6, y: 16 }}
              animate={{ opacity: 1, rotate: i % 2 ? -2 : 2, y: 0 }}
              transition={{ delay: 0.2 + i * 0.08 }}
            />
          ))}
        </div>

        <div className="mt-10 space-y-1">
          {finaleThanks.map((l, i) => (
            <p
              key={l}
              className={
                i === 0
                  ? "font-hindi text-2xl gold-text"
                  : i === finaleThanks.length - 1
                    ? "pt-2 font-script text-5xl rose-text"
                    : "font-dev text-sm text-cream/75"
              }
            >
              {l}
            </p>
          ))}
        </div>

        <p className="mt-6 max-w-md font-dev text-xs leading-6 text-cream/50">
          श्री चन्द्र मोहन भारद्वाज के प्रेम, भक्ति और आशीष के नाम — माँ वर्षा रानी और पत्नी हिमाश्री भारद्वाज के लिए ये
          छोटा सा संसार।
        </p>

        <div className="mt-8 grid w-full grid-cols-2 gap-3">
          <SealButton tone={theme.accent === "rose" ? "rose" : "gold"} onClick={onAgain}>
            फिर से यात्रा
          </SealButton>
          <button
            type="button"
            onClick={onHome}
            className="rounded-full border border-gold/40 px-6 py-3.5 font-dev text-cream"
          >
            घर लौटो
          </button>
        </div>
      </div>
    </motion.section>
  );
}
