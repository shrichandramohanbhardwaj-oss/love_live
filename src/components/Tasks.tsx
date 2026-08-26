import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { RoleTheme, TaskDef } from "../data/content";
import { media } from "../media";
import { SealButton } from "./ui";

function useTone(theme: RoleTheme) {
  return theme.accent === "rose" ? ("rose" as const) : ("gold" as const);
}

function DiyaTask({ task, theme, onDone }: { task: TaskDef; theme: RoleTheme; onDone: () => void }) {
  const [lit, setLit] = useState(false);
  return (
    <div className="flex flex-col items-center gap-6 py-4">
      <p className="text-center font-dev text-cream/80">{task.hint}</p>
      <button
        type="button"
        onClick={() => setLit(true)}
        className="relative mt-2 flex h-52 w-52 items-center justify-center"
      >
        <div className={`absolute inset-0 rounded-full ${lit ? "animate-glow bg-amber-400/15" : "bg-white/5"}`} />
        <div className="relative flex flex-col items-center">
          {lit && (
            <div className="animate-flicker flame mb-[-6px]" />
          )}
          <div className="h-4 w-10 rounded-b-full bg-gradient-to-b from-amber-200 to-amber-700" />
          <div className="h-10 w-24 rounded-b-[2rem] bg-gradient-to-b from-amber-400 via-amber-700 to-yellow-950 shadow-lg" />
          <div className="mt-1 h-2 w-16 rounded-full bg-amber-900/80" />
        </div>
      </button>
      <p className="font-script text-4xl text-gold">{lit ? "उजाला उतर आया…" : "दीये को छुओ"}</p>
      {lit && (
        <div className="w-full max-w-sm">
          <SealButton tone={useTone(theme)} onClick={onDone}>
            आशीष स्वीकार है
          </SealButton>
        </div>
      )}
    </div>
  );
}

