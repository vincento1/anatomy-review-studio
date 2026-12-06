import { useState, type WheelEvent } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

interface CisternLegendItem {
  id: string;
  name: string;
  color: string;
  description: string;
}

const CISTERN_LEGEND: CisternLegendItem[] = [
  {
    id: "lv",
    name: "Ventrículo lateral",
    color: "#d82b23",
    description: "Cavidade liquórica pareada nos hemisférios cerebrais, visível desde cortes parassagitais até próximos à linha média.",
  },
  {
    id: "v3",
    name: "Terceiro ventrículo",
    color: "#d9a823",
    description: "Fenda liquórica mediana situada entre os tálamos, conectada ao quarto ventrículo pelo aqueduto cerebral.",
  },
  {
    id: "v4",
    name: "Quarto ventrículo",
    color: "#2932e0",
    description: "Cavidade romboide entre a ponte/bulbo anteriormente e o cerebelo posteriormente.",
  },
  {
    id: "cm",
    name: "Cisterna magna",
    color: "#5b0a5e",
    description: "Maior cisterna subaracnoidea, localizada entre o cerebelo e a face posterior do bulbo.",
  },
  {
    id: "prep",
    name: "Cisterna pré-pontina",
    color: "#27e3b9",
    description: "Espaço anterior à ponte que aloja a artéria basilar e se continua superiormente com a cisterna interpeduncular.",
  },
  {
    id: "cp",
    name: "Cisterna cerebelopontina",
    color: "#7e3df2",
    description: "Situada no ângulo cerebelopontino lateralmente à ponte, por onde emergem os nervos cranianos VII e VIII.",
  },
  {
    id: "preb",
    name: "Cisterna pré-bulbar",
    color: "#27e327",
    description: "Espaço anterior ao bulbo, contínuo superiormente com a cisterna pré-pontina e inferiormente com o canal espinal.",
  },
  {
    id: "ip",
    name: "Cisterna interpeduncular",
    color: "#e3279c",
    description: "Localizada entre os pedúnculos cerebrais na fossa interpeduncular, contendo a bifurcação basilar e o nervo oculomotor.",
  },
  {
    id: "ss",
    name: "Cisterna suprasselar",
    color: "#f2741f",
    description: "Espaço acima da sela túrcica que envolve o quiasma óptico, a haste hipofisária e o polígono de Willis.",
  },
  {
    id: "amb",
    name: "Cisterna ambiens",
    color: "#0e7a7a",
    description: "Contorna lateralmente o mesencéfalo, conectando a cisterna interpeduncular à quadrigeminal.",
  },
  {
    id: "quad",
    name: "Cisterna quadrigeminal",
    color: "#0a82e3",
    description: "Localizada posteriormente à lâmina quadrigêmea (tecto mesencefálico), contendo a veia cerebral magna de Galeno.",
  },
  {
    id: "supc",
    name: "Cisterna cerebelar superior",
    color: "#8f2e48",
    description: "Estende-se sobre a face superior do verme e hemisférios cerebelares, logo abaixo da tenda do cerebelo.",
  },
  {
    id: "cbm",
    name: "Cisterna cerebelobulbar",
    color: "#7a7a08",
    description: "Porção lateral da transição entre o cerebelo e o bulbo.",
  },
  {
    id: "aq",
    name: "Aqueduto cerebral",
    color: "#a66308",
    description: "Canal estreito no mesencéfalo que liga o terceiro ao quarto ventrículo.",
  },
  {
    id: "sc",
    name: "Canal espinal",
    color: "#6b6b6b",
    description: "Continuação inferior do espaço liquórico subaracnoideo através do forame magno.",
  },
];

interface CisternSlice {
  image: string;
  present: string[];
}

