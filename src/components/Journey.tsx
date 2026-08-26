import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { RoleTheme } from "../data/content";
import { CHANDRA } from "../data/content";
import { media } from "../media";
import { AmbientOrbs } from "./Atmosphere";
import { GoldCorners, ProgressRow, SealButton } from "./ui";
import { TaskPlay } from "./Tasks";

export function Journey({
  theme,
  onBack,
  onFinale,
}: {
  theme: RoleTheme;
  onBack: () => void;
  onFinale: () => void;
}) {
  const [done, setDone] = useState<string[]>([]);
  const [active, setActive] = useState<string | null>(null);
  const task = theme.tasks.find((t) => t.id === active) ?? null;
  const complete = done.length === theme.tasks.length;
  const tone = theme.accent === "rose" ? "rose" : "gold";
  const heroBg = theme.role === "maa" ? media.barshaBlessing : media.himashreeRomantic;

  return (
    <motion.section
      className="grain relative min-h-dvh overflow-hidden"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
    >
      <img src={heroBg} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-b from-wine/80 via-wine/88 to-wine" />
      <AmbientOrbs tone={tone} />

      <div className="relative z-10 mx-auto max-w-3xl px-4 pb-28 pt-5 safe-x">
        <div className="mb-5 flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="rounded-full border border-gold/30 bg-white/5 px-3 py-1.5 font-dev text-sm text-cream/80"
          >
            ← वापस
          </button>
          <p className="font-display text-[10px] tracking-[0.3em] text-gold uppercase">Dil Se</p>
        </div>

        <div className="gold-frame silk-card relative mb-6 overflow-hidden rounded-3xl p-4">
          <GoldCorners />
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src={theme.photo}
                alt={theme.name}
                className="h-24 w-24 rounded-2xl object-cover ring-2 ring-gold/60 sm:h-28 sm:w-28"
              />
              <img
                src={CHANDRA.photos[0]}
                alt=""
                className="absolute -bottom-2 -right-2 h-10 w-10 rounded-full object-cover ring-2 ring-gold"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-display text-[10px] tracking-[0.28em] text-gold uppercase">{theme.honor}</p>
              <h2 className="font-hindi text-2xl leading-tight text-cream sm:text-3xl">{theme.name}</h2>
              <p className="font-script text-2xl text-blush">{theme.englishName}</p>
              <p className="mt-1 font-dev text-xs leading-5 text-cream/65">{theme.tagline}</p>
            </div>
          </div>
          <div className="mt-4">
            <ProgressRow done={done.length} total={theme.tasks.length} accent={tone} />
          </div>
        </div>

        <p className="mb-3 text-center font-dev text-sm text-cream/70">
          {theme.greeting} — नीचे के प्रेम-कार्य पूरे करो
        </p>

        <div className="grid grid-cols-2 gap-3">
          {theme.tasks.map((t, i) => {
            const isDone = done.includes(t.id);
            return (
              <motion.button
                key={t.id}
                type="button"
                onClick={() => setActive(t.id)}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`gold-frame relative overflow-hidden rounded-2xl p-3 text-left ${
                  isDone ? "bg-gradient-to-br from-amber-200/15 to-wine" : "silk-card"
                }`}
              >
                <span className="text-2xl">{isDone ? "✓" : t.emoji}</span>
                <p className="mt-2 font-hindi text-[15px] leading-5 text-cream">{t.title}</p>
                <p className="font-dev text-[11px] text-gold/80">{t.hindi}</p>
              </motion.button>
            );
          })}
        </div>

        <div className="mt-8 space-y-4">
          {theme.shayari.map((s) => (
            <p key={s} className="whitespace-pre-line text-center font-hindi text-base leading-8 text-cream/85">
              {s}
            </p>
          ))}
        </div>

        <div className="gold-frame silk-card relative mt-8 overflow-hidden rounded-3xl p-5">
          <GoldCorners />
          <p className="text-center font-display text-[10px] tracking-[0.32em] text-gold uppercase">
            Shukriya
          </p>
          <div className="mt-3 flex justify-center -space-x-3">
            {CHANDRA.photos.map((src) => (
              <img
                key={src}
                src={src}
                alt=""
                className="h-14 w-14 rounded-full object-cover ring-2 ring-wine"
              />
            ))}
          </div>
          <p className="mt-3 text-center font-hindi text-lg gold-text">{CHANDRA.name}</p>
          <p className="mt-2 text-center font-dev text-sm leading-7 text-cream/70">{theme.thanks}</p>
          <p className="mt-4 text-center font-script text-5xl rose-text">I Love You</p>
        </div>

        {complete && (
          <motion.div
            className="mt-6"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <p className="mb-3 text-center font-script text-4xl text-gold">सारी दुआएँ पूरी हुईं</p>
            <SealButton tone={tone} onClick={onFinale}>
              दिल का उपहार खोलो 💗
            </SealButton>
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {task && (
          <motion.div
            className="fixed inset-0 z-40 flex items-end justify-center bg-black/70 p-3 backdrop-blur-sm sm:items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 30, opacity: 0 }}
              className="gold-frame silk-card relative max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-3xl p-5 scroll-hide"
            >
              <GoldCorners />
              <div className="mb-3 flex items-start justify-between gap-3">
                <div>
                  <p className="font-display text-[10px] tracking-[0.28em] text-gold uppercase">{task.hindi}</p>
                  <h3 className="font-hindi text-2xl text-cream">
                    {task.emoji} {task.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  className="rounded-full bg-white/10 px-3 py-1 font-dev text-sm"
                >
                  बंद
                </button>
              </div>
              <TaskPlay
                task={task}
                theme={theme}
                onDone={() => {
                  setDone((d) => (d.includes(task.id) ? d : [...d, task.id]));
                  setActive(null);
                }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
