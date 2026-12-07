import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type CSSProperties } from "react";
import { AxialQuiz } from "@/components/AxialQuiz";
import { IdentifyStructures } from "@/components/IdentifyStructures";
import { CisternsViewer } from "@/components/CisternsViewer";
import { VenousSinusesViewer } from "@/components/VenousSinusesViewer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CeleBrain" },
      { name: "description", content: "Revise questões de neuroanatomia de forma rápida e visual." },
    ],
  }),
  component: Index,
});

type Screen =
  | "home"
  | "modules"
  | "humanChoice"
  | "quiz"
  | "identify"
  | "radioChoice"
  | "radioTopics"
  | "cisterns"
  | "venousSinuses"
  | "maintenance";

const EASE = "cubic-bezier(.16,1,.3,1)";

function Reveal({
  show,
  delay,
  children,
  className = "",
}: {
  show: boolean;
  delay: number;
  children: React.ReactNode;
  className?: string;
}) {
  const duration = show ? 0.75 : 0.3;
  const activeDelay = show ? delay : 0;
  const timing = show ? EASE : "ease-out";
  const style: CSSProperties = {
    opacity: show ? 1 : 0,
    transform: show ? "translateY(0)" : "translateY(20px)",
    filter: show ? "blur(0px)" : "blur(6px)",
    transition: `opacity ${duration}s ${timing} ${activeDelay}s, transform ${duration}s ${timing} ${activeDelay}s, filter ${duration}s ${timing} ${activeDelay}s`,
    pointerEvents: show ? "auto" : "none",
  };
  return (
    <div className={className} style={style} aria-hidden={!show}>
      {children}
    </div>
  );
}

