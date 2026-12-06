import { useState } from "react";
import { AXIAL_QUESTIONS, type NeuroQuestion } from "@/data/questions";

const LETTERS = ["A", "B", "C", "D"] as const;

type CutType = "axial" | "sagittal" | "all" | "occipital" | "coronal";

function getPoolForCut(cut: CutType): NeuroQuestion[] {
  if (cut === "sagittal") return AXIAL_QUESTIONS.filter((q) => q.cut === "sagittal");
  if (cut === "axial") return AXIAL_QUESTIONS.filter((q) => q.cut !== "sagittal");
  return AXIAL_QUESTIONS;
}

function pickRandomQuestions(poolSource: NeuroQuestion[], count: number): NeuroQuestion[] {
  const pool = [...poolSource];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = pool[i];
    const swap = pool[j];
    if (tmp && swap) {
      pool[i] = swap;
      pool[j] = tmp;
    }
  }
  return pool.slice(0, count);
}

export function AxialQuiz({ onBack }: { onBack: () => void }) {
  const [phase, setPhase] = useState<"setup" | "playing" | "finished">("setup");
  const [selectedCut, setSelectedCut] = useState<CutType>("axial");
  const cutPool = getPoolForCut(selectedCut);
  const [countInput, setCountInput] = useState("10");
  const [questions, setQuestions] = useState<NeuroQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [missedIds, setMissedIds] = useState<number[]>([]);

  const startWithQuestions = (pool: NeuroQuestion[], count?: number) => {
    const chosen = count !== undefined ? pickRandomQuestions(pool, count) : [...pool];
    if (count === undefined) {
      for (let i = chosen.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = chosen[i];
        const swap = chosen[j];
        if (tmp && swap) {
          chosen[i] = swap;
          chosen[j] = tmp;
        }
      }
    }
    setQuestions(chosen);
    setIndex(0);
    setSelected(null);
    setScore(0);
    setAnsweredCount(0);
    setMissedIds([]);
    setPhase("playing");
  };

  const startQuiz = () => {
    const parsed = Number.parseInt(countInput, 10);
    const total = Number.isFinite(parsed)
      ? Math.min(cutPool.length, Math.max(1, parsed))
      : Math.min(10, cutPool.length);
    setCountInput(String(total));
    startWithQuestions(cutPool, total);
  };

  if (phase === "setup") {
    return (
      <div
        key="setup"
        style={{ animation: "fadeUp 0.6s cubic-bezier(.16,1,.3,1) both" }}
        className="mx-auto flex w-full max-w-lg flex-col items-center justify-center gap-8 px-6 text-center"
      >
        <div className="flex flex-col gap-1">
          <p className="text-xs font-light tracking-[0.25em] uppercase text-foreground/65">
            configurar simulado
          </p>
          <h2 className="text-4xl font-bold sm:text-5xl">fazer questões</h2>
        </div>

        <div className="flex w-full flex-col items-center gap-7">
          <label className="flex flex-col items-center gap-2">
            <span className="text-sm font-light text-foreground/80">
              quantidade de questões (1 a {cutPool.length})
            </span>
            <input
              type="number"
              min={1}
              max={cutPool.length}
              value={countInput}
              onChange={(e) => setCountInput(e.target.value)}
              className="w-28 border-b border-foreground/45 bg-transparent pb-1 text-center text-3xl font-light text-foreground outline-none transition focus:border-[var(--neon)]"
            />
          </label>

          <div className="flex flex-col items-center gap-3">
            <span className="text-sm font-light text-foreground/80">tipo de corte</span>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {(
                [
                  { id: "axial", label: "axial", available: true },
                  { id: "sagittal", label: "sagital", available: true },
                  { id: "all", label: "todos", available: true },
                  { id: "occipital", label: "occipital", available: false },
                  { id: "coronal", label: "coronal", available: false },
                ] as const
              ).map((cut) => {
                const active = selectedCut === cut.id && cut.available;
                return (
                  <button
                    key={cut.id}
                    type="button"
                    disabled={!cut.available}
                    onClick={() => cut.available && setSelectedCut(cut.id)}
                    className={`rounded-full border px-4 py-1.5 text-sm font-light tracking-wider transition ${
                      active
                        ? "border-[var(--neon)] text-white shadow-[0_0_18px_rgba(232,121,249,0.28)]"
                        : cut.available
                          ? "border-foreground/25 text-foreground/70 hover:border-foreground/55 hover:text-white"
                          : "cursor-not-allowed border-foreground/15 text-foreground/40"
                    }`}
                  >
                    {cut.label}
                    {!cut.available && <span className="ml-1.5 text-[10px] uppercase">· em breve</span>}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 pt-2">
          <button onClick={startQuiz} className="btn-start text-2xl">
            começar
          </button>
          <button
            onClick={onBack}
            className="text-base font-light text-foreground/75 transition hover:text-foreground"
          >
            ← voltar
          </button>
        </div>
      </div>
    );
  }

  const q = questions[index];

  if (phase === "finished" || !q) {
    const missedPool = questions.filter((item) => missedIds.includes(item.id));
    const base = answeredCount > 0 ? answeredCount : questions.length || 1;
    const pct = Math.round((score / base) * 100);
    return (
      <div
        key="finished"
        style={{ animation: "fadeUp 0.6s cubic-bezier(.16,1,.3,1) both" }}
        className="mx-auto flex w-full max-w-xl flex-col items-center justify-center gap-6 px-6 text-center"
      >
        <span className="text-xs font-light tracking-[0.25em] uppercase text-[var(--neon)]">
          simulado encerrado
        </span>
        <h2 className="text-5xl font-bold sm:text-6xl">
          {score} / {answeredCount}
        </h2>
        <p className="text-lg font-light text-foreground/85">
          {answeredCount === 0
            ? "Nenhuma questão respondida."
            : `Você acertou ${pct}% das questões respondidas (${answeredCount} de ${questions.length}).`}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          {missedPool.length > 0 && (
            <button
              onClick={() => startWithQuestions(missedPool)}
              className="rounded-full border border-[var(--neon)] px-6 py-2 text-base font-light tracking-wider text-[var(--neon)] transition hover:bg-[var(--neon)] hover:text-white"
            >
              refazer as que errei ({missedPool.length})
            </button>
          )}
          <button onClick={() => setPhase("setup")} className="btn-start text-2xl">
            novo simulado
          </button>
          <button
            onClick={onBack}
            className="text-lg font-light text-foreground/75 transition hover:text-foreground"
          >
            ← voltar
          </button>
        </div>
      </div>
    );
  }

  const answered = selected !== null;

  const choose = (optIdx: number) => {
    if (answered) return;
    setSelected(optIdx);
    setAnsweredCount((c) => c + 1);
    if (optIdx === q.correctIndex) {
      setScore((s) => s + 1);
    } else {
      setMissedIds((prev) => (prev.includes(q.id) ? prev : [...prev, q.id]));
    }
  };

  const next = () => {
    if (index + 1 >= questions.length) {
      setPhase("finished");
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
  };

  return (
    <div
      key={`playing-${q.id}-${index}`}
      style={{ animation: "fadeUp 0.55s cubic-bezier(.16,1,.3,1) both" }}
      className="mx-auto flex min-h-screen w-full max-w-5xl flex-col justify-center gap-5 px-4 pb-8 pt-16 sm:px-8 lg:h-screen lg:pb-6"
    >
      <div className="flex items-center justify-end gap-5 text-xs font-light tracking-wider text-foreground/75 sm:text-sm">
        <span>
          questão <strong className="text-foreground">{index + 1}</strong> / {questions.length}
        </span>
        <span className="h-3 w-px bg-foreground/25" aria-hidden />
        <span>
          acertos <strong className="text-foreground">{score}</strong>
        </span>
      </div>

      <div className="grid items-center gap-6 lg:grid-cols-[0.88fr_1.12fr]">
        <div className="relative mx-auto w-full max-w-xs overflow-hidden rounded-xl border border-foreground/15 bg-black/20 p-3 backdrop-blur-sm sm:max-w-sm">
          <div className="relative w-full">
            <img
              src={q.image}
              alt="Corte axial do cérebro"
              className="block h-auto w-full select-none"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${q.marker.x}%`, top: `${q.marker.y}%` }}
            >
              <span className="absolute -inset-2.5 animate-ping rounded-full bg-[var(--neon)]/60" />
              <span className="relative block h-4 w-4 rounded-full border-2 border-white bg-[var(--neon)] shadow-[0_0_16px_var(--neon)]" />
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-sm leading-relaxed font-light text-foreground/95 sm:text-base">
            {q.prompt}
          </p>

          <div className="flex flex-col gap-2">
            {q.options.map((opt, i) => {
              const isCorrect = i === q.correctIndex;
              const isSelected = i === selected;

              let stateClasses =
                "border-foreground/20 bg-[var(--brain)]/45 hover:border-[var(--neon)]/70 hover:bg-[var(--module)]/65";
              if (answered) {
                if (isCorrect) {
                  stateClasses =
                    "border-emerald-300 bg-emerald-500/60 text-white font-medium shadow-[0_0_24px_rgba(16,185,129,0.55)]";
                } else if (isSelected) {
                  stateClasses = "border-rose-400 bg-rose-500/35 text-white";
                } else {
                  stateClasses = "border-foreground/10 bg-black/15 opacity-50";
                }
              }

              return (
                <button
                  key={i}
                  onClick={() => choose(i)}
                  disabled={answered}
                  className={`flex items-start gap-3 rounded-lg border px-3.5 py-2.5 text-left text-xs font-light transition sm:text-sm ${stateClasses}`}
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-foreground/30 text-xs font-semibold">
                    {LETTERS[i]}
                  </span>
                  <span className="leading-snug">{opt}</span>
                </button>
              );
            })}
          </div>

          {answered && (
            <div className="mt-1 rounded-lg border border-foreground/20 bg-black/25 p-3 text-xs leading-relaxed font-light text-foreground/90 sm:text-sm">
              {q.explanation}
            </div>
          )}

          <div className="mt-1 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setPhase("finished")}
                className="rounded-md border border-foreground/35 px-3.5 py-1.5 text-xs font-light transition hover:bg-foreground/15 sm:text-sm"
              >
                encerrar
              </button>
              <button
                onClick={() => setPhase("setup")}
                className="rounded-md border border-foreground/25 px-3.5 py-1.5 text-xs font-light text-foreground/80 transition hover:bg-foreground/15 sm:text-sm"
              >
                voltar
              </button>
            </div>

            {answered && (
              <button
                onClick={next}
                className="rounded-md border border-[var(--neon)] bg-[var(--brain)]/70 px-4 py-1.5 text-sm font-light tracking-wider text-[var(--neon)] transition hover:bg-[var(--neon)] hover:text-white"
              >
                {index + 1 >= questions.length ? "ver resultado →" : "próxima questão →"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
