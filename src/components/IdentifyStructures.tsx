import { useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { Check, ChevronDown, ChevronUp } from "lucide-react";
import {
  AXIAL_STRUCTURES,
  ROTEIROS,
  SAGITTAL_STRUCTURES,
  getRoteiroStructureNote,
  getStructureConceptKey,
  getStructuresForTopics,
  type AxialSliceLevel,
  type RoteiroTopicId,
  type StructureItem,
} from "@/data/structures";

type VisualStyle = "human" | "drawn";
type StudyMode = "cuts" | "roteiros";
type CutType = "axial" | "sagittal";
type AxialLevel = AxialSliceLevel | "all";

function TopDownBrainSvg({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 120 140" className={className} fill="none" aria-hidden="true">
      <defs>
        <mask id="topdown-brain-mask">
          <rect width="120" height="140" fill="black" />
          <path
            d="M57 14 C44 14 33 22 28 34 C22 46 21 62 23 78 C25 96 31 114 43 122 C50 126 57 125 57 118 L57 14 Z"
            fill="white"
          />
          <path
            d="M63 14 C76 14 87 22 92 34 C98 46 99 62 97 78 C95 96 89 114 77 122 C70 126 63 125 63 118 L63 14 Z"
            fill="white"
          />
          {/* Negative-space sulci */}
          <path
            d="M32 36 C39 42 46 39 53 46 M26 58 C35 64 43 59 52 66 M29 82 C38 86 46 82 53 89 M38 104 C44 106 49 104 54 109"
            stroke="black"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M88 36 C81 42 74 39 67 46 M94 58 C85 64 77 59 68 66 M91 82 C82 86 74 82 67 89 M82 104 C76 106 71 104 66 109"
            stroke="black"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </mask>
      </defs>
      <rect
        width="120"
        height="140"
        fill="#25007d"
        mask="url(#topdown-brain-mask)"
      />
    </svg>
  );
}

const SLICE_BANDS: Array<{ level: AxialSliceLevel; top: string; label: string }> = [
  { level: 0, top: "20%", label: "1" },
  { level: 1, top: "34%", label: "2" },
  { level: 2, top: "48%", label: "3" },
  { level: 3, top: "62%", label: "4" },
];

const SAGITTAL_BANDS: Array<{ level: 0 | 1 | 2; left: string; label: string }> = [
  { level: 0, left: "21%", label: "1" },
  { level: 1, left: "32%", label: "2" },
  { level: 2, left: "43%", label: "3" },
];

function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function compactText(value: string): string {
  return normalizeText(value).replace(/\s+/g, "");
}

function editDistanceAtMostOne(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++;
      j++;
    } else {
      edits++;
      if (edits > 1) return false;
      if (a.length > b.length) i++;
      else if (b.length > a.length) j++;
      else {
        i++;
        j++;
      }
    }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}

function isAcceptedAnswer(input: string, acceptedList: string[]): boolean {
  const normInput = normalizeText(input);
  const compInput = compactText(input);
  if (!compInput) return false;

  return acceptedList.some((accepted) => {
    const normAcc = normalizeText(accepted);
    const compAcc = compactText(accepted);
    if (normInput === normAcc || compInput === compAcc) return true;
    if (compAcc.length >= 7 && editDistanceAtMostOne(compInput, compAcc)) return true;
    return false;
  });
}