function WriteTask({ task, theme, onDone }: { task: TaskDef; theme: RoleTheme; onDone: () => void }) {
  const [text, setText] = useState("");
  const [sealed, setSealed] = useState(false);
  const tone = useTone(theme);
  return (
    <div className="flex flex-col gap-4">
      <p className="text-center font-dev text-sm text-cream/75">{task.hint}</p>
      <p className="text-center font-display text-[11px] tracking-[0.28em] text-gold uppercase">
        {task.writePrompt}
      </p>
      <AnimatePresence mode="wait">
        {!sealed ? (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ rotateX: 80, opacity: 0 }}>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={5}
              placeholder={task.writePlaceholder}
              className="w-full resize-none rounded-2xl border border-gold/30 bg-wine/60 p-4 font-dev text-[15px] leading-relaxed text-cream placeholder:text-cream/35 focus:border-gold focus:outline-none"
            />
            <div className="mt-3">
              <SealButton
                tone={tone}
                disabled={text.trim().length < 8}
                onClick={() => setSealed(true)}
              >
                पत्र मोहर करो
              </SealButton>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ rotateX: -70, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            className="gold-frame silk-card relative overflow-hidden rounded-2xl p-5"
          >
            <p className="mb-3 text-center font-script text-4xl text-gold">I Love You</p>
            <p className="whitespace-pre-wrap font-dev text-[15px] leading-8 text-cream/90">{text}</p>
            <p className="mt-4 text-right font-script text-3xl text-blush">— Chandra Mohan ke naam</p>
            <div className="mt-5">
              <SealButton tone={tone} onClick={onDone}>
                दिल ने पढ़ लिया
              </SealButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function HoldTask({ theme, onDone }: { theme: RoleTheme; onDone: () => void }) {
  const [holding, setHolding] = useState(false);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!holding || done) return;
    const id = window.setInterval(() => {
      setProgress((p) => {
        const n = p + 2;
        if (n >= 100) {
          setDone(true);
          setHolding(false);
          return 100;
        }
        return n;
      });
    }, 45);
    return () => window.clearInterval(id);
  }, [holding, done]);

  return (
    <div className="flex flex-col items-center gap-6 py-2">
      <p className="text-center font-dev text-cream/80">दिल को दबाए रखो — माँ की गोद गर्म हो जाएगी।</p>
      <div className="relative h-44 w-44">
        <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
          <circle cx="60" cy="60" r="52" stroke="rgba(255,244,228,0.12)" strokeWidth="8" fill="none" />
          <circle
            cx="60"
            cy="60"
            r="52"
            stroke="url(#g)"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 52}`}
            strokeDashoffset={`${2 * Math.PI * 52 * (1 - progress / 100)}`}
          />
          <defs>
            <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fff1b8" />
              <stop offset="100%" stopColor="#c41e4a" />
            </linearGradient>
          </defs>
        </svg>
        <button
          type="button"
          onPointerDown={() => !done && setHolding(true)}
          onPointerUp={() => setHolding(false)}
          onPointerLeave={() => setHolding(false)}
          className="absolute inset-8 flex items-center justify-center rounded-full bg-gradient-to-br from-rose-400 to-rose-800 text-5xl shadow-lg animate-heartbeat"
        >
          💗
        </button>
      </div>
      <p className="font-script text-3xl text-gold">{done ? "माँ ने गले लगा लिया" : `${progress}%`}</p>
      {done && (
        <div className="flex items-center gap-3">
          <img src={theme.photo} alt="" className="h-16 w-16 rounded-full object-cover ring-2 ring-gold" />
          <span className="text-2xl">💞</span>
          <img src={media.chandraPortrait} alt="" className="h-16 w-16 rounded-full object-cover ring-2 ring-gold" />
        </div>
      )}
      {done && (
        <div className="w-full max-w-sm">
          <SealButton tone={useTone(theme)} onClick={onDone}>
            ममता स्वीकार है
          </SealButton>
        </div>
      )}
    </div>
  );
}

function BeadsTask({ task, theme, onDone }: { task: TaskDef; theme: RoleTheme; onDone: () => void }) {
  const beads = task.beads ?? [];
  const [on, setOn] = useState<number[]>([]);
  const all = on.length === beads.length;
  return (
    <div className="flex flex-col items-center gap-5">
      <p className="text-center font-dev text-sm text-cream/75">{task.hint}</p>
      <div className="relative h-64 w-64">
        {beads.map((b, i) => {
          const a = (i / beads.length) * Math.PI * 2 - Math.PI / 2;
          const x = 50 + Math.cos(a) * 38;
          const y = 50 + Math.sin(a) * 38;
          const active = on.includes(i);
          return (
            <button
              key={b}
              type="button"
              onClick={() => setOn((s) => (s.includes(i) ? s : [...s, i]))}
              className={`absolute flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full font-dev text-[11px] transition ${
                active
                  ? "bg-gradient-to-br from-amber-200 to-amber-600 text-wine shadow-[0_0_18px_rgba(232,197,107,0.7)]"
                  : "bg-white/10 text-cream ring-1 ring-gold/30"
              }`}
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              {b}
            </button>
          );
        })}
        <div className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-wine ring-2 ring-gold font-script text-3xl text-gold">
          ॐ
        </div>
      </div>
      {all && (
        <div className="w-full max-w-sm">
          <SealButton tone={useTone(theme)} onClick={onDone}>
            माला पूरी हुई
          </SealButton>
        </div>
      )}
    </div>
  );
}

function CardsTask({ task, theme, onDone }: { task: TaskDef; theme: RoleTheme; onDone: () => void }) {
  const cards = task.cards ?? [];
  const [open, setOpen] = useState<number[]>([]);
  const all = open.length === cards.length;
  return (
    <div className="flex flex-col gap-4">
      <p className="text-center font-dev text-sm text-cream/75">{task.hint}</p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {cards.map((c, i) => {
          const flipped = open.includes(i);
          return (
            <button
              key={c.title}
              type="button"
              onClick={() => setOpen((s) => (s.includes(i) ? s : [...s, i]))}
              className="perspective min-h-[148px] text-left"
            >
              <div
                className="relative h-full min-h-[148px] preserve-3d transition-transform duration-700"
                style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
              >
                <div className="gold-frame silk-card absolute inset-0 flex flex-col items-center justify-center rounded-2xl backface-hidden p-4">
                  <span className="mb-2 text-3xl">✉️</span>
                  <span className="font-hindi text-lg text-gold">{c.title}</span>
                  <span className="mt-1 font-dev text-xs text-cream/50">खोलो</span>
                </div>
                <div
                  className="gold-frame absolute inset-0 rounded-2xl bg-gradient-to-br from-rose-950 to-wine p-4 backface-hidden"
                  style={{ transform: "rotateY(180deg)" }}
                >
                  <p className="font-hindi text-gold">{c.title}</p>
                  <p className="mt-2 font-dev text-[13px] leading-6 text-cream/85">{c.text}</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
      {all && (
        <SealButton tone={useTone(theme)} onClick={onDone}>
          यादें सीने में रख लीं
        </SealButton>
      )}
    </div>
  );
}

function spawn(n: number) {
  return Array.from({ length: n }).map((_, i) => ({
    id: `${Date.now()}-${i}-${Math.random()}`,
    left: 8 + Math.random() * 78,
    top: 8 + Math.random() * 70,
    rot: Math.random() * 50 - 25,
    delay: Math.random() * 0.4,
  }));
}

function CollectTask({ task, theme, onDone }: { task: TaskDef; theme: RoleTheme; onDone: () => void }) {
  const need = task.collectNeed ?? 10;
  const [count, setCount] = useState(0);
  const [items, setItems] = useState(() => spawn(7));
  const done = count >= need;

  const catchOne = (id: string) => {
    if (done) return;
    setCount((c) => Math.min(need, c + 1));
    setItems((list) => {
      const next = list.filter((x) => x.id !== id);
      return [...next, ...spawn(1)];
    });
  };

  return (
    <div className="flex flex-col gap-3">
      <p className="text-center font-dev text-sm text-cream/75">{task.hint}</p>
      <p className="text-center font-display text-xs tracking-[0.2em] text-gold uppercase">
        {task.collectLabel} · {count}/{need}
      </p>
      <div className="relative h-72 overflow-hidden rounded-2xl border border-gold/20 bg-gradient-to-b from-rose-950/40 to-wine">
        {items.map((it) => (
          <button
            key={it.id}
            type="button"
            onClick={() => catchOne(it.id)}
            className="animate-floaty absolute text-3xl"
            style={{
              left: `${it.left}%`,
              top: `${it.top}%`,
              transform: `rotate(${it.rot}deg)`,
              animationDelay: `${it.delay}s`,
            }}
          >
            {task.collectEmoji}
          </button>
        ))}
        {done && (
          <div className="absolute inset-0 flex items-center justify-center bg-wine/50 backdrop-blur-sm">
            <p className="font-script text-5xl text-gold">पूरा हुआ</p>
          </div>
        )}
      </div>
      {done && <SealButton tone={useTone(theme)} onClick={onDone}>इकट्ठा प्रेम स्वीकार है</SealButton>}
    </div>
  );
}

function ChooseTask({ task, theme, onDone }: { task: TaskDef; theme: RoleTheme; onDone: () => void }) {
  const [picked, setPicked] = useState<string[]>([]);
  const tone = useTone(theme);
  return (
    <div className="flex flex-col gap-3">
      <p className="text-center font-dev text-sm text-cream/75">{task.hint}</p>
      <div className="flex flex-col gap-2">
        {(task.choices ?? []).map((c) => {
          const on = picked.includes(c);
          return (
            <button
              key={c}
              type="button"
              onClick={() => setPicked((s) => (s.includes(c) ? s.filter((x) => x !== c) : [...s, c]))}
              className={`rounded-2xl border px-4 py-3 text-left font-dev text-sm leading-6 transition ${
                on ? "border-gold bg-gold/15 text-cream" : "border-white/10 bg-white/5 text-cream/80"
              }`}
            >
              {on ? "✦ " : "○ "}
              {c}
            </button>
          );
        })}
      </div>
      <SealButton tone={tone} disabled={picked.length < 3} onClick={onDone}>
        वचन बँध गए
      </SealButton>
    </div>
  );
}

function BloomTask({ theme, onDone }: { theme: RoleTheme; onDone: () => void }) {
  const flowers = ["🌸", "🌺", "🌼", "💮", "🌷", "🪷", "🌹", "🌻"];
  const [open, setOpen] = useState<number[]>([]);
  const all = open.length === flowers.length;
  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-center font-dev text-sm text-cream/75">कली को छूकर खिलाओ — आँगन महक उठे।</p>
      <div className="grid grid-cols-4 gap-3">
        {flowers.map((f, i) => {
          const on = open.includes(i);
          return (
            <button
              key={i}
              type="button"
              onClick={() => setOpen((s) => (s.includes(i) ? s : [...s, i]))}
              className={`flex h-16 w-16 items-center justify-center rounded-full text-3xl transition ${
                on ? "bg-rose-500/20" : "bg-white/5 grayscale"
              }`}
            >
              <span className={on ? "inline-block" : "opacity-50"} style={{ animation: on ? "bloom .5s ease both" : undefined }}>
                {on ? f : "🌱"}
              </span>
            </button>
          );
        })}
      </div>
      {all && <p className="font-script text-4xl text-gold">आँगन खिल गया</p>}
      {all && (
        <div className="w-full">
          <SealButton tone={useTone(theme)} onClick={onDone}>
            फूल माँ के चरणों में
          </SealButton>
        </div>
      )}
    </div>
  );
}

const LETTERS = ["I", "L", "O", "V", "E", "Y", "O", "U"];

function SpellTask({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0);
  const [used, setUsed] = useState<number[]>([]);
  const [shake, setShake] = useState(false);
  const order = useMemo(() => {
    const idx = LETTERS.map((_, i) => i);
    for (let i = idx.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [idx[i], idx[j]] = [idx[j], idx[i]];
    }
    return idx;
  }, []);
  const done = step >= LETTERS.length;

  const tap = (i: number) => {
    if (done || used.includes(i)) return;
    if (LETTERS[i] === LETTERS[step]) {
      setUsed((u) => [...u, i]);
      setStep((s) => s + 1);
    } else {
      setShake(true);
      window.setTimeout(() => setShake(false), 380);
    }
  };

  return (
    <div className="flex flex-col items-center gap-5">
      <p className="text-center font-dev text-sm text-cream/75">सही क्रम में छुओ — I LOVE YOU</p>
      <p className={`font-script text-5xl rose-text ${shake ? "animate-heartbeat" : ""}`}>
        {LETTERS.slice(0, step).join(" ") || "…"}
      </p>
      <div className="grid grid-cols-4 gap-3">
        {order.map((i) => {
          const spent = used.includes(i);
          return (
            <button
              key={`${LETTERS[i]}-${i}`}
              type="button"
              disabled={spent}
              onClick={() => tap(i)}
              className={`flex h-14 w-14 items-center justify-center rounded-2xl font-display text-xl transition ${
                spent ? "bg-rose-500/20 text-rose-200/40" : "gold-frame silk-card text-gold"
              }`}
            >
              {LETTERS[i]}
            </button>
          );
        })}
      </div>
      {done && <p className="love-3d text-6xl">I Love You</p>}
      {done && (
        <div className="w-full">
          <SealButton tone="rose" onClick={onDone}>
            दिल ने सुन लिया
          </SealButton>
        </div>
      )}
    </div>
  );
}

function FillTask({ task, theme, onDone }: { task: TaskDef; theme: RoleTheme; onDone: () => void }) {
  const lines = task.fillLines ?? [];
  const [picked, setPicked] = useState<string[]>(() => lines.map(() => ""));
  const allGood = lines.every((l, i) => picked[i] === l.answer);

  const setAt = (i: number, w: string) => {
    setPicked((s) => s.map((x, idx) => (idx === i ? w : x)));
  };

  return (
    <div className="flex flex-col gap-4">
      <p className="text-center font-dev text-sm text-cream/75">{task.hint}</p>
      <div className="space-y-4">
        {lines.map((l, i) => (
          <div key={i} className="rounded-2xl border border-gold/20 bg-white/5 p-3">
            <p className="font-hindi text-[17px] leading-8 text-cream">
              {l.before}
              <span className="mx-1 inline-block min-w-20 border-b border-gold text-center text-gold">
                {picked[i] || "____"}
              </span>
              {l.after}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {(task.fillOptions ?? []).map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => setAt(i, w)}
                  className={`rounded-full px-3 py-1 font-dev text-sm ${
                    picked[i] === w ? "bg-gold text-wine" : "bg-white/10 text-cream"
                  }`}
                >
                  {w}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      {allGood && <p className="text-center font-script text-4xl text-gold">शायरी पूरी हुई</p>}
      <SealButton tone={useTone(theme)} disabled={!allGood} onClick={onDone}>
        मिसरे चन्द्र मोहन तक
      </SealButton>
    </div>
  );
}

function TwinDiyaTask({ onDone }: { onDone: () => void }) {
  const [a, setA] = useState(false);
  const [b, setB] = useState(false);
  const joined = a && b;
  return (
    <div className="flex flex-col items-center gap-6">
      <p className="text-center font-dev text-sm text-cream/75">दो दीये जलाओ — प्रेम एक लौ बने।</p>
      <div className="flex items-end gap-10">
        <button type="button" onClick={() => setA(true)} className="flex flex-col items-center">
          {a && <div className="animate-flicker flame" />}
          <div className="h-12 w-16 rounded-b-[1.6rem] bg-gradient-to-b from-amber-400 to-yellow-950" />
          <span className="mt-2 font-dev text-xs text-cream/60">चन्द्र</span>
        </button>
        <div className={`mb-8 text-3xl transition ${joined ? "scale-125" : "opacity-30"}`}>💞</div>
        <button type="button" onClick={() => setB(true)} className="flex flex-col items-center">
          {b && <div className="animate-flicker flame" />}
          <div className="h-12 w-16 rounded-b-[1.6rem] bg-gradient-to-b from-amber-400 to-yellow-950" />
          <span className="mt-2 font-dev text-xs text-cream/60">हिमाश्री</span>
        </button>
      </div>
      {joined && <p className="font-script text-4xl text-gold">एक लौ, दो जान</p>}
      {joined && (
        <div className="w-full">
          <SealButton tone="rose" onClick={onDone}>
            जोड़ा अमर हो
          </SealButton>
        </div>
      )}
    </div>
  );
}

function PromisesTask({ task, onDone }: { task: TaskDef; onDone: () => void }) {
  const list = task.promises ?? [];
  const [on, setOn] = useState<string[]>([]);
  const all = on.length === list.length;
  return (
    <div className="flex flex-col gap-3">
      <p className="text-center font-dev text-sm text-cream/75">{task.hint}</p>
      {list.map((p) => {
        const active = on.includes(p);
        return (
          <button
            key={p}
            type="button"
            onClick={() => setOn((s) => (s.includes(p) ? s : [...s, p]))}
            className={`rounded-2xl border px-4 py-3 text-left font-dev text-sm leading-6 ${
              active ? "border-rose-400 bg-rose-500/15" : "border-white/10 bg-white/5"
            }`}
          >
            {active ? "💍 " : "○ "}
            {p}
          </button>
        );
      })}
      <SealButton tone="rose" disabled={!all} onClick={onDone}>
        वादे क़ायम
      </SealButton>
    </div>
  );
}

function UnlockTask({ task, onDone }: { task: TaskDef; onDone: () => void }) {
  const [keys, setKeys] = useState<number[]>([]);
  const [word, setWord] = useState("");
  const opened = keys.length >= 3 && word.trim().toUpperCase() === (task.unlockWord ?? "I LOVE YOU");
  const spots = [
    { id: 0, left: "12%", top: "18%" },
    { id: 1, left: "72%", top: "28%" },
    { id: 2, left: "40%", top: "62%" },
  ];
  return (
    <div className="flex flex-col gap-4">
      <p className="text-center font-dev text-sm text-cream/75">{task.hint}</p>
      <div className="relative h-52 overflow-hidden rounded-2xl border border-gold/20 bg-wine/70">
        {spots.map((s) =>
          keys.includes(s.id) ? null : (
            <button
              key={s.id}
              type="button"
              onClick={() => setKeys((k) => [...k, s.id])}
              className="animate-floaty absolute text-3xl"
              style={{ left: s.left, top: s.top }}
            >
              🔑
            </button>
          )
        )}
        <div className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 to-rose-900 text-4xl animate-heartbeat">
          {opened ? "💖" : "🔒"}
        </div>
      </div>
      {keys.length >= 3 && !opened && (
        <input
          value={word}
          onChange={(e) => setWord(e.target.value)}
          placeholder='लिखो — I LOVE YOU'
          className="rounded-full border border-gold/30 bg-white/5 px-5 py-3 text-center font-display tracking-[0.2em] text-gold placeholder:text-cream/30 focus:outline-none"
        />
      )}
      {opened && <p className="text-center font-script text-5xl rose-text">I Love You</p>}
      <SealButton tone="rose" disabled={!opened} onClick={onDone}>
        ताला खुल गया
      </SealButton>
    </div>
  );
}

export function TaskPlay({
  task,
  theme,
  onDone,
}: {
  task: TaskDef;
  theme: RoleTheme;
  onDone: () => void;
}) {
  switch (task.kind) {
    case "diya":
      return <DiyaTask task={task} theme={theme} onDone={onDone} />;
    case "write":
      return <WriteTask task={task} theme={theme} onDone={onDone} />;
    case "hold":
      return <HoldTask theme={theme} onDone={onDone} />;
    case "beads":
      return <BeadsTask task={task} theme={theme} onDone={onDone} />;
    case "cards":
      return <CardsTask task={task} theme={theme} onDone={onDone} />;
    case "collect":
      return <CollectTask task={task} theme={theme} onDone={onDone} />;
    case "choose":
      return <ChooseTask task={task} theme={theme} onDone={onDone} />;
    case "bloom":
      return <BloomTask theme={theme} onDone={onDone} />;
    case "spell":
      return <SpellTask onDone={onDone} />;
    case "fill":
      return <FillTask task={task} theme={theme} onDone={onDone} />;
    case "twinDiya":
      return <TwinDiyaTask onDone={onDone} />;
    case "promises":
      return <PromisesTask task={task} onDone={onDone} />;
    case "unlock":
      return <UnlockTask task={task} onDone={onDone} />;
    default:
      return null;
  }
}