function buildBrainMasks(src: string): Promise<{ full: string; small: string } | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const w = img.naturalWidth;
      const h = img.naturalHeight;
      if (!w || !h) {
        resolve(null);
        return;
      }

      const solidCanvas = document.createElement("canvas");
      solidCanvas.width = w;
      solidCanvas.height = h;
      const ctx = solidCanvas.getContext("2d");
      if (!ctx) {
        resolve(null);
        return;
      }

      // Dilate radially so internal sulci gaps become solid inside the mask silhouette.
      ctx.drawImage(img, 0, 0);
      for (const radius of [5, 10]) {
        const steps = 12;
        for (let i = 0; i < steps; i++) {
          const angle = (i * Math.PI * 2) / steps;
          ctx.drawImage(img, Math.cos(angle) * radius, Math.sin(angle) * radius);
        }
      }
      ctx.globalCompositeOperation = "source-in";
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, w, h);

      const full = solidCanvas.toDataURL("image/png");

      const smallCanvas = document.createElement("canvas");
      smallCanvas.width = w;
      smallCanvas.height = h;
      const sctx = smallCanvas.getContext("2d");
      if (!sctx) {
        resolve({ full, small: full });
        return;
      }
      const scale = 0.85;
      const offsetX = (w * (1 - scale)) / 2;
      const offsetY = (h * (1 - scale)) / 2;
      sctx.drawImage(solidCanvas, offsetX, offsetY, w * scale, h * scale);

      resolve({ full, small: smallCanvas.toDataURL("image/png") });
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function Index() {
  const [screen, setScreen] = useState<Screen>("home");
  const [mounted, setMounted] = useState(false);
  const [hasNavigated, setHasNavigated] = useState(false);
  const [site, setSite] = useState("");
  const [returnTo, setReturnTo] = useState<Screen>("modules");
  const [brainMasks, setBrainMasks] = useState<{ full: string; small: string } | null>(null);
  const [maskVariant, setMaskVariant] = useState<"full" | "small">("full");

  useEffect(() => {
    let cancelled = false;
    let innerId = 0;
    const outerId = requestAnimationFrame(() => {
      innerId = requestAnimationFrame(() => setMounted(true));
    });
    void buildBrainMasks("/brain.png").then((masks) => {
      if (!cancelled && masks) setBrainMasks(masks);
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(outerId);
      cancelAnimationFrame(innerId);
    };
  }, []);

  const goTo = (next: Screen) => {
    setHasNavigated(true);
    if (next === "home") setMaskVariant("full");
    if (next === "maintenance") setMaskVariant("small");
    setScreen(next);
  };

  const brainTransform = !mounted
    ? "translateX(-110%) scale(1) rotate(-10deg)"
    : screen === "home"
      ? "translateX(0%) scale(1) rotate(0deg)"
      : screen === "modules" ||
          screen === "humanChoice" ||
          screen === "radioChoice" ||
          screen === "radioTopics"
        ? "translateX(-38%) scale(1.08) rotate(0deg)"
        : "translateX(0%) scale(0.85) rotate(0deg)";
  const brainOpacity = !mounted
    ? 0
    : screen === "quiz" || screen === "identify" || screen === "cisterns" || screen === "venousSinuses"
      ? 0.08
      : screen === "maintenance"
        ? 0.25
        : 0.3;
  const home = mounted && screen === "home";
  const modules = mounted && screen === "modules";
  const humanChoice = mounted && screen === "humanChoice";
  const quiz = mounted && screen === "quiz";
  const identify = mounted && screen === "identify";
  const radioChoice = mounted && screen === "radioChoice";
  const radioTopics = mounted && screen === "radioTopics";
  const cisterns = mounted && screen === "cisterns";
  const venousSinuses = mounted && screen === "venousSinuses";
  const maint = mounted && screen === "maintenance";
  const homeBaseDelay = hasNavigated ? 0.35 : 0.75;
  const showLetters = home || maint;
  const activeMask = maskVariant === "small" ? brainMasks?.small : brainMasks?.full;

  const maskStyle: CSSProperties = activeMask
    ? {
        WebkitMaskImage: `url(${activeMask}), linear-gradient(#fff, #fff)`,
        WebkitMaskSize: "contain, 100% 100%",
        WebkitMaskPosition: "center, center",
        WebkitMaskRepeat: "no-repeat, no-repeat",
        WebkitMaskComposite: "xor",
        maskImage: `url(${activeMask}), linear-gradient(#fff, #fff)`,
        maskSize: "contain, 100% 100%",
        maskPosition: "center, center",
        maskRepeat: "no-repeat, no-repeat",
        maskComposite: "exclude",
      }
    : {
        WebkitMaskImage: "none",
        maskImage: "none",
      };

  return (
    <main className="relative h-screen overflow-hidden bg-celebrain text-foreground">
      <div
        className="bg-letters"
        style={{
          opacity: showLetters ? 1 : 0,
          transition: showLetters ? "opacity 0.9s ease 0.35s" : "opacity 0.35s ease",
          ...maskStyle,
        }}
        aria-hidden
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="font-display">CELEBRAIN</div>
        ))}
      </div>

      <img
        src="/brain.png"
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full object-contain"
        style={{
          transform: brainTransform,
          opacity: brainOpacity,
          filter: "blur(0.4px) contrast(1.04)",
          willChange: "transform, opacity",
          transition: `transform 1.3s ${EASE}, opacity 0.9s ease`,
        }}
      />

      <Reveal show={mounted && screen !== "home"} delay={0.35} className="absolute left-4 top-4 z-20 sm:left-6 sm:top-6">
        <button onClick={() => goTo("home")} className="rounded-md border border-foreground/40 px-3 py-1 text-sm font-light transition hover:bg-foreground/15 sm:px-4 sm:text-lg">
          ← menu inicial
        </button>
      </Reveal>

      <section className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-6 px-4 sm:gap-8" style={{ pointerEvents: home ? "auto" : "none" }}>
        <Reveal show={home} delay={homeBaseDelay}>
          <h1 className="font-display text-5xl tracking-[0.2em] sm:text-7xl md:text-8xl md:tracking-[0.3em]">CELEBRAIN</h1>
        </Reveal>
        <Reveal show={home} delay={homeBaseDelay + 0.22}>
          <button onClick={() => goTo("modules")} className="btn-start">iniciar</button>
        </Reveal>
      </section>

      <section className="absolute inset-0 z-10 flex flex-col items-end justify-center gap-6 pl-6 pr-[6vw] text-right sm:pr-[8vw]" style={{ pointerEvents: modules ? "auto" : "none" }}>
        <Reveal show={modules} delay={0.35}>
          <h2 className="text-4xl font-bold sm:text-6xl">selecione o módulo</h2>
        </Reveal>
        <Reveal show={modules} delay={0.48}>
          <button onClick={() => goTo("humanChoice")} className="btn-module">
            thehumanbrain.com
          </button>
        </Reveal>
        <Reveal show={modules} delay={0.6}>
          <button onClick={() => goTo("radioChoice")} className="btn-module">
            radiopaedia.org
          </button>
        </Reveal>
        <Reveal show={modules} delay={0.75}>
          <p className="max-w-lg text-lg font-light text-foreground/85">
            o site thehumanbrain é focado na anatomia desenhada, enquanto o radiopaedia busca exames de imagem
          </p>
        </Reveal>
      </section>

      <section className="absolute inset-0 z-10 flex flex-col items-end justify-center gap-6 pl-6 pr-[6vw] text-right sm:pr-[8vw]" style={{ pointerEvents: humanChoice ? "auto" : "none" }}>
        <Reveal show={humanChoice} delay={0.35}>
          <p className="text-sm font-light tracking-widest uppercase text-foreground/70">thehumanbrain.com</p>
          <h2 className="text-4xl font-bold sm:text-6xl">escolha o modo</h2>
        </Reveal>
        <Reveal show={humanChoice} delay={0.48}>
          <button onClick={() => goTo("quiz")} className="btn-module">
            fazer questões
          </button>
        </Reveal>
        <Reveal show={humanChoice} delay={0.6}>
          <button onClick={() => goTo("identify")} className="btn-module">
            identificar estruturas
          </button>
        </Reveal>
        <Reveal show={humanChoice} delay={0.75}>
          <button
            onClick={() => goTo("modules")}
            className="rounded-md border border-foreground/40 px-4 py-1 text-base font-light transition hover:bg-foreground/15"
          >
            ← voltar aos módulos
          </button>
        </Reveal>
      </section>

      <section className="absolute inset-0 z-10 flex items-center justify-center overflow-y-auto" style={{ pointerEvents: quiz ? "auto" : "none" }}>
        <Reveal show={quiz} delay={0.35} className="w-full">
          <AxialQuiz onBack={() => goTo("humanChoice")} />
        </Reveal>
      </section>

      <section className="absolute inset-0 z-10 flex items-center justify-center overflow-y-auto" style={{ pointerEvents: identify ? "auto" : "none" }}>
        <Reveal show={identify} delay={0.35} className="w-full">
          <IdentifyStructures onBack={() => goTo("humanChoice")} />
        </Reveal>
      </section>

      <section className="absolute inset-0 z-10 flex flex-col items-end justify-center gap-6 pl-6 pr-[6vw] text-right sm:pr-[8vw]" style={{ pointerEvents: radioChoice ? "auto" : "none" }}>
        <Reveal show={radioChoice} delay={0.35}>
          <p className="text-sm font-light tracking-widest uppercase text-foreground/70">radiopaedia.org</p>
          <h2 className="text-4xl font-bold sm:text-6xl">escolha o modo</h2>
        </Reveal>
        <Reveal show={radioChoice} delay={0.48}>
          <button onClick={() => goTo("radioTopics")} className="btn-module">
            identificação de estruturas
          </button>
        </Reveal>
        <Reveal show={radioChoice} delay={0.65}>
          <button
            onClick={() => goTo("modules")}
            className="rounded-md border border-foreground/40 px-4 py-1 text-base font-light transition hover:bg-foreground/15"
          >
            ← voltar aos módulos
          </button>
        </Reveal>
      </section>

      <section className="absolute inset-0 z-10 flex flex-col items-end justify-center gap-6 pl-6 pr-[6vw] text-right sm:pr-[8vw]" style={{ pointerEvents: radioTopics ? "auto" : "none" }}>
        <Reveal show={radioTopics} delay={0.35}>
          <p className="text-sm font-light tracking-widest uppercase text-foreground/70">identificação de estruturas</p>
          <h2 className="text-4xl font-bold sm:text-6xl">selecione o tema</h2>
        </Reveal>
        <Reveal show={radioTopics} delay={0.48}>
          <button
            onClick={() => goTo("venousSinuses")}
            className="btn-module"
          >
            seios venosos
          </button>
        </Reveal>
        <Reveal show={radioTopics} delay={0.6}>
          <button onClick={() => goTo("cisterns")} className="btn-module">
            cisternas subaracnoideas
          </button>
        </Reveal>
        <Reveal show={radioTopics} delay={0.75}>
          <button
            onClick={() => goTo("radioChoice")}
            className="rounded-md border border-foreground/40 px-4 py-1 text-base font-light transition hover:bg-foreground/15"
          >
            ← voltar
          </button>
        </Reveal>
      </section>

      <section className="absolute inset-0 z-10 flex items-start justify-center overflow-y-auto lg:items-center" style={{ pointerEvents: cisterns ? "auto" : "none" }}>
        <Reveal show={cisterns} delay={0.35} className="w-full">
          {cisterns && <CisternsViewer onBack={() => goTo("radioTopics")} />}
        </Reveal>
      </section>

      <section className="absolute inset-0 z-10 flex items-start justify-center overflow-y-auto lg:items-center" style={{ pointerEvents: venousSinuses ? "auto" : "none" }}>
        <Reveal show={venousSinuses} delay={0.35} className="w-full">
          {venousSinuses && <VenousSinusesViewer onBack={() => goTo("radioTopics")} />}
        </Reveal>
      </section>

      <section className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-6 px-6 text-center" style={{ pointerEvents: maint ? "auto" : "none" }}>
        <Reveal show={maint} delay={0.3}><p className="text-lg font-light text-foreground/80">{site}</p></Reveal>
        <Reveal show={maint} delay={0.4}><h2 className="text-4xl font-bold sm:text-6xl">em manutenção</h2></Reveal>
        <Reveal show={maint} delay={0.5}><p className="text-lg font-light text-foreground/80">as questões chegam em breve</p></Reveal>
        <Reveal show={maint} delay={0.62}>
          <button onClick={() => goTo(returnTo)} className="btn-start">voltar</button>
        </Reveal>
      </section>
    </main>
  );
}