const CISTERN_SLICES: CisternSlice[] = [
  { image: "/cistimg/cist_01.png", present: ["lv"] },
  { image: "/cistimg/cist_02.png", present: ["lv"] },
  { image: "/cistimg/cist_03.png", present: ["lv", "amb", "cp", "cbm"] },
  { image: "/cistimg/cist_04.png", present: ["lv", "ss", "quad", "cp", "cbm", "sc"] },
  { image: "/cistimg/cist_05.png", present: ["lv", "v3", "v4", "cm", "prep", "preb", "ip", "ss", "quad", "supc", "sc"] },
  { image: "/cistimg/cist_06.png", present: ["lv", "v3", "v4", "cm", "prep", "preb", "ip", "ss", "quad", "supc", "sc"] },
  { image: "/cistimg/cist_07.png", present: ["lv", "v3", "v4", "cm", "prep", "preb", "ip", "ss", "quad", "supc", "aq", "sc"] },
  { image: "/cistimg/cist_08.png", present: ["lv", "v4", "prep", "preb", "ip", "ss", "quad", "supc", "sc"] },
  { image: "/cistimg/cist_09.png", present: ["lv", "v4", "ss", "amb", "quad", "supc", "cp", "cbm", "sc"] },
  { image: "/cistimg/cist_10.png", present: ["lv", "amb", "cp", "cbm", "sc"] },
  { image: "/cistimg/cist_11.png", present: ["lv", "amb"] },
];

