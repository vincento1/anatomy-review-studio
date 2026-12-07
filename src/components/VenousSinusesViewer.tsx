import { useState } from "react";

interface VenousStructure {
  id: string;
  name: string;
  subtitle?: string;
  color: string;
  description: string;
}

const VENOUS_STRUCTURES: VenousStructure[] = [
  {
    id: "sss",
    name: "Seio sagital superior",
    color: "#38bdf8",
    description:
      "Maior seio dural da abóbada craniana; percorre a margem superior da foice do cérebro até a confluência dos seios (tórcula de Herófilo).",
  },
  {
    id: "afv",
    name: "Veia frontal anterior",
    color: "#84cc16",
    description:
      "Veia cortical superficial da porção anterior do lobo frontal que drena superiormente para o seio sagital superior.",
  },
  {
    id: "fpv",
    name: "Veia frontopolar",
    color: "#10b981",
    description:
      "Veia cortical localizada próxima ao polo frontal, drenando a superfície anterior do lobo frontal para o seio sagital superior.",
  },
  {
    id: "pfv",
    name: "Veia frontal posterior",
    color: "#a3e635",
    description:
      "Veia cortical da convexidade frontal posterior que ascende para desembocar no terço médio-anterior do seio sagital superior.",
  },
  {
    id: "trolard",
    name: "Veia de Trolard",
    subtitle: "Veia anastomótica superior",
    color: "#f59e0b",
    description:
      "Principal veia anastomótica superior; conecta a veia cerebral média superficial ao seio sagital superior sobre a convexidade frontoparietal.",
  },
  {
    id: "parietal",
    name: "Veias parietais",
    color: "#ef4444",
    description:
      "Veias corticais da convexidade parietal que drenam diretamente para a porção posterior do seio sagital superior.",
  },
  {
    id: "icv",
    name: "Veia cerebral interna",
    color: "#d9776c",
    description:
      "Veia profunda pareada no teto do terceiro ventrículo; une-se à contralateral e às veias basais para formar a veia de Galeno.",
  },
  {
    id: "iss",
    name: "Seio sagital inferior",
    color: "#a855f7",
    description:
      "Pequeno seio dural na margem livre inferior da foice do cérebro; junta-se à veia de Galeno para originar o seio reto.",
  },
  {
    id: "galen",
    name: "Veia de Galeno",
    subtitle: "Veia cerebral magna",
    color: "#7c3aed",
    description:
      "Tronco venoso curto na cisterna quadrigeminal formado pela confluência das veias cerebrais internas e basais de Rosenthal.",
  },
  {
    id: "rosenthal",
    name: "Veia basal de Rosenthal",
    color: "#06b6d4",
    description:
      "Veia profunda que contorna o mesencéfalo pela cisterna ambiens, drenando a base frontal e temporal medial até a veia de Galeno.",
  },
  {
    id: "labbe",
    name: "Veia de Labbé",
    subtitle: "Veia anastomótica inferior",
    color: "#14b8a6",
    description:
      "Principal veia anastomótica inferior; cruza a face lateral do lobo temporal ligando a veia cerebral média superficial ao seio transverso.",
  },
  {
    id: "straight",
    name: "Seio reto",
    color: "#3b82f6",
    description:
      "Situa-se na junção da foice do cérebro com a tenda do cerebelo; drena a veia de Galeno e o seio sagital inferior até a confluência dos seios.",
  },
  {
    id: "transverse",
    name: "Seio transverso",
    color: "#22c55e",
    description:
      "Estende-se lateralmente da confluência dos seios ao longo da inserção occipital da tenda do cerebelo até o seio sigmoide.",
  },
  {
    id: "sigmoid",
    name: "Seio sigmoide",
    color: "#facc15",
    description:
      "Continuação em forma de 'S' do seio transverso no sulco sigmoide do osso temporal, terminando no bulbo superior da veia jugular interna.",
  },
  {
    id: "ijv",
    name: "Veia jugular interna",
    color: "#dc2626",
    description:
      "Principal via de drenagem venosa extracraniana; recebe o sangue do seio sigmoide na altura do forame jugular.",
  },
];