// Canonical readable phrases for unambiguous ghost autocomplete (mapped by structure concept key)
const CANONICAL_HINTS: Array<{ concept: string; phrases: string[] }> = [
  { concept: "hcd", phrases: ["cabeça do núcleo caudado", "núcleo caudado", "caudado"] },
  { concept: "th", phrases: ["tálamo"] },
  { concept: "cg", phrases: ["giro do cíngulo", "córtex cingulado", "cíngulo anterior", "cíngulo", "cingulado"] },
  { concept: "ins", phrases: ["ínsula", "córtex insular", "lobo da ínsula"] },
  { concept: "cpfdl", phrases: ["córtex pré-frontal dorsolateral", "córtex dorsolateral", "dorsolateral", "giro frontal médio"] },
  { concept: "sfg", phrases: ["giro frontal superior", "frontal superior"] },
  { concept: "prg", phrases: ["giro pré-central", "pré-central"] },
  { concept: "pog", phrases: ["giro pós-central", "pós-central"] },
  { concept: "smg", phrases: ["giro supramarginal", "supramarginal"] },
  { concept: "ang", phrases: ["giro angular", "angular"] },
  { concept: "spl", phrases: ["lóbulo parietal superior", "parietal superior"] },
  { concept: "stg", phrases: ["giro temporal superior", "temporal superior"] },
  { concept: "itg", phrases: ["giro temporal inferior", "temporal inferior"] },
  { concept: "gcc", phrases: ["joelho do corpo caloso", "corpo caloso"] },
  { concept: "flv", phrases: ["corno frontal do ventrículo lateral", "corno frontal", "corno anterior"] },
  { concept: "olv", phrases: ["corno occipital do ventrículo lateral", "corno occipital", "corno posterior"] },
  { concept: "vl", phrases: ["ventrículo lateral"] },
  { concept: "3v", phrases: ["terceiro ventrículo"] },
  { concept: "aq", phrases: ["aqueduto cerebral", "aqueduto de sylvius", "aqueduto"] },
  { concept: "hi", phrases: ["hipocampo", "formação hipocampal"] },
  { concept: "ent", phrases: ["córtex entorrinal", "entorrinal"] },
  { concept: "cof", phrases: ["córtex orbitofrontal", "orbitofrontal", "giros orbitais", "parte orbital"] },
  { concept: "cpfvm", phrases: ["córtex pré-frontal ventromedial", "córtex ventromedial", "ventromedial"] },
  { concept: "hy", phrases: ["hipotálamo"] },
  { concept: "sn", phrases: ["substância negra"] },
  { concept: "mb", phrases: ["corpos mamilares", "corpo mamilar"] },
  { concept: "cp", phrases: ["pedúnculo cerebral"] },
  { concept: "pu", phrases: ["putâmen"] },
  { concept: "gp", phrases: ["globo pálido", "pálido"] },
  { concept: "phg", phrases: ["giro para-hipocampal", "para-hipocampal"] },
  { concept: "ifg", phrases: ["giro frontal inferior", "frontal inferior"] },
  { concept: "ttg", phrases: ["giro temporal transverso", "giro de heschl", "heschl"] },
  { concept: "pte", phrases: ["plano temporal"] },
  { concept: "mtg", phrases: ["giro temporal médio", "temporal médio"] },
  { concept: "fug", phrases: ["giro fusiforme", "fusiforme"] },
  { concept: "ocg", phrases: ["giros occipitais", "córtex occipital"] },
  { concept: "amg", phrases: ["amígdala", "complexo amigdaloide"] },
  { concept: "cb", phrases: ["cerebelo", "hemisfério cerebelar"] },
  { concept: "trlv", phrases: ["trígono do ventrículo lateral", "trígono"] },
];

function getUniqueGhostSuggestion(rawInput: string): { full: string; remainder: string } | null {
  const compInput = compactText(rawInput);
  if (compInput.length < 3) return null;

  const matchedConcepts: Array<{ concept: string; phrase: string }> = [];

  for (const entry of CANONICAL_HINTS) {
    const matchingPhrase = entry.phrases.find((p) => compactText(p).startsWith(compInput));
    if (matchingPhrase) {
      matchedConcepts.push({ concept: entry.concept, phrase: matchingPhrase });
    }
  }

  // Only suggest when there is zero ambiguity (exactly 1 structure concept matches)
  if (matchedConcepts.length !== 1) return null;
  const match = matchedConcepts[0];
  if (!match) return null;

  const compPhrase = compactText(match.phrase);
  if (compInput.length >= compPhrase.length) return null;

  // Map compact index back to character position in the readable phrase
  let seen = 0;
  let cutIdx = match.phrase.length;
  for (let i = 0; i < match.phrase.length; i++) {
    const ch = match.phrase[i] ?? "";
    if (compactText(ch).length > 0) {
      seen++;
      if (seen === compInput.length) {
        cutIdx = i + 1;
        break;
      }
    }
  }

  const remainder = match.phrase.slice(cutIdx);
  if (!remainder) return null;
  return { full: match.phrase, remainder };
}

