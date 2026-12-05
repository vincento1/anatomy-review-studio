import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import brain from "@/assets/brain.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Celebrain — revisão de anatomia" },
      { name: "description", content: "Revise questões de neuroanatomia de forma rápida e visual." },
    ],
  }),
  component: Index,
});

type Screen = "home" | "modules" | "maintenance";

function Index() {
  const [screen, setScreen] = useState<Screen>("home");
  const [site, setSite] = useState("");

  return (
    <main className="relative min-h-screen overflow-hidden bg-celebrain text-foreground">
      <div className={`bg-letters ${screen === "home" ? "opacity-100" : "opacity-0"}`} aria-hidden>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="font-display">CELEBRAIN</div>
        ))}
      </div>

      <img src={brain.url} alt="" aria-hidden className={`brain brain-${screen}`} />

      {screen === "home" && (
        <section className="relative z-10 flex min-h-screen flex-col items-center justify-center gap-8 px-4">
          <h1 className="font-display fade-up text-6xl tracking-[0.3em] text-foreground sm:text-8xl" style={{ animationDelay: "1.1s" }}>
            CELEBRAIN
          </h1>
          <button onClick={() => setScreen("modules")} className="btn-start fade-up" style={{ animationDelay: "1.5s" }}>
            iniciar
          </button>
        </section>
      )}

      {screen !== "home" && (
        <button onClick={() => setScreen("home")} className="fade-up absolute left-6 top-6 z-20 rounded-md border border-foreground/40 px-4 py-1 text-lg font-light transition hover:bg-foreground/15">
          ← menu inicial
        </button>
      )}

      {screen === "modules" && (
        <section className="relative z-10 ml-auto flex min-h-screen w-full max-w-2xl flex-col items-center justify-center gap-6 px-6 text-center">
          <h2 className="fade-up text-4xl font-bold sm:text-6xl" style={{ animationDelay: "0.6s" }}>selecione o módulo</h2>
          {["thehumanbrain.com", "radiopaedia.org"].map((s, i) => (
            <button key={s} onClick={() => { setSite(s); setScreen("maintenance"); }} className="btn-module fade-up" style={{ animationDelay: `${0.85 + i * 0.2}s` }}>
              {s}
            </button>
          ))}
          <p className="fade-up max-w-lg text-lg font-light text-foreground/85" style={{ animationDelay: "1.35s" }}>
            o site thehumanbrain é focado na anatomia desenhada, enquanto o radiopaedia busca exames de imagem
          </p>
        </section>
      )}

      {screen === "maintenance" && (
        <section className="relative z-10 flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
          <p className="fade-up text-lg font-light text-foreground/80">{site}</p>
          <h2 className="fade-up text-4xl font-bold sm:text-6xl" style={{ animationDelay: "0.2s" }}>em manutenção</h2>
          <p className="fade-up text-lg font-light text-foreground/80" style={{ animationDelay: "0.4s" }}>as questões chegam em breve 🧠</p>
          <button onClick={() => setScreen("modules")} className="btn-start fade-up" style={{ animationDelay: "0.6s" }}>voltar</button>
        </section>
      )}
    </main>
  );
}
