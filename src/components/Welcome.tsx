import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CHANDRA, maaTheme, wifeTheme, welcomeLines } from "../data/content";
import { media } from "../media";
import { GoldCorners, Mandala, TiltCard } from "./ui";
import { AmbientOrbs } from "./Atmosphere";

export function Splash({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = window.setTimeout(onDone, 3200);
    return () => window.clearTimeout(t);
  }, [onDone]);

  return (
    <motion.section
      className="grain relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
    >
      <img
        src={media.diyaGold}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-wine/70 via-wine/80 to-wine" />
      <AmbientOrbs />
      <Mandala className="animate-spin-slow absolute h-[28rem] w-[28rem] text-gold/20" />
      <motion.img
        src={media.chandraPortrait}
        alt={CHANDRA.english}
        className="relative z-10 h-32 w-32 rounded-full object-cover ring-4 ring-gold/70 shadow-[0_0_40px_rgba(232,197,107,0.45)]"
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", duration: 1.1 }}
      />
      <motion.p
        className="relative z-10 mt-6 font-display text-[11px] tracking-[0.42em] text-gold uppercase"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        A letter from the heart
      </motion.p>
      <motion.h1
        className="relative z-10 mt-3 font-hindi text-3xl leading-snug gold-text sm:text-5xl"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65 }}
      >
        {CHANDRA.name}
      </motion.h1>
      <motion.p
        className="relative z-10 mt-4 font-script text-4xl text-blush sm:text-5xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
      >
        माँ और पत्नी के नाम
      </motion.p>
    </motion.section>
  );
}

export function Welcome({ onPick }: { onPick: (role: "maa" | "wife") => void }) {
  const [line, setLine] = useState(0);

  useEffect(() => {
    if (line >= welcomeLines.length) return;
    const t = window.setTimeout(() => setLine((n) => n + 1), 900);
    return () => window.clearTimeout(t);
  }, [line]);

  return (
    <motion.section
      className="grain relative min-h-dvh overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
    >
      <img src={media.loveGarden} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-wine/80 via-wine/75 to-wine" />
      <AmbientOrbs />

      <div className="relative z-10 mx-auto flex min-h-dvh max-w-3xl flex-col px-4 pb-10 pt-8 safe-x safe-b">
        <div className="mb-4 text-center">
          <p className="font-display text-[10px] tracking-[0.45em] text-gold/80 uppercase">Shri Chandra Mohan Bhardwaj</p>
          <div className="ornament-line mx-auto mt-3 w-40" />
        </div>

        <div className="perspective mx-auto mb-6 h-44 w-44">
          <div className="animate-orbit preserve-3d relative h-full w-full">
            {CHANDRA.photos.map((src, i) => (
              <img
                key={src}
                src={src}
                alt=""
                className="absolute inset-0 h-full w-full rounded-2xl object-cover shadow-2xl ring-2 ring-gold/50"
                style={{
                  transform: `rotateY(${i * 120}deg) translateZ(118px)`,
                  backfaceVisibility: "hidden",
                }}
              />
            ))}
          </div>
        </div>

        <div className="mb-8 min-h-[7.5rem] text-center">
          {welcomeLines.slice(0, line).map((l, i) => (
            <motion.p
              key={l}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={
                i === 0
                  ? "font-script text-5xl text-blush sm:text-6xl"
                  : i === welcomeLines.length - 1
                    ? "mt-2 font-hindi text-2xl text-cream sm:text-3xl"
                    : "mt-1 font-dev text-lg text-cream/80"
              }
            >
              {l}
            </motion.p>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <ChoiceCard
            photo={maaTheme.photo}
            kicker="मैं हूँ उनकी"
            title="माँ"
            name={maaTheme.name}
            english={maaTheme.englishName}
            onClick={() => onPick("maa")}
          />
          <ChoiceCard
            photo={wifeTheme.photo}
            kicker="मैं हूँ उनकी"
            title="पत्नी"
            name={wifeTheme.name}
            english={wifeTheme.englishName}
            onClick={() => onPick("wife")}
          />
        </div>

        <div className="mt-7 flex justify-center gap-3">
          {CHANDRA.photos.map((src, i) => (
            <img
              key={src}
              src={src}
              alt=""
              className="h-16 w-16 rounded-xl object-cover ring-2 ring-gold/40 sm:h-20 sm:w-20"
              style={{ transform: `rotate(${i === 1 ? 0 : i === 0 ? -8 : 8}deg)` }}
            />
          ))}
        </div>

        <p className="mt-6 text-center font-hindi text-sm leading-7 text-cream/70">
          श्री चन्द्र मोहन भारद्वाज अपने प्रेम के लिए शुक्रिया कहते हैं —
          <br />
          माँ वर्षा रानी और प्रिय हिमाश्री को।
        </p>
        <p className="mt-3 text-center font-script text-4xl text-gold/90">I Love You</p>
        <p className="mt-1 text-center font-dev text-xs tracking-widest text-cream/45">
          एक प्रेम-यात्रा · दो दिल · एक चन्द्र
        </p>
      </div>
    </motion.section>
  );
}

function ChoiceCard({
  photo,
  kicker,
  title,
  name,
  english,
  onClick,
}: {
  photo: string;
  kicker: string;
  title: string;
  name: string;
  english: string;
  onClick: () => void;
}) {
  return (
    <TiltCard>
      <button
        type="button"
        onClick={onClick}
        className="gold-frame silk-card group relative w-full overflow-hidden rounded-3xl text-left"
      >
        <GoldCorners />
        <div className="relative aspect-[4/5] overflow-hidden">
          <img
            src={photo}
            alt={name}
            className="h-full w-full object-cover transition duration-700 group-active:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-wine via-wine/20 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5">
            <p className="font-display text-[10px] tracking-[0.32em] text-gold uppercase">{kicker}</p>
            <p className="font-hindi text-4xl text-cream">{title}</p>
            <p className="mt-1 font-script text-3xl text-blush">{name}</p>
            <p className="font-display text-[11px] tracking-[0.18em] text-cream/60">{english}</p>
          </div>
        </div>
      </button>
    </TiltCard>
  );
}