function getPoolForLevel(cut: CutType, level: AxialLevel): StructureItem[] {
  const source = cut === "sagittal" ? SAGITTAL_STRUCTURES : AXIAL_STRUCTURES;
  if (level !== "all") {
    return source.filter((s) => s.level === level);
  }
  const seen = new Set<string>();
  return source.filter((s) => {
    const key = getStructureConceptKey(s.id);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function shuffle<T>(list: T[]): T[] {
  const pool = [...list];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = pool[i];
    const swap = pool[j];
    if (tmp && swap) {
      pool[i] = swap;
      pool[j] = tmp;
    }
  }
  return pool;
}

export function IdentifyStructures({ onBack }: { onBack: () => void }) {
  const [phase, setPhase] = useState<"setup" | "playing" | "finished">("setup");
  const [studyMode, setStudyMode] = useState<StudyMode>("cuts");
  const [selectedCut, setSelectedCut] = useState<CutType>("axial");
  const [axialLevel, setAxialLevel] = useState<AxialLevel>(1);
  const [selectedRoteiroId, setSelectedRoteiroId] = useState<string>(ROTEIROS[0]?.id ?? "r1");
  const [selectedTopics, setSelectedTopics] = useState<RoteiroTopicId[]>(
    ROTEIROS[0]?.topics.map((t) => t.id) ?? ["tag", "toc"],
  );
  const levelPool = useMemo(
    () =>
      studyMode === "cuts"
        ? getPoolForLevel(selectedCut, axialLevel)
        : getStructuresForTopics(selectedTopics),
    [studyMode, selectedCut, axialLevel, selectedTopics],
  );
  const [countInput, setCountInput] = useState(String(levelPool.length));
  const [visualStyle, setVisualStyle] = useState<VisualStyle>("human");
  const [items, setItems] = useState<StructureItem[]>([]);
  const [index, setIndex] = useState(0);
  const [answerInput, setAnswerInput] = useState("");
  const [status, setStatus] = useState<"idle" | "wrong" | "correct" | "revealed">("idle");
  const [hasMissedCurrent, setHasMissedCurrent] = useState(false);
  const [missedIds, setMissedIds] = useState<string[]>([]);
  const [shakeKey, setShakeKey] = useState(0);
  const [score, setScore] = useState(0);
  const [attempted, setAttempted] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (phase === "playing" && status !== "correct") {
      inputRef.current?.focus();
    }
  }, [phase, index, status]);

  const switchStudyMode = (nextMode: StudyMode) => {
    setStudyMode(nextMode);
    const nextPool =
      nextMode === "cuts"
        ? getPoolForLevel(selectedCut, axialLevel)
        : getStructuresForTopics(selectedTopics);
    setCountInput(String(nextPool.length));
  };

  const selectRoteiro = (roteiroId: string) => {
    setSelectedRoteiroId(roteiroId);
    const found = ROTEIROS.find((r) => r.id === roteiroId);
    const nextTopics = found ? found.topics.map((t) => t.id) : [];
    setSelectedTopics(nextTopics);
    setCountInput(String(getStructuresForTopics(nextTopics).length));
  };

  const toggleTopic = (topicId: RoteiroTopicId) => {
    const activeRoteiro = ROTEIROS.find((r) => r.id === selectedRoteiroId);
    if (!activeRoteiro) return;
    if (activeRoteiro.topics.length === 1) return;

    const exists = selectedTopics.includes(topicId);
    const nextTopics = exists
      ? selectedTopics.filter((t) => t !== topicId)
      : [...selectedTopics, topicId];
    if (nextTopics.length === 0) return;
    setSelectedTopics(nextTopics);
    setCountInput(String(getStructuresForTopics(nextTopics).length));
  };

  const selectAllTopicsOfRoteiro = () => {
    const activeRoteiro = ROTEIROS.find((r) => r.id === selectedRoteiroId);
    if (!activeRoteiro) return;
    const allTopics = activeRoteiro.topics.map((t) => t.id);
    setSelectedTopics(allTopics);
    setCountInput(String(getStructuresForTopics(allTopics).length));
  };

  const selectCut = (nextCut: CutType) => {
    setSelectedCut(nextCut);
    const nextLevel: AxialLevel = nextCut === "sagittal" && axialLevel === 3 ? 2 : axialLevel;
    setAxialLevel(nextLevel);
    const nextPool = getPoolForLevel(nextCut, nextLevel);
    setCountInput(String(nextPool.length));
  };

  const selectLevel = (next: AxialLevel) => {
    setAxialLevel(next);
    const nextPool = getPoolForLevel(selectedCut, next);
    setCountInput(String(nextPool.length));
  };

  const startWithPool = (pool: StructureItem[], count?: number) => {
    const chosen = count !== undefined ? shuffle(pool).slice(0, count) : shuffle(pool);
    setItems(chosen);
    setIndex(0);
    setAnswerInput("");
    setStatus("idle");
    setHasMissedCurrent(false);
    setMissedIds([]);
    setScore(0);
    setAttempted(0);
    setPhase("playing");
  };

  const startSession = () => {
    const parsed = Number.parseInt(countInput, 10);
    const total = Number.isFinite(parsed)
      ? Math.min(levelPool.length, Math.max(1, parsed))
      : levelPool.length;
    setCountInput(String(total));
    startWithPool(levelPool, total);
  };

  const recordMissed = (id: string) => {
    setMissedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const advance = (currentId: string, markAsMissed: boolean) => {
    if (markAsMissed) recordMissed(currentId);
    setAttempted((a) => a + 1);
    if (index + 1 >= items.length) {
      setPhase("finished");
      return;
    }
    setIndex((i) => i + 1);
    setAnswerInput("");
    setStatus("idle");
    setHasMissedCurrent(false);
  };

  const stepSlice = (dir: -1 | 1) => {
    const maxLevel = selectedCut === "sagittal" ? 2 : 3;
    if (axialLevel === "all") {
      selectLevel(dir === -1 ? 0 : maxLevel);
      return;
    }
    const next = Math.min(maxLevel, Math.max(0, axialLevel + dir)) as AxialSliceLevel;
    selectLevel(next);
  };

  if (phase === "setup") {
    const activeBands = selectedCut === "sagittal" ? SAGITTAL_BANDS : SLICE_BANDS;
    const maxLevel = selectedCut === "sagittal" ? 2 : 3;
    const activeRoteiro = ROTEIROS.find((r) => r.id === selectedRoteiroId) ?? ROTEIROS[0];
    const allRoteiroTopicsSelected =
      !!activeRoteiro && activeRoteiro.topics.every((t) => selectedTopics.includes(t.id));

    return (
      <div
        key="id-setup"
        style={{ animation: "fadeUp 0.6s cubic-bezier(.16,1,.3,1) both" }}
        className="mx-auto flex w-full max-w-lg flex-col items-center justify-center gap-5 px-6 py-8 text-center"
      >
        <h2 className="text-4xl font-bold sm:text-5xl">identificar estruturas</h2>

        {/* Top mode tabs: por cortes vs por roteiros */}
        <div className="inline-flex items-center gap-1 rounded-full border border-foreground/15 p-1">
          {(
            [
              { id: "cuts", label: "por cortes" },
              { id: "roteiros", label: "por roteiros" },
            ] as const
          ).map((tab) => {
            const active = studyMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => switchStudyMode(tab.id)}
                className={`rounded-full px-4 py-1 text-xs font-light tracking-wider transition ${
                  active
                    ? "bg-[var(--neon)]/20 text-white shadow-[0_0_12px_rgba(232,121,249,0.28)]"
                    : "text-foreground/60 hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {studyMode === "cuts" ? (
          <>
            {/* Minimalist cut selector */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {(
                [
                  { id: "axial", label: "axial", ready: true },
                  { id: "sagittal", label: "sagital", ready: true },
                  { id: "occipital", label: "occipital · em breve", ready: false },
                  { id: "coronal", label: "coronal · em breve", ready: false },
                ] as const
              ).map((c) => {
                const active = selectedCut === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    disabled={!c.ready}
                    onClick={() => c.ready && selectCut(c.id as CutType)}
                    className={`rounded-full border px-3 py-1 text-xs font-light tracking-wider transition ${
                      !c.ready
                        ? "cursor-not-allowed border-foreground/10 text-foreground/30"
                        : active
                          ? "border-[var(--neon)] text-white shadow-[0_0_14px_rgba(232,121,249,0.28)]"
                          : "border-foreground/20 text-foreground/60 hover:text-foreground"
                    }`}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col items-center gap-2">
              {selectedCut === "axial" ? (
                <>
                  <button
                    type="button"
                    onClick={() => stepSlice(-1)}
                    disabled={axialLevel === 0}
                    aria-label="Subir nível do corte axial"
                    className={`p-1 transition ${
                      axialLevel === 0
                        ? "text-foreground/20"
                        : "text-foreground/80 hover:scale-110 hover:text-[var(--neon)]"
                    }`}
                  >
                    <ChevronUp className="h-6 w-6" />
                  </button>

                  <div className="relative h-28 w-44 select-none overflow-hidden">
                    <img
                      src="/brain.png"
                      alt="Nível do corte axial"
                      className="h-full w-full object-contain opacity-45 brightness-150 saturate-50"
                    />
                    {SLICE_BANDS.map((band) => {
                      const active = axialLevel === band.level || axialLevel === "all";
                      return (
                        <div
                          key={band.level}
                          onClick={() => selectLevel(band.level)}
                          style={{ top: band.top }}
                          className={`absolute left-4 right-4 h-[11%] cursor-pointer transition-all duration-300 ${
                            active
                              ? "border-y border-[var(--neon)] bg-[var(--neon)]/40 shadow-[0_0_14px_var(--neon)]"
                              : "border-y border-foreground/15 bg-white/5 hover:bg-white/15"
                          }`}
                        />
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => stepSlice(1)}
                    disabled={axialLevel === maxLevel}
                    aria-label="Descer nível do corte axial"
                    className={`p-1 transition ${
                      axialLevel === maxLevel
                        ? "text-foreground/20"
                        : "text-foreground/80 hover:scale-110 hover:text-[var(--neon)]"
                    }`}
                  >
                    <ChevronDown className="h-6 w-6" />
                  </button>
                </>
              ) : (
                <div className="relative h-28 w-28 select-none overflow-hidden">
                  <TopDownBrainSvg className="h-full w-full opacity-45 brightness-150 saturate-50" />
                  {SAGITTAL_BANDS.map((band) => {
                    const active = axialLevel === band.level || axialLevel === "all";
                    return (
                      <div
                        key={band.level}
                        onClick={() => selectLevel(band.level)}
                        style={{ left: band.left }}
                        className={`absolute bottom-3 top-3 w-[8%] cursor-pointer transition-all duration-300 ${
                          active
                            ? "border-x border-[var(--neon)] bg-[var(--neon)]/40 shadow-[0_0_14px_var(--neon)]"
                            : "border-x border-foreground/15 bg-white/5 hover:bg-white/15"
                        }`}
                      />
                    );
                  })}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                {activeBands.map((band) => {
                  const active = axialLevel === band.level;
                  return (
                    <button
                      key={band.level}
                      type="button"
                      onClick={() => selectLevel(band.level)}
                      className={`rounded-full border px-3 py-1 text-xs font-light tracking-wider transition ${
                        active
                          ? "border-[var(--neon)] text-white shadow-[0_0_14px_rgba(232,121,249,0.28)]"
                          : "border-foreground/20 text-foreground/60 hover:text-foreground"
                      }`}
                    >
                      {band.label}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => selectLevel("all")}
                  className={`rounded-full border px-3.5 py-1 text-xs font-light tracking-wider transition ${
                    axialLevel === "all"
                      ? "border-[var(--neon)] text-white shadow-[0_0_14px_rgba(232,121,249,0.28)]"
                      : "border-foreground/20 text-foreground/60 hover:text-foreground"
                  }`}
                >
                  todos
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex w-full flex-col items-center gap-4 py-2">
            {/* Roteiro selector */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {ROTEIROS.map((r) => {
                const active = selectedRoteiroId === r.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => selectRoteiro(r.id)}
                    className={`rounded-full border px-3.5 py-1 text-xs font-light tracking-wider transition ${
                      active
                        ? "border-[var(--neon)] text-white shadow-[0_0_14px_rgba(232,121,249,0.28)]"
                        : "border-foreground/20 text-foreground/60 hover:text-foreground"
                    }`}
                  >
                    {r.label}
                  </button>
                );
              })}
            </div>

            {/* Sub-topics inside the selected roteiro */}
            {activeRoteiro && (
              <div className="flex flex-wrap items-center justify-center gap-2">
                {activeRoteiro.topics.map((topic) => {
                  const active = selectedTopics.includes(topic.id);
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => toggleTopic(topic.id)}
                      className={`rounded-full border px-3.5 py-1 text-xs font-light tracking-wider transition ${
                        active
                          ? "border-[var(--neon)] text-white shadow-[0_0_14px_rgba(232,121,249,0.28)]"
                          : "border-foreground/20 text-foreground/60 hover:text-foreground"
                      }`}
                    >
                      {topic.label}
                    </button>
                  );
                })}
                {activeRoteiro.topics.length > 1 && (
                  <button
                    type="button"
                    onClick={selectAllTopicsOfRoteiro}
                    className={`rounded-full border px-3.5 py-1 text-xs font-light tracking-wider transition ${
                      allRoteiroTopicsSelected
                        ? "border-[var(--neon)] text-white shadow-[0_0_14px_rgba(232,121,249,0.28)]"
                        : "border-foreground/20 text-foreground/60 hover:text-foreground"
                    }`}
                  >
                    todos
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-light">
          <label className="flex items-center gap-2 text-foreground/80">
            <span>quantidade</span>
            <input
              type="number"
              min={1}
              max={levelPool.length}
              value={countInput}
              onChange={(e) => setCountInput(e.target.value)}
              className="w-14 border-b border-foreground/45 bg-transparent pb-0.5 text-center text-lg font-light text-foreground outline-none transition focus:border-[var(--neon)]"
            />
          </label>

          <div className="flex items-center gap-2">
            {(
              [
                { id: "human", label: "anatômico" },
                { id: "drawn", label: "desenho" },
              ] as const
            ).map((styleOpt) => {
              const active = visualStyle === styleOpt.id;
              return (
                <button
                  key={styleOpt.id}
                  type="button"
                  onClick={() => setVisualStyle(styleOpt.id)}
                  className={`rounded-full border px-4 py-1 text-xs tracking-wider transition ${
                    active
                      ? "border-[var(--neon)] text-white shadow-[0_0_14px_rgba(232,121,249,0.28)]"
                      : "border-foreground/20 text-foreground/60 hover:text-foreground"
                  }`}
                >
                  {styleOpt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 pt-1">
          <button onClick={startSession} className="btn-start text-2xl">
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

  const current = items[index];

  if (phase === "finished" || !current) {
    const missedPool = items.filter((item) => missedIds.includes(item.id));
    const totalDone = attempted > 0 ? attempted : items.length;
    const pct = totalDone > 0 ? Math.round((score / totalDone) * 100) : 0;
    return (
      <div
        key="id-finished"
        style={{ animation: "fadeUp 0.6s cubic-bezier(.16,1,.3,1) both" }}
        className="mx-auto flex w-full max-w-xl flex-col items-center justify-center gap-6 px-6 text-center"
      >
        <span className="text-xs font-light tracking-[0.25em] uppercase text-[var(--neon)]">
          treino encerrado
        </span>
        <h2 className="text-5xl font-bold sm:text-6xl">
          {score} / {items.length}
        </h2>
        <p className="text-lg font-light text-foreground/85">
          Você identificou {score} de {items.length} estruturas ({pct}%).
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          {missedPool.length > 0 && (
            <button
              onClick={() => startWithPool(missedPool)}
              className="rounded-full border border-[var(--neon)] px-6 py-2 text-base font-light tracking-wider text-[var(--neon)] transition hover:bg-[var(--neon)] hover:text-white"
            >
              refazer as que errei ({missedPool.length})
            </button>
          )}
          <button onClick={() => setPhase("setup")} className="btn-start text-2xl">
            treinar novamente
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

  const target = visualStyle === "human" ? current.human : current.drawn;
  const remaining = items.length - index;
  const ghost = status !== "correct" && status !== "revealed" ? getUniqueGhostSuggestion(answerInput) : null;

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Tab" && ghost) {
      e.preventDefault();
      setAnswerInput(ghost.full);
    }
  };

  const submitAnswer = (e: FormEvent) => {
    e.preventDefault();
    if (status === "correct" || !answerInput.trim()) return;

    if (isAcceptedAnswer(answerInput, current.acceptedAnswers)) {
      setStatus("correct");
      if (!hasMissedCurrent) {
        setScore((s) => s + 1);
      } else {
        recordMissed(current.id);
      }
      setAttempted((a) => a + 1);
      window.setTimeout(() => {
        setIndex((prev) => {
          if (prev + 1 >= items.length) {
            setPhase("finished");
            return prev;
          }
          setAnswerInput("");
          setStatus("idle");
          setHasMissedCurrent(false);
          return prev + 1;
        });
      }, 850);
    } else {
      setStatus("wrong");
      setHasMissedCurrent(true);
      recordMissed(current.id);
      setShakeKey((k) => k + 1);
    }
  };

  return (
    <div
      key="id-playing"
      style={{ animation: "fadeUp 0.55s cubic-bezier(.16,1,.3,1) both" }}
      className="mx-auto flex min-h-screen w-full max-w-3xl flex-col items-center justify-center gap-2.5 px-4 pb-6 pt-16 text-center sm:px-8 lg:h-screen lg:pb-3 lg:pt-10"
    >
      <div className="flex w-full items-center justify-end gap-5 text-xs font-light tracking-wider text-foreground/75 sm:text-sm">
        <span>
          acertos <strong className="text-foreground">{score}</strong>
        </span>
        <span className="h-3 w-px bg-foreground/25" aria-hidden />
        <span>
          faltam <strong className="text-foreground">{remaining}</strong>
        </span>
      </div>

      <h2 className="text-2xl font-bold tracking-tight sm:text-4xl">identificar estruturas</h2>

      {(studyMode === "roteiros" || axialLevel === "all") && (
        current.cut === "sagittal" ? (
          <div className="relative h-10 w-10 select-none overflow-hidden">
            <TopDownBrainSvg className="h-full w-full opacity-45 brightness-150 saturate-50" />
            {SAGITTAL_BANDS.map((band) => (
              <div
                key={band.level}
                style={{ left: band.left }}
                className={`absolute bottom-1 top-1 w-[9%] transition-all duration-500 ${
                  current.level === band.level
                    ? "border-x border-[var(--neon)] bg-[var(--neon)]/45 shadow-[0_0_10px_var(--neon)]"
                    : "border-x border-foreground/15 bg-white/5"
                }`}
              />
            ))}
          </div>
        ) : (
          <div className="relative h-10 w-16 select-none overflow-hidden">
            <img
              src="/brain.png"
              alt="Posição do corte axial"
              className="h-full w-full object-contain opacity-45 brightness-150 saturate-50"
            />
            {SLICE_BANDS.map((band) => (
              <div
                key={band.level}
                style={{ top: band.top }}
                className={`absolute left-1.5 right-1.5 h-[11%] transition-all duration-500 ${
                  current.level === band.level
                    ? "border-y border-[var(--neon)] bg-[var(--neon)]/45 shadow-[0_0_10px_var(--neon)]"
                    : "border-y border-foreground/15 bg-white/5"
                }`}
              />
            ))}
          </div>
        )
      )}

      <div className="relative mx-auto w-full max-w-[200px] sm:max-w-[230px]">
        <img
          src={target.image}
          alt="Corte axial para identificação"
          className="block h-auto w-full select-none"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
          style={{
            left: `${target.x}%`,
            top: `${target.y}%`,
            transition: "left 0.65s cubic-bezier(.16,1,.3,1), top 0.65s cubic-bezier(.16,1,.3,1)",
          }}
        >
          <span
            className={`absolute -inset-2.5 animate-ping rounded-full ${
              status === "correct"
                ? "bg-emerald-400/70"
                : status === "wrong"
                  ? "bg-rose-400/70"
                  : "bg-[var(--neon)]/65"
            }`}
          />
          <span
            className={`relative block h-4 w-4 rounded-full border-2 border-white transition-colors ${
              status === "correct"
                ? "bg-emerald-400 shadow-[0_0_18px_rgba(16,185,129,0.9)]"
                : status === "wrong"
                  ? "bg-rose-400 shadow-[0_0_18px_rgba(244,63,94,0.9)]"
                  : "bg-[var(--neon)] shadow-[0_0_16px_var(--neon)]"
            }`}
          />
        </span>
      </div>

      <form onSubmit={submitAnswer} className="flex w-full max-w-xl flex-col items-center gap-2">
        <div className="flex w-full items-center justify-center gap-2">
          <input
            key={shakeKey}
            ref={inputRef}
            type="text"
            value={answerInput}
            onKeyDown={handleKeyDown}
            onChange={(e) => {
              setAnswerInput(e.target.value);
              if (status === "wrong") setStatus("idle");
            }}
            placeholder="digite o nome da estrutura..."
            style={status === "wrong" ? { animation: "shake 0.38s ease" } : undefined}
            className={`w-full border-0 bg-transparent py-2 text-center text-2xl font-light placeholder:text-foreground/35 outline-none transition sm:text-3xl ${
              status === "correct"
                ? "text-emerald-300"
                : status === "wrong"
                  ? "text-rose-200"
                  : "text-foreground"
            }`}
          />
          {status !== "correct" && status !== "revealed" && (
            <button
              type="submit"
              aria-label="Confirmar resposta"
              className="shrink-0 p-2 text-foreground/75 transition hover:scale-110 hover:text-[var(--neon)]"
            >
              <Check className="h-6 w-6" />
            </button>
          )}
        </div>

        {ghost && (
          <button
            type="button"
            onClick={() => setAnswerInput(ghost.full)}
            className="text-sm font-light tracking-wide text-foreground/75 transition hover:text-foreground"
            title="Clique ou pressione Tab para completar"
          >
            <span>{answerInput}</span>
            <span className="text-foreground/35">{ghost.remainder}</span>
            <span className="ml-2 text-[11px] text-foreground/35">(Tab)</span>
          </button>
        )}

        {status === "correct" && (
          <p className="text-sm font-medium text-emerald-300">
            correto: {current.displayName}
          </p>
        )}

        {status === "revealed" && (
          <div className="flex flex-col gap-1 text-center">
            <p className="text-base font-medium text-emerald-300">{current.displayName}</p>
            <p className="text-xs font-light text-foreground/80">
              {studyMode === "roteiros"
                ? getRoteiroStructureNote(current.id, selectedTopics) ?? current.disorderNote
                : current.disorderNote}
            </p>
          </div>
        )}

        {(status === "wrong" || status === "revealed") && (
          <div className="flex flex-wrap items-center justify-center gap-5 pt-1 text-xs font-light sm:text-sm">
            {status === "wrong" && (
              <button
                type="button"
                onClick={() => setStatus("revealed")}
                className="text-foreground/85 underline-offset-4 transition hover:text-white hover:underline"
              >
                mostrar resposta
              </button>
            )}
            <button
              type="button"
              onClick={() => advance(current.id, true)}
              className="text-[var(--neon)] transition hover:opacity-80"
            >
              pular para próxima →
            </button>
          </div>
        )}
      </form>

      <div className="flex items-center gap-6 pt-1 text-xs font-light text-foreground/70 sm:text-sm">
        <button onClick={() => setPhase("finished")} className="transition hover:text-foreground">
          encerrar
        </button>
        <button onClick={() => setPhase("setup")} className="transition hover:text-foreground">
          voltar
        </button>
      </div>
    </div>
  );
}