export function VenousSinusesViewer({ onBack }: { onBack: () => void }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [showColors, setShowColors] = useState(true);

  const selected = activeId
    ? VENOUS_STRUCTURES.find((s) => s.id === activeId) ?? null
    : null;

  const toggleSelect = (id: string) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <div
      key="venous-sinuses-viewer"
      style={{ animation: "fadeUp 0.55s cubic-bezier(.16,1,.3,1) both" }}
      className="mx-auto flex w-full max-w-5xl flex-col items-center justify-center gap-4 px-4 pb-6 pt-16 sm:px-8 lg:min-h-screen lg:pb-4 lg:pt-12"
    >
      <div className="flex w-full items-center justify-between gap-4">
        <button
          onClick={onBack}
          className="text-xs font-light tracking-wider text-foreground/75 transition hover:text-foreground sm:text-sm"
        >
          ← voltar
        </button>
        <h2 className="text-center text-xl font-bold tracking-tight sm:text-3xl">
          seios venosos
        </h2>
        <button
          type="button"
          onClick={() => setShowColors((v) => !v)}
          className={`rounded-full border px-3 py-1 text-xs font-light tracking-wider transition ${
            showColors
              ? "border-[var(--neon)] text-white shadow-[0_0_12px_rgba(232,121,249,0.28)]"
              : "border-foreground/20 text-foreground/65 hover:text-foreground"
          }`}
        >
          {showColors ? "cores: on" : "cores: off"}
        </button>
      </div>

      <div className="grid w-full grid-cols-1 items-start gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        {/* Left: Clean MRV + aligned interactive color overlay */}
        <div className="flex flex-col items-center gap-3">
          <div className="relative w-full max-w-[460px] overflow-hidden rounded-2xl border border-foreground/15 bg-black p-2 shadow-[0_0_30px_rgba(0,0,0,0.45)]">
            <div className="relative w-full">
              <img
                src="/seiosimg/venograma.jpg"
                alt="Venografia cerebral por ressonância magnética em vista sagital"
                className="block h-auto w-full select-none rounded-xl"
              />

              {showColors && (
                <img
                  src="/seiosimg/venograma_overlay.png"
                  alt="Sobreposição colorida dos seios venosos"
                  className="pointer-events-none absolute inset-0 h-full w-full select-none rounded-xl object-fill opacity-95 brightness-110 saturate-125"
                />
              )}
            </div>
          </div>

          <p className="text-[11px] font-light tracking-wider text-foreground/60">
            clique em uma estrutura na legenda para ver sua descrição
          </p>
        </div>

        {/* Right: Legend + selected structure note */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-light tracking-[0.2em] uppercase text-[var(--neon)]">
              estruturas venosas ({VENOUS_STRUCTURES.length})
            </span>
            {activeId && (
              <button
                type="button"
                onClick={() => setActiveId(null)}
                className="text-[11px] font-light text-foreground/65 underline-offset-4 transition hover:text-foreground hover:underline"
              >
                mostrar todas
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {VENOUS_STRUCTURES.map((item) => {
              const isSelected = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleSelect(item.id)}
                  onMouseEnter={() => setActiveId(item.id)}
                  className={`flex items-center gap-2.5 rounded-lg border px-2.5 py-1.5 text-left transition ${
                    isSelected
                      ? "border-[var(--neon)] bg-white/10 shadow-[0_0_12px_rgba(232,121,249,0.2)]"
                      : "border-foreground/10 bg-white/[0.03] hover:border-foreground/25 hover:bg-white/[0.06]"
                  }`}
                >
                  <span
                    className="h-3 w-3 shrink-0 rounded-full border border-white/30"
                    style={{ backgroundColor: item.color }}
                    aria-hidden
                  />
                  <div className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-medium text-foreground">
                      {item.name}
                    </span>
                    {item.subtitle && (
                      <span className="block truncate text-[10px] font-light text-foreground/55">
                        {item.subtitle}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="min-h-[68px] rounded-xl border border-foreground/15 bg-white/[0.03] px-3.5 py-2.5 text-left">
            {selected ? (
              <>
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: selected.color }}
                    aria-hidden
                  />
                  <p className="text-sm font-medium text-foreground">{selected.name}</p>
                </div>
                <p className="mt-1 text-xs font-light leading-relaxed text-foreground/80">
                  {selected.description}
                </p>
              </>
            ) : (
              <p className="text-xs font-light leading-relaxed text-foreground/60">
                Selecione qualquer seio dural ou veia cerebral na legenda ou diretamente sobre a venografia para visualizar sua localização e função de drenagem.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
