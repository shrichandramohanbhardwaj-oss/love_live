import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Atmosphere } from "./components/Atmosphere";
import { Finale } from "./components/Finale";
import { Journey } from "./components/Journey";
import { LoveFab } from "./components/LoveRain";
import { Splash, Welcome } from "./components/Welcome";
import { maaTheme, wifeTheme, type Role } from "./data/content";

type Phase = "splash" | "welcome" | "journey" | "finale";

export default function App() {
  const [phase, setPhase] = useState<Phase>("splash");
  const [role, setRole] = useState<Role | null>(null);
  const [trip, setTrip] = useState(0);
  const theme = role === "wife" ? wifeTheme : maaTheme;

  return (
    <div className="relative min-h-dvh bg-wine text-cream touch-manipulation">
      <Atmosphere />
      {phase !== "splash" && <LoveFab />}
      <AnimatePresence mode="wait">
        {phase === "splash" && <Splash key="splash" onDone={() => setPhase("welcome")} />}
        {phase === "welcome" && (
          <Welcome
            key="welcome"
            onPick={(r) => {
              setRole(r);
              setPhase("journey");
            }}
          />
        )}
        {phase === "journey" && role && (
          <Journey
            key={`journey-${role}-${trip}`}
            theme={theme}
            onBack={() => {
              setPhase("welcome");
              setRole(null);
            }}
            onFinale={() => setPhase("finale")}
          />
        )}
        {phase === "finale" && role && (
          <Finale
            key={`finale-${role}`}
            theme={theme}
            onAgain={() => {
              setTrip((n) => n + 1);
              setPhase("journey");
            }}
            onHome={() => {
              setRole(null);
              setPhase("welcome");
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
