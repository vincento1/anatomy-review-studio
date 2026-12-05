import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type CSSProperties } from "react";
import brain from "@/assets/brain_original.png.asset.json";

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

const EASE = "cubic-bezier(.16,1,.3,1)";

function Reveal({ show, delay, children, className = "" }: { show: boolean; delay: number; children: React.ReactNode; className?: string }) {
  const style: CSSProperties = {
    opacity: show ? 1 : 0,
    transform: show ? "none" : "translateY(30px)",
    filter: show ? "blur(0)" : "blur(8px)",
    transition: `opacity .9s ${EASE} ${show ? delay : 0}s, transform .9s ${EASE} ${show ? delay : 0}s, filter .9s ${EASE} ${show ? delay : 0}s`,
    pointerEvents: show ? "auto" : "none",
  };
  return <div className={className} style={style}>{children}</div>;
}

function Index() {
  const [screen, setScreen] = useState<Screen>("home");
  const [mounted, setMounted] = useState(false);
  const [site, setSite] = useState("");

  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setMounted(true)));
    return () => cancelAnimationFrame(id);
  }, []);

  const brainTransform = !mounted
    ? "translateX(-110%) rotate(-10deg)"
    : screen === "home"
      ? "none"
      : screen === "modules"
        ? "translateX(-38%) scale(1.08)"
        : "scale(.85)";
  const brainOpacity = !mounted ? 0 : screen === "maintenance" ? 0.3 : 1;
  const home = mounted && screen === "home";
  const modules = mounted && screen === "modules";
  const maint = mounted && screen === "maintenance";

  return (
    <main className="relative h-screen overflow-hidden bg-celebrain text-foreground">
      <div className="bg-letters" style={{ opacity: home ? 1 : 0 }} aria-hidden>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="font-display">CELEBRAIN</div>
        ))}
      </div>

      <img
        src={brain.url}
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        style={{
          transform: brainTransform,
          opacity: brainOpacity,
          transition: `transform 1.6s ${EASE}, opacity 1.2s ease`,
        }}
      />

      {screen !== "home" && (
        <Reveal show={mounted} delay={0.8} className="absolute left-6 top-6 z-20">
          <button onClick={() => setScreen("home")} className="rounded-md border border-foreground/40 px-4 py-1 text-lg font-light transition hover:bg-foreground/15">
            ← menu inicial
          </button>
        </Reveal>
      )}

      <section className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-8 px-4" style={{ pointerEvents: home ? "auto" : "none" }}>
        <Reveal show={home} delay={1.2}>
          <h1 className="font-display text-6xl tracking-[0.3em] sm:text-8xl">CELEBRAIN</h1>
        </Reveal>
        <Reveal show={home} delay={1.6}>
          <button onClick={() => setScreen("modules")} className="btn-start">iniciar</button>
        </Reveal>
      </section>

      <section className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-6 px-6 text-center sm:items-end sm:pr-[8vw]" style={{ pointerEvents: modules ? "auto" : "none" }}>
        <Reveal show={modules} delay={0.7}>
          <h2 className="text-4xl font-bold sm:text-6xl">selecione o módulo</h2>
        </Reveal>
        {["thehumanbrain.com", "radiopaedia.org"].map((s, i) => (
          <Reveal key={s} show={modules} delay={0.95 + i * 0.2}>
            <button onClick={() => { setSite(s); setScreen("maintenance"); }} className="btn-module">{s}</button>
          </Reveal>
        ))}
        <Reveal show={modules} delay={1.4}>
          <p className="max-w-lg text-lg font-light text-foreground/85">
            o site thehumanbrain é focado na anatomia desenhada, enquanto o radiopaedia busca exames de imagem
          </p>
        </Reveal>
      </section>

      <section className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-6 px-6 text-center" style={{ pointerEvents: maint ? "auto" : "none" }}>
        <Reveal show={maint} delay={0.3}><p className="text-lg font-light text-foreground/80">{site}</p></Reveal>
        <Reveal show={maint} delay={0.45}><h2 className="text-4xl font-bold sm:text-6xl">em manutenção</h2></Reveal>
        <Reveal show={maint} delay={0.6}><p className="text-lg font-light text-foreground/80">as questões chegam em breve</p></Reveal>
        <Reveal show={maint} delay={0.75}>
          <button onClick={() => setScreen("modules")} className="btn-start">voltar</button>
        </Reveal>
      </section>
    </main>
  );
}