export function CisternsViewer({ onBack }: { onBack: () => void }) {
  const [sliceIndex, setSliceIndex] = useState(5);
  const [activeLegendId, setActiveLegendId] = useState<string | null>(null);

  const currentSlice = CISTERN_SLICES[sliceIndex] ?? CISTERN_SLICES[0];
  const presentSet = new Set(currentSlice?.present ?? []);
  const selectedItem = CISTERN_LEGEND.find((item) => item.id === activeLegendId) ?? null;

  const stepSlice = (delta: number) => {
    setSliceIndex((prev) => Math.min(CISTERN_SLICES.length - 1, Math.max(0, prev + delta)));
  };

  // Scroll up advances forward (+1), scroll down steps back (-1)
  const handleWheel = (e: WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaY) < 4) return;
    stepSlice(e.deltaY < 0 ? 1 : -1);
  };

  const progressPct = 14 + (sliceIndex / (CISTERN_SLICES.length - 1)) * 72;

  return (
    <div
      style={{ animation: "fadeUp 0.6s cubic-bezier(.16,1,.3,1) both" }}
      className="mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-between gap-4 px-4 pb-6 pt-16 sm:px-8 lg:h-screen"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-light tracking-[0.22em] uppercase text-foreground/65 sm:text-xs">
            radiopaedia.org · ressonância magnética sagital
          </p>
          <h2 className="text-2xl font-bold sm:text-3xl md:text-4xl">cisternas subaracnoideas</h2>
        </div>
        <div className="flex items-center gap-4 text-xs font-light text-foreground/75 sm:text-sm">
          <span>
            corte <strong className="text-foreground">{sliceIndex + 1}</strong> / {CISTERN_SLICES.length}
          </span>
          <span className="hidden md:inline">use o scroll sobre a RM para navegar</span>
        </div>
      </div>

      <div className="grid flex-1 items-center gap-6 lg:grid-cols-[1.1fr_1fr]">
        <div className="flex flex-col items-center gap-3">
          <div className="flex w-full items-center justify-center gap-3 sm:gap-4">
            <div
              onWheel={handleWheel}
              className="relative w-full max-w-[340px] overflow-hidden rounded-xl border border-foreground/20 bg-black/50 shadow-[0_0_32px_rgba(0,0,0,0.45)] sm:max-w-md"
              style={{ aspectRatio: "296 / 192" }}
            >
              {CISTERN_SLICES.map((slice, idx) => (
                <img
                  key={slice.image}
                  src={slice.image}
                  alt={`Corte sagital de RM ${idx + 1}`}
                  className="absolute inset-0 h-full w-full select-none object-contain transition-opacity duration-300"
                  style={{ opacity: idx === sliceIndex ? 1 : 0 }}
                />
              ))}
            </div>

            {/* Top-down sagittal plane locator with smooth white highlight */}
            <div className="hidden flex-col items-center gap-1.5 sm:flex" aria-hidden>
              <div className="relative h-24 w-20 select-none">
                <svg viewBox="0 0 100 120" className="h-full w-full opacity-40">
                  <path
                    d="M50 8 C28 8 15 26 14 54 C13 84 26 110 47 112 C49 112 49 95 49 60 C49 25 49 8 50 8 Z M50 8 C72 8 85 26 86 54 C87 84 74 110 53 112 C51 112 51 95 51 60 C51 25 51 8 50 8 Z"
                    fill="none"
                    stroke="white"
                    strokeWidth="2.5"
                  />
                  <line x1="50" y1="10" x2="50" y2="110" stroke="white" strokeWidth="1" strokeDasharray="3 3" opacity="0.55" />
                </svg>
                <div
                  className="absolute bottom-1.5 top-1.5 w-1.5 -translate-x-1/2 rounded-full bg-white shadow-[0_0_14px_rgba(255,255,255,0.95)]"
                  style={{
                    left: `${progressPct}%`,
                    transition: "left 0.35s cubic-bezier(.16,1,.3,1)",
                  }}
                />
              </div>
              <span className="text-[10px] font-light tracking-wider text-foreground/55">
                plano sagital
              </span>
            </div>
          </div>

          <div className="flex w-full max-w-[340px] items-center gap-3 sm:max-w-md">
            <button
              type="button"
              onClick={() => stepSlice(-1)}
              disabled={sliceIndex === 0}
              aria-label="Corte anterior"
              className={`p-1 transition ${
                sliceIndex === 0 ? "text-foreground/25" : "text-foreground/85 hover:text-white"
              }`}
            >
              <ChevronDown className="h-5 w-5" />
            </button>

            <input
              type="range"
              min={0}
              max={CISTERN_SLICES.length - 1}
              value={sliceIndex}
              onChange={(e) => setSliceIndex(Number(e.target.value))}
              className="h-1 flex-1 cursor-pointer accent-white"
            />

            <button
              type="button"
              onClick={() => stepSlice(1)}
              disabled={sliceIndex === CISTERN_SLICES.length - 1}
              aria-label="Próximo corte"
              className={`p-1 transition ${
                sliceIndex === CISTERN_SLICES.length - 1
                  ? "text-foreground/25"
                  : "text-foreground/85 hover:text-white"
              }`}
            >
              <ChevronUp className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-4 text-left">
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {CISTERN_LEGEND.map((item) => {
              const isVisible = presentSet.has(item.id);
              const isSelected = activeLegendId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveLegendId(item.id)}
                  onClick={() => setActiveLegendId((prev) => (prev === item.id ? null : item.id))}
                  className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-light transition-all duration-300 sm:gap-2 sm:px-3 sm:text-xs ${
                    isSelected
                      ? "border-white bg-white/15 text-white"
                      : isVisible
                        ? "border-foreground/35 bg-black/25 text-white opacity-100"
                        : "border-foreground/10 bg-black/10 text-foreground/45 opacity-35"
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </div>

          <div className="min-h-[72px] border-l-2 border-white/70 pl-3.5">
            {selectedItem ? (
              <>
                <p className="text-sm font-medium text-white sm:text-base">{selectedItem.name}</p>
                <p className="mt-1 text-xs leading-relaxed font-light text-foreground/85 sm:text-sm">
                  {selectedItem.description}
                </p>
              </>
            ) : (
              <p className="text-xs font-light text-foreground/70 sm:text-sm">
                As legendas acesas correspondem às regiões visíveis neste corte. Role o mouse sobre a
                ressonância para percorrer os planos sagitais e clique em qualquer legenda para ver
                detalhes.
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs font-light text-foreground/75 sm:text-sm">
        <button onClick={onBack} className="transition hover:text-foreground">
          ← voltar
        </button>
      </div>
    </div>
  );
}
