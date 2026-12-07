export type AxialSliceLevel = 0 | 1 | 2 | 3;

export interface StructureItem {
  id: string;
  cut?: "axial" | "sagittal";
  level: AxialSliceLevel;
  displayName: string;
  acceptedAnswers: string[];
  disorderNote: string;
  human: {
    image: string;
    x: number;
    y: number;
  };
  drawn: {
    image: string;
    x: number;
    y: number;
  };
}

export const AXIAL_STRUCTURES: StructureItem[] = [
  // Nível 0 (axial0 - corte superior alto)
  {
    id: "cpfdl-0",
    level: 0,
    displayName: "Córtex pré-frontal dorsolateral (giro frontal médio)",
    acceptedAnswers: [
      "cortex pre frontal dorsolateral",
      "pre frontal dorsolateral",
      "cortex dorsolateral",
      "dorsolateral",
      "cpfdl",
      "dlpfc",
      "giro frontal medio",
      "frontal medio",
      "mfg",
      "cortex pre frontal",
    ],
    disorderNote: "Controle executivo e memória de trabalho (TDM, Esquizofrenia, TAG, TUS, TPB).",
    human: { image: "/corteaxialimg/axial0_human.png", x: 31.0, y: 17.5 },
    drawn: { image: "/corteaxialimg/axial0_drawn.png", x: 28.0, y: 16.5 },
  },
  {
    id: "cg-0",
    level: 0,
    displayName: "Giro do cíngulo",
    acceptedAnswers: [
      "giro do cingulo",
      "giro cingulado",
      "cortex cingulado",
      "cortex do cingulo",
      "cortex cingulado anterior",
      "giro do cingulo anterior",
      "cingulo anterior",
      "cingulo",
      "cingulado",
      "cg",
      "cca",
      "acc",
    ],
    disorderNote: "Detecção de erros, regulação afetiva e dor emocional (TOC, TDM, TB, TAG).",
    human: { image: "/corteaxialimg/axial0_human.png", x: 44.5, y: 34.5 },
    drawn: { image: "/corteaxialimg/axial0_drawn.png", x: 46.0, y: 30.0 },
  },
  {
    id: "prg-0",
    level: 0,
    displayName: "Giro pré-central",
    acceptedAnswers: ["giro pre central", "pre central", "cortex motor primario", "motor primario", "prg"],
    disorderNote: "Córtex motor primário, relevante na lentificação psicomotora e impulsividade motora.",
    human: { image: "/corteaxialimg/axial0_human.png", x: 25.5, y: 45.0 },
    drawn: { image: "/corteaxialimg/axial0_drawn.png", x: 29.5, y: 40.0 },
  },
  {
    id: "pog-0",
    level: 0,
    displayName: "Giro pós-central",
    acceptedAnswers: ["giro pos central", "pos central", "cortex somatossensorial primario", "somatossensorial", "pog"],
    disorderNote: "Córtex somatossensorial primário.",
    human: { image: "/corteaxialimg/axial0_human.png", x: 15.0, y: 50.0 },
    drawn: { image: "/corteaxialimg/axial0_drawn.png", x: 22.0, y: 52.0 },
  },
  {
    id: "smg-0",
    level: 0,
    displayName: "Giro supramarginal",
    acceptedAnswers: ["giro supramarginal", "supramarginal", "smg"],
    disorderNote: "Lóbulo parietal inferior ligado à atenção e empatia cognitiva.",
    human: { image: "/corteaxialimg/axial0_human.png", x: 19.0, y: 59.0 },
    drawn: { image: "/corteaxialimg/axial0_drawn.png", x: 19.5, y: 59.0 },
  },
  {
    id: "ang-0",
    level: 0,
    displayName: "Giro angular",
    acceptedAnswers: ["giro angular", "angular", "ang"],
    disorderNote: "Integra a rede de modo padrão (DMN), alterada na depressão e esquizofrenia.",
    human: { image: "/corteaxialimg/axial0_human.png", x: 24.5, y: 74.0 },
    drawn: { image: "/corteaxialimg/axial0_drawn.png", x: 25.0, y: 74.0 },
  },
  {
    id: "spl-0",
    level: 0,
    displayName: "Lóbulo parietal superior",
    acceptedAnswers: ["lobulo parietal superior", "parietal superior", "spl"],
    disorderNote: "Orientação visuoespacial e atenção executiva dorsal.",
    human: { image: "/corteaxialimg/axial0_human.png", x: 34.0, y: 76.0 },
    drawn: { image: "/corteaxialimg/axial0_drawn.png", x: 68.5, y: 75.5 },
  },
  {
    id: "lv-0",
    level: 0,
    displayName: "Ventrículo lateral",
    acceptedAnswers: ["ventriculo lateral", "ventriculos laterais", "corpo do ventriculo lateral", "lv"],
    disorderNote: "Alargamento ventricular é um dos achados estruturais mais replicados na esquizofrenia.",
    human: { image: "/corteaxialimg/axial0_human.png", x: 38.0, y: 46.5 },
    drawn: { image: "/corteaxialimg/axial0_drawn.png", x: 42.5, y: 45.5 },
  },

  // Nível 1 (axial1 - corte médio-superior)
  {
    id: "hcd-1",
    level: 1,
    displayName: "Cabeça do núcleo caudado",
    acceptedAnswers: [
      "cabeca do nucleo caudado",
      "nucleo caudado",
      "cabeca do caudado",
      "caudado",
      "caput nuclei caudati",
      "corpo estriado",
      "estriado",
      "hcd",
    ],
    disorderNote: "Componente estriatal ligado à filtragem de impulsos no TOC e no TUS.",
    human: { image: "/corteaxialimg/axial1_human.png", x: 40.0, y: 41.5 },
    drawn: { image: "/corteaxialimg/axial1_drawn.png", x: 40.6, y: 38.5 },
  },
  {
    id: "th-1",
    level: 1,
    displayName: "Tálamo",
    acceptedAnswers: ["talamo", "nucleos talamicos", "talamo dorsal", "th", "thalamus"],
    disorderNote: "Estação de retransmissão e filtragem sensorial alterada na esquizofrenia e no TOC.",
    human: { image: "/corteaxialimg/axial1_human.png", x: 55.8, y: 53.0 },
    drawn: { image: "/corteaxialimg/axial1_drawn.png", x: 56.8, y: 53.0 },
  },
  {
    id: "cg-1",
    level: 1,
    displayName: "Giro do cíngulo",
    acceptedAnswers: [
      "giro do cingulo",
      "giro cingulado",
      "cortex cingulado",
      "cortex do cingulo",
      "cortex cingulado anterior",
      "giro do cingulo anterior",
      "cingulo anterior",
      "cingulo",
      "cingulado",
      "cg",
      "cca",
      "acc",
    ],
    disorderNote: "Envolvido na detecção de erros, regulação afetiva e dor emocional (TOC, TDM, TB, TAG).",
    human: { image: "/corteaxialimg/axial1_human.png", x: 45.9, y: 26.8 },
    drawn: { image: "/corteaxialimg/axial1_drawn.png", x: 47.9, y: 26.8 },
  },
  {
    id: "ins-1",
    level: 1,
    displayName: "Ínsula",
    acceptedAnswers: ["insula", "cortex insular", "lobo da insula", "insula anterior", "insula posterior", "ins"],
    disorderNote: "Centro da interocepção, nojo visceral e fissura (TAG, TOC, TDM, TUS, TEI).",
    human: { image: "/corteaxialimg/axial1_human.png", x: 28.7, y: 47.2 },
    drawn: { image: "/corteaxialimg/axial1_drawn.png", x: 30.9, y: 47.2 },
  },
  {
    id: "cpfdl-1",
    level: 1,
    displayName: "Córtex pré-frontal dorsolateral (giro frontal médio)",
    acceptedAnswers: [
      "cortex pre frontal dorsolateral",
      "pre frontal dorsolateral",
      "cortex dorsolateral",
      "dorsolateral",
      "cpfdl",
      "dlpfc",
      "giro frontal medio",
      "frontal medio",
      "mfg",
      "cortex pre frontal",
    ],
    disorderNote: "Controle executivo e modulação top-down (TDM, Esquizofrenia, TAG, TUS, TPB).",
    human: { image: "/corteaxialimg/axial1_human.png", x: 68.5, y: 21.5 },
    drawn: { image: "/corteaxialimg/axial1_drawn.png", x: 69.5, y: 21.5 },
  },
  {
    id: "sfg-1",
    level: 1,
    displayName: "Giro frontal superior",
    acceptedAnswers: [
      "giro frontal superior",
      "frontal superior",
      "cortex frontal superior",
      "sfg",
      "cortex pre frontal superior",
      "pre frontal superior",
    ],
    disorderNote: "Planejamento e controle inibitório frontal (TB, TPB, TPAS).",
    human: { image: "/corteaxialimg/axial1_human.png", x: 38.1, y: 16.0 },
    drawn: { image: "/corteaxialimg/axial1_drawn.png", x: 39.8, y: 16.0 },
  },
  {
    id: "stg-1",
    level: 1,
    displayName: "Giro temporal superior",
    acceptedAnswers: ["giro temporal superior", "temporal superior", "cortex temporal superior", "stg"],
    disorderNote: "Área auditiva associativa ligada a alucinações verbais na esquizofrenia.",
    human: { image: "/corteaxialimg/axial1_human.png", x: 14.1, y: 63.2 },
    drawn: { image: "/corteaxialimg/axial1_drawn.png", x: 14.3, y: 63.2 },
  },
  {
    id: "gcc-1",
    level: 1,
    displayName: "Joelho do corpo caloso",
    acceptedAnswers: ["joelho do corpo caloso", "genu do corpo caloso", "corpo caloso", "joelho", "gcc"],
    disorderNote: "Conectividade inter-hemisférica pré-frontal alterada em transtornos do humor e psicóticos.",
    human: { image: "/corteaxialimg/axial1_human.png", x: 49.0, y: 34.5 },
    drawn: { image: "/corteaxialimg/axial1_drawn.png", x: 49.5, y: 34.5 },
  },
  {
    id: "flv-1",
    level: 1,
    displayName: "Corno frontal do ventrículo lateral",
    acceptedAnswers: [
      "corno frontal do ventriculo lateral",
      "corno anterior do ventriculo lateral",
      "corno frontal",
      "corno anterior",
      "ventriculo lateral",
      "flv",
    ],
    disorderNote: "Porção anterior do ventrículo lateral adjacente ao núcleo caudado.",
    human: { image: "/corteaxialimg/axial1_human.png", x: 42.0, y: 36.0 },
    drawn: { image: "/corteaxialimg/axial1_drawn.png", x: 42.2, y: 34.5 },
  },
  {
    id: "olv-1",
    level: 1,
    displayName: "Corno occipital do ventrículo lateral",
    acceptedAnswers: [
      "corno occipital do ventriculo lateral",
      "corno posterior do ventriculo lateral",
      "corno occipital",
      "corno posterior",
      "ventriculo lateral",
      "olv",
    ],
    disorderNote: "Extensão posterior do ventrículo lateral visível em cortes axiais médios.",
    human: { image: "/corteaxialimg/axial1_human.png", x: 38.5, y: 63.0 },
    drawn: { image: "/corteaxialimg/axial1_drawn.png", x: 39.5, y: 62.5 },
  },

  // Nível 2 (axial2 - corte médio-inferior)
  {
    id: "ins-2",
    level: 2,
    displayName: "Ínsula",
    acceptedAnswers: ["insula", "cortex insular", "lobo da insula", "insula anterior", "insula posterior", "ins"],
    disorderNote: "Centro da interocepção, nojo visceral e fissura (TAG, TOC, TDM, TUS, TEI).",
    human: { image: "/corteaxialimg/axial2_human.png", x: 33.8, y: 36.2 },
    drawn: { image: "/corteaxialimg/axial2_drawn.png", x: 29.7, y: 36.2 },
  },
  {
    id: "hi-2",
    level: 2,
    displayName: "Hipocampo",
    acceptedAnswers: ["hipocampo", "formacao hipocampal", "hi", "hippocampus"],
    disorderNote: "Contextualização de memórias e sensível ao cortisol crônico (TDM, TPB, Esquizofrenia, TB).",
    human: { image: "/corteaxialimg/axial2_human.png", x: 36.5, y: 63.0 },
    drawn: { image: "/corteaxialimg/axial2_drawn.png", x: 32.9, y: 63.0 },
  },
  {
    id: "cof-2",
    level: 2,
    displayName: "Córtex orbitofrontal (parte orbital do giro frontal inferior)",
    acceptedAnswers: [
      "cortex orbitofrontal",
      "giro orbitofrontal",
      "regiao orbitofrontal",
      "orbitofrontal",
      "cof",
      "ofc",
      "giro frontal inferior",
      "parte orbital do giro frontal inferior",
      "giro frontal inferior parte orbital",
      "parte orbital",
      "ifgor",
    ],
    disorderNote: "Avaliação de risco, punição e recompensa (TOC, TPAS, TC, TEI, TB, TDM).",
    human: { image: "/corteaxialimg/axial2_human.png", x: 22.5, y: 26.2 },
    drawn: { image: "/corteaxialimg/axial2_drawn.png", x: 24.4, y: 26.2 },
  },
  {
    id: "cpfvm-2",
    level: 2,
    displayName: "Córtex pré-frontal ventromedial",
    acceptedAnswers: [
      "cortex pre frontal ventromedial",
      "pre frontal ventromedial",
      "cortex ventromedial",
      "ventromedial",
      "cpfvm",
      "vmpfc",
    ],
    disorderNote: "Decisão moral, empatia e freio sobre a amígdala (TPAS, TPB, TC).",
    human: { image: "/corteaxialimg/axial2_human.png", x: 48.5, y: 23.5 },
    drawn: { image: "/corteaxialimg/axial2_drawn.png", x: 48.0, y: 23.5 },
  },
  {
    id: "pu-2",
    level: 2,
    displayName: "Putâmen",
    acceptedAnswers: ["putamen", "nucleo putamen", "pu", "estriado dorsal"],
    disorderNote: "Parte do estriado dorsal ligada à consolidação de hábitos automáticos no TUS e TOC.",
    human: { image: "/corteaxialimg/axial2_human.png", x: 37.5, y: 44.5 },
    drawn: { image: "/corteaxialimg/axial2_drawn.png", x: 62.5, y: 44.5 },
  },
  {
    id: "gp-2",
    level: 2,
    displayName: "Globo pálido",
    acceptedAnswers: ["globo palido", "nucleo palido", "gp", "palido"],
    disorderNote: "Via de saída dos núcleos da base nos circuitos córtico-estriado-tálamo-corticais.",
    human: { image: "/corteaxialimg/axial2_human.png", x: 42.5, y: 46.5 },
    drawn: { image: "/corteaxialimg/axial2_drawn.png", x: 42.0, y: 46.5 },
  },
  {
    id: "phg-2",
    level: 2,
    displayName: "Giro para-hipocampal",
    acceptedAnswers: ["giro parahipocampal", "giro para hipocampal", "cortex parahipocampal", "parahipocampal", "phg"],
    disorderNote: "Integração de memória contextual junto ao hipocampo (TDM, Esquizofrenia, TPB).",
    human: { image: "/corteaxialimg/axial2_human.png", x: 39.0, y: 60.5 },
    drawn: { image: "/corteaxialimg/axial2_drawn.png", x: 61.5, y: 60.5 },
  },
  {
    id: "th-2",
    level: 2,
    displayName: "Tálamo",
    acceptedAnswers: ["talamo", "nucleos talamicos", "talamo dorsal", "th", "thalamus"],
    disorderNote: "Estação de retransmissão e filtragem sensorial alterada na esquizofrenia e no TOC.",
    human: { image: "/corteaxialimg/axial2_human.png", x: 43.0, y: 54.0 },
    drawn: { image: "/corteaxialimg/axial2_drawn.png", x: 57.0, y: 54.0 },
  },
  {
    id: "3v-2",
    level: 2,
    displayName: "Terceiro ventrículo",
    acceptedAnswers: ["terceiro ventriculo", "3 ventriculo", "3v", "ventriculo medio"],
    disorderNote: "Cavidade ventricular mediana entre os tálamos.",
    human: { image: "/corteaxialimg/axial2_human.png", x: 49.5, y: 49.5 },
    drawn: { image: "/corteaxialimg/axial2_drawn.png", x: 50.0, y: 49.5 },
  },
  {
    id: "flv-2",
    level: 2,
    displayName: "Corno frontal do ventrículo lateral",
    acceptedAnswers: [
      "corno frontal do ventriculo lateral",
      "corno anterior do ventriculo lateral",
      "corno frontal",
      "corno anterior",
      "ventriculo lateral",
      "flv",
    ],
    disorderNote: "Porção anterior do ventrículo lateral adjacente ao núcleo caudado.",
    human: { image: "/corteaxialimg/axial2_human.png", x: 42.5, y: 31.5 },
    drawn: { image: "/corteaxialimg/axial2_drawn.png", x: 43.0, y: 30.5 },
  },

  // Nível 3 (axial3 - corte inferior/basal)
  {
    id: "org-3",
    level: 3,
    displayName: "Giros orbitais (córtex orbitofrontal)",
    acceptedAnswers: ["giros orbitais", "giro orbital", "cortex orbitofrontal", "orbitofrontal", "org", "cof"],
    disorderNote: "Base ventral do lobo frontal ligada à tomada de decisão, risco e recompensa (TOC, TPAS, TC, TUS).",
    human: { image: "/corteaxialimg/axial3_human.png", x: 34.0, y: 18.0 },
    drawn: { image: "/corteaxialimg/axial3_drawn.png", x: 37.0, y: 16.5 },
  },
  {
    id: "hy-3",
    level: 3,
    displayName: "Hipotálamo",
    acceptedAnswers: ["hipotalamo", "hy", "hypothalamus"],
    disorderNote: "Coordena o eixo HPA de estresse, sono e resposta autonômica (TDM, TAG, TB, TPB).",
    human: { image: "/corteaxialimg/axial3_human.png", x: 48.5, y: 41.5 },
    drawn: { image: "/corteaxialimg/axial3_drawn.png", x: 50.0, y: 41.5 },
  },
  {
    id: "sn-3",
    level: 3,
    displayName: "Substância negra",
    acceptedAnswers: ["substancia negra", "sn", "substantia nigra"],
    disorderNote: "Núcleo mesencefálico produtor de dopamina projetando para o estriado (Esquizofrenia, TUS).",
    human: { image: "/corteaxialimg/axial3_human.png", x: 43.0, y: 48.0 },
    drawn: { image: "/corteaxialimg/axial3_drawn.png", x: 45.0, y: 48.0 },
  },
  {
    id: "ent-3",
    level: 3,
    displayName: "Córtex entorrinal",
    acceptedAnswers: ["cortex entorrinal", "entorrinal", "area entorrinal", "ent"],
    disorderNote: "Principal porta de entrada para o hipocampo, alterada na esquizofrenia e depressão.",
    human: { image: "/corteaxialimg/axial3_human.png", x: 37.0, y: 55.5 },
    drawn: { image: "/corteaxialimg/axial3_drawn.png", x: 37.5, y: 55.5 },
  },
  {
    id: "mb-3",
    level: 3,
    displayName: "Corpos mamilares",
    acceptedAnswers: ["corpos mamilares", "corpo mamilar", "mb"],
    disorderNote: "Núcleos hipotalâmicos do circuito de Papez ligados à consolidação de memórias.",
    human: { image: "/corteaxialimg/axial3_human.png", x: 47.0, y: 44.0 },
    drawn: { image: "/corteaxialimg/axial3_drawn.png", x: 49.0, y: 44.0 },
  },
  {
    id: "aq-3",
    level: 3,
    displayName: "Aqueduto cerebral (de Sylvius)",
    acceptedAnswers: ["aqueduto cerebral", "aqueduto de sylvius", "aqueduto mesencefalico", "aqueduto", "aq"],
    disorderNote: "Canal liquórico mesencefálico que conecta o terceiro ao quarto ventrículo.",
    human: { image: "/corteaxialimg/axial3_human.png", x: 49.0, y: 51.0 },
    drawn: { image: "/corteaxialimg/axial3_drawn.png", x: 50.5, y: 51.0 },
  },
  {
    id: "itg-3",
    level: 3,
    displayName: "Giro temporal inferior",
    acceptedAnswers: ["giro temporal inferior", "temporal inferior", "itg"],
    disorderNote: "Via visual ventral e reconhecimento de faces/expressões.",
    human: { image: "/corteaxialimg/axial3_human.png", x: 13.0, y: 74.0 },
    drawn: { image: "/corteaxialimg/axial3_drawn.png", x: 17.5, y: 73.5 },
  },
  {
    id: "cp-3",
    level: 3,
    displayName: "Pedúnculo cerebral",
    acceptedAnswers: ["pedunculo cerebral", "pedunculos cerebrais", "cp"],
    disorderNote: "Feixe de fibras descendentes mesencefálicas ligando córtex e tronco encefálico.",
    human: { image: "/corteaxialimg/axial3_human.png", x: 41.0, y: 49.5 },
    drawn: { image: "/corteaxialimg/axial3_drawn.png", x: 43.5, y: 49.5 },
  },
];

export const SAGITTAL_STRUCTURES: StructureItem[] = [
  // Nível 0 (sagital0 - lateral)
  {
    id: "sag-ifg-0",
    cut: "sagittal",
    level: 0,
    displayName: "Giro frontal inferior",
    acceptedAnswers: ["giro frontal inferior", "frontal inferior", "ifg", "broca"],
    disorderNote: "Região frontal lateral ligada à linguagem expressiva e controle inibitório.",
    human: { image: "/cortesagitalimg/sagital0_human.png", x: 38.0, y: 29.0 },
    drawn: { image: "/cortesagitalimg/sagital0_drawn.png", x: 44.0, y: 28.0 },
  },
  {
    id: "sag-pog-0",
    cut: "sagittal",
    level: 0,
    displayName: "Giro pós-central",
    acceptedAnswers: ["giro pos central", "pos central", "cortex somatossensorial primario", "somatossensorial", "pog"],
    disorderNote: "Córtex somatossensorial primário.",
    human: { image: "/cortesagitalimg/sagital0_human.png", x: 47.0, y: 38.0 },
    drawn: { image: "/cortesagitalimg/sagital0_drawn.png", x: 51.0, y: 35.0 },
  },
  {
    id: "sag-smg-0",
    cut: "sagittal",
    level: 0,
    displayName: "Giro supramarginal",
    acceptedAnswers: ["giro supramarginal", "supramarginal", "smg"],
    disorderNote: "Lóbulo parietal inferior ligado à empatia cognitiva e atenção.",
    human: { image: "/cortesagitalimg/sagital0_human.png", x: 64.5, y: 21.0 },
    drawn: { image: "/cortesagitalimg/sagital0_drawn.png", x: 68.0, y: 20.0 },
  },
  {
    id: "sag-ang-0",
    cut: "sagittal",
    level: 0,
    displayName: "Giro angular",
    acceptedAnswers: ["giro angular", "angular", "ang"],
    disorderNote: "Integra a rede de modo padrão (DMN), alterada na depressão e esquizofrenia.",
    human: { image: "/cortesagitalimg/sagital0_human.png", x: 71.5, y: 34.0 },
    drawn: { image: "/cortesagitalimg/sagital0_drawn.png", x: 73.5, y: 33.5 },
  },
  {
    id: "sag-stg-0",
    cut: "sagittal",
    level: 0,
    displayName: "Giro temporal superior",
    acceptedAnswers: ["giro temporal superior", "temporal superior", "cortex temporal superior", "stg"],
    disorderNote: "Área auditiva associativa correlacionada às alucinações verbais na esquizofrenia.",
    human: { image: "/cortesagitalimg/sagital0_human.png", x: 39.5, y: 42.0 },
    drawn: { image: "/cortesagitalimg/sagital0_drawn.png", x: 45.0, y: 40.0 },
  },
  {
    id: "sag-ttg-0",
    cut: "sagittal",
    level: 0,
    displayName: "Giro temporal transverso (de Heschl)",
    acceptedAnswers: [
      "giro temporal transverso",
      "temporal transverso",
      "giro de heschl",
      "heschl",
      "cortex auditivo primario",
      "ttg",
    ],
    disorderNote: "Córtex auditivo primário no giro temporal superior.",
    human: { image: "/cortesagitalimg/sagital0_human.png", x: 54.0, y: 42.0 },
    drawn: { image: "/cortesagitalimg/sagital0_drawn.png", x: 58.0, y: 40.5 },
  },
  {
    id: "sag-pte-0",
    cut: "sagittal",
    level: 0,
    displayName: "Plano temporal",
    acceptedAnswers: ["plano temporal", "planum temporale", "pte"],
    disorderNote: "Região posterior à área auditiva primária com assimetria alterada na esquizofrenia.",
    human: { image: "/cortesagitalimg/sagital0_human.png", x: 60.0, y: 40.5 },
    drawn: { image: "/cortesagitalimg/sagital0_drawn.png", x: 63.5, y: 39.5 },
  },
  {
    id: "sag-mtg-0",
    cut: "sagittal",
    level: 0,
    displayName: "Giro temporal médio",
    acceptedAnswers: ["giro temporal medio", "temporal medio", "mtg"],
    disorderNote: "Processamento semântico e reconhecimento facial.",
    human: { image: "/cortesagitalimg/sagital0_human.png", x: 46.0, y: 56.0 },
    drawn: { image: "/cortesagitalimg/sagital0_drawn.png", x: 50.5, y: 53.5 },
  },
  {
    id: "sag-itg-0",
    cut: "sagittal",
    level: 0,
    displayName: "Giro temporal inferior",
    acceptedAnswers: ["giro temporal inferior", "temporal inferior", "itg"],
    disorderNote: "Via visual ventral e reconhecimento de formas e rostos.",
    human: { image: "/cortesagitalimg/sagital0_human.png", x: 54.5, y: 68.0 },
    drawn: { image: "/cortesagitalimg/sagital0_drawn.png", x: 58.5, y: 64.5 },
  },

  // Nível 1 (sagital1 - médio)
  {
    id: "sag-cpfdl-1",
    cut: "sagittal",
    level: 1,
    displayName: "Córtex pré-frontal dorsolateral (giro frontal médio)",
    acceptedAnswers: [
      "cortex pre frontal dorsolateral",
      "pre frontal dorsolateral",
      "cortex dorsolateral",
      "dorsolateral",
      "cpfdl",
      "dlpfc",
      "giro frontal medio",
      "frontal medio",
      "mfg",
      "cortex pre frontal",
    ],
    disorderNote: "Controle executivo e memória de trabalho (TDM, Esquizofrenia, TAG, TUS, TPB).",
    human: { image: "/cortesagitalimg/sagital1_human.png", x: 46.0, y: 22.0 },
    drawn: { image: "/cortesagitalimg/sagital1_drawn.png", x: 49.5, y: 22.0 },
  },
  {
    id: "sag-prg-1",
    cut: "sagittal",
    level: 1,
    displayName: "Giro pré-central",
    acceptedAnswers: ["giro pre central", "pre central", "cortex motor primario", "motor primario", "prg"],
    disorderNote: "Córtex motor primário, ligado ao retardo psicomotor na depressão.",
    human: { image: "/cortesagitalimg/sagital1_human.png", x: 56.0, y: 20.5 },
    drawn: { image: "/cortesagitalimg/sagital1_drawn.png", x: 59.5, y: 20.5 },
  },
  {
    id: "sag-spl-1",
    cut: "sagittal",
    level: 1,
    displayName: "Lóbulo parietal superior",
    acceptedAnswers: ["lobulo parietal superior", "parietal superior", "spl"],
    disorderNote: "Orientação visuoespacial e atenção executiva dorsal.",
    human: { image: "/cortesagitalimg/sagital1_human.png", x: 75.5, y: 32.0 },
    drawn: { image: "/cortesagitalimg/sagital1_drawn.png", x: 78.0, y: 31.5 },
  },
  {
    id: "sag-ins-1",
    cut: "sagittal",
    level: 1,
    displayName: "Ínsula",
    acceptedAnswers: ["insula", "cortex insular", "lobo da insula", "insula anterior", "ins"],
    disorderNote: "Interocepção, nojo visceral e fissura (TAG, TOC, TDM, TUS, TEI).",
    human: { image: "/cortesagitalimg/sagital1_human.png", x: 49.0, y: 44.0 },
    drawn: { image: "/cortesagitalimg/sagital1_drawn.png", x: 52.5, y: 43.0 },
  },
  {
    id: "sag-fug-1",
    cut: "sagittal",
    level: 1,
    displayName: "Giro fusiforme",
    acceptedAnswers: ["giro fusiforme", "fusiforme", "fug"],
    disorderNote: "Processamento de faces e expressões emocionais.",
    human: { image: "/cortesagitalimg/sagital1_human.png", x: 51.5, y: 62.5 },
    drawn: { image: "/cortesagitalimg/sagital1_drawn.png", x: 55.0, y: 60.5 },
  },
  {
    id: "sag-ofg-1",
    cut: "sagittal",
    level: 1,
    displayName: "Giros orbitofrontais (córtex orbitofrontal)",
    acceptedAnswers: [
      "giros orbitofrontais",
      "giro orbitofrontal",
      "cortex orbitofrontal",
      "orbitofrontal",
      "giros orbitais",
      "ofg",
      "cof",
      "ofc",
    ],
    disorderNote: "Avaliação de risco, punição e recompensa (TOC, TPAS, TC, TEI, TB, TDM).",
    human: { image: "/cortesagitalimg/sagital1_human.png", x: 32.5, y: 45.0 },
    drawn: { image: "/cortesagitalimg/sagital1_drawn.png", x: 37.5, y: 44.0 },
  },
  {
    id: "sag-ocg-1",
    cut: "sagittal",
    level: 1,
    displayName: "Giros occipitais",
    acceptedAnswers: ["giros occipitais", "giro occipital", "lobo occipital", "cortex occipital", "ocg"],
    disorderNote: "Processamento visual cortical.",
    human: { image: "/cortesagitalimg/sagital1_human.png", x: 78.0, y: 58.0 },
    drawn: { image: "/cortesagitalimg/sagital1_drawn.png", x: 81.0, y: 56.0 },
  },

  // Nível 2 (sagital2 - medial)
  {
    id: "sag-amg-2",
    cut: "sagittal",
    level: 2,
    displayName: "Amígdala",
    acceptedAnswers: ["amigdala", "corpo amigdaloide", "amygdala", "amg"],
    disorderNote: "Processamento de ameaça, medo e reatividade emocional (TAG, TPB, TPAS, TEI, TDM).",
    human: { image: "/cortesagitalimg/sagital2_human.png", x: 43.5, y: 51.0 },
    drawn: { image: "/cortesagitalimg/sagital2_drawn.png", x: 46.5, y: 50.0 },
  },
  {
    id: "sag-hi-2",
    cut: "sagittal",
    level: 2,
    displayName: "Hipocampo",
    acceptedAnswers: ["hipocampo", "formacao hipocampal", "hi", "hippocampus"],
    disorderNote: "Memória contextual e sensível ao cortisol crônico (TDM, TPB, Esquizofrenia, TB).",
    human: { image: "/cortesagitalimg/sagital2_human.png", x: 48.5, y: 52.5 },
    drawn: { image: "/cortesagitalimg/sagital2_drawn.png", x: 51.0, y: 51.5 },
  },
  {
    id: "sag-phg-2",
    cut: "sagittal",
    level: 2,
    displayName: "Giro para-hipocampal",
    acceptedAnswers: ["giro parahipocampal", "giro para hipocampal", "cortex parahipocampal", "parahipocampal", "phg"],
    disorderNote: "Integração de memória contextual junto ao hipocampo.",
    human: { image: "/cortesagitalimg/sagital2_human.png", x: 45.0, y: 58.5 },
    drawn: { image: "/cortesagitalimg/sagital2_drawn.png", x: 48.0, y: 57.5 },
  },
  {
    id: "sag-pu-2",
    cut: "sagittal",
    level: 2,
    displayName: "Putâmen",
    acceptedAnswers: ["putamen", "nucleo putamen", "pu", "estriado dorsal"],
    disorderNote: "Estriado dorsal ligado à automatização de hábitos (TUS, TOC).",
    human: { image: "/cortesagitalimg/sagital2_human.png", x: 47.5, y: 39.5 },
    drawn: { image: "/cortesagitalimg/sagital2_drawn.png", x: 50.0, y: 39.0 },
  },
  {
    id: "sag-gp-2",
    cut: "sagittal",
    level: 2,
    displayName: "Globo pálido",
    acceptedAnswers: ["globo palido", "nucleo palido", "palido", "gp"],
    disorderNote: "Saída subcortical dos núcleos da base no circuito CSTC (TOC).",
    human: { image: "/cortesagitalimg/sagital2_human.png", x: 50.0, y: 43.0 },
    drawn: { image: "/cortesagitalimg/sagital2_drawn.png", x: 52.5, y: 42.5 },
  },
  {
    id: "sag-sfg-2",
    cut: "sagittal",
    level: 2,
    displayName: "Giro frontal superior",
    acceptedAnswers: ["giro frontal superior", "frontal superior", "cortex frontal superior", "sfg"],
    disorderNote: "Planejamento e controle inibitório frontal (TB, TPB, TPAS, TC).",
    human: { image: "/cortesagitalimg/sagital2_human.png", x: 57.5, y: 20.5 },
    drawn: { image: "/cortesagitalimg/sagital2_drawn.png", x: 59.5, y: 20.5 },
  },
  {
    id: "sag-cb-2",
    cut: "sagittal",
    level: 2,
    displayName: "Cerebelo",
    acceptedAnswers: ["cerebelo", "cb", "cerebellum"],
    disorderNote: "Coordenação motora e modulação cognitivo-afetiva.",
    human: { image: "/cortesagitalimg/sagital2_human.png", x: 61.5, y: 57.5 },
    drawn: { image: "/cortesagitalimg/sagital2_drawn.png", x: 63.5, y: 56.5 },
  },
  {
    id: "sag-trlv-2",
    cut: "sagittal",
    level: 2,
    displayName: "Trígono do ventrículo lateral",
    acceptedAnswers: ["trigono do ventriculo lateral", "trigono", "atrio ventricular", "ventriculo lateral", "trlv"],
    disorderNote: "Confluência ventricular posterior dos cornos temporal e occipital.",
    human: { image: "/cortesagitalimg/sagital2_human.png", x: 64.5, y: 39.0 },
    drawn: { image: "/cortesagitalimg/sagital2_drawn.png", x: 66.5, y: 38.5 },
  },
  {
    id: "sag-olv-2",
    cut: "sagittal",
    level: 2,
    displayName: "Corno occipital do ventrículo lateral",
    acceptedAnswers: [
      "corno occipital do ventriculo lateral",
      "corno posterior do ventriculo lateral",
      "corno occipital",
      "corno posterior",
      "ventriculo lateral",
      "olv",
    ],
    disorderNote: "Extensão posterior do ventrículo lateral (dilatada na esquizofrenia).",
    human: { image: "/cortesagitalimg/sagital2_human.png", x: 74.5, y: 45.5 },
    drawn: { image: "/cortesagitalimg/sagital2_drawn.png", x: 76.0, y: 45.0 },
  },
];

export type RoteiroTopicId =
  | "tag"
  | "toc"
  | "tdm"
  | "bipolar"
  | "adiccao"
  | "esquizofrenia"
  | "tod"
  | "tei"
  | "tc"
  | "antissocial"
  | "borderline"
  | "personalidade_geral";

export interface RoteiroDef {
  id: string;
  label: string;
  topics: Array<{ id: RoteiroTopicId; label: string }>;
}

export const ROTEIROS: RoteiroDef[] = [
  {
    id: "r1",
    label: "roteiro 1",
    topics: [
      { id: "tag", label: "TAG" },
      { id: "toc", label: "TOC" },
    ],
  },
  {
    id: "r2",
    label: "roteiro 2",
    topics: [
      { id: "tdm", label: "TDM" },
      { id: "bipolar", label: "bipolar" },
      { id: "adiccao", label: "adicção" },
    ],
  },
  {
    id: "r3",
    label: "roteiro 3",
    topics: [{ id: "esquizofrenia", label: "esquizofrenia" }],
  },
  {
    id: "r4",
    label: "roteiro 4",
    topics: [
      { id: "tod", label: "TOD" },
      { id: "tei", label: "TEI" },
      { id: "tc", label: "TC" },
    ],
  },
  {
    id: "r5",
    label: "roteiro 5",
    topics: [
      { id: "antissocial", label: "antissocial" },
      { id: "borderline", label: "borderline" },
      { id: "personalidade_geral", label: "geral" },
    ],
  },
];

const CONCEPT_ROTEIRO_TOPICS: Record<string, RoteiroTopicId[]> = {
  cpfdl: ["tag", "tdm", "bipolar", "adiccao", "esquizofrenia", "tod", "tei", "tc", "borderline", "personalidade_geral"],
  cg: ["tag", "toc", "tdm", "bipolar", "adiccao", "esquizofrenia", "tod", "tei", "tc", "borderline", "personalidade_geral"],
  ins: ["tag", "toc", "tdm", "adiccao", "tei", "tc", "borderline", "personalidade_geral"],
  amg: ["tag", "toc", "tdm", "bipolar", "adiccao", "esquizofrenia", "tod", "tei", "tc", "antissocial", "borderline", "personalidade_geral"],
  hi: ["tag", "tdm", "bipolar", "adiccao", "esquizofrenia", "borderline", "personalidade_geral"],
  phg: ["tdm", "esquizofrenia", "borderline"],
  ent: ["tdm", "esquizofrenia"],
  cof: ["toc", "tdm", "bipolar", "adiccao", "tod", "tei", "tc", "antissocial", "borderline", "personalidade_geral"],
  ofg: ["toc", "tdm", "bipolar", "adiccao", "tod", "tei", "tc", "antissocial", "borderline", "personalidade_geral"],
  org: ["toc", "tdm", "bipolar", "adiccao", "tod", "tei", "tc", "antissocial", "borderline", "personalidade_geral"],
  cpfvm: ["tag", "tdm", "bipolar", "tod", "tei", "tc", "antissocial", "borderline", "personalidade_geral"],
  hcd: ["toc", "adiccao", "esquizofrenia", "tod", "tc"],
  pu: ["toc", "adiccao"],
  gp: ["toc", "adiccao"],
  th: ["toc", "tdm", "bipolar", "esquizofrenia"],
  sfg: ["bipolar", "tod", "tei", "tc", "antissocial", "borderline", "personalidade_geral"],
  ifg: ["toc", "adiccao", "esquizofrenia", "tod", "tei", "tc", "borderline"],
  stg: ["esquizofrenia", "antissocial"],
  ttg: ["esquizofrenia"],
  pte: ["esquizofrenia"],
  mtg: ["esquizofrenia", "tdm"],
  itg: ["esquizofrenia", "tdm"],
  fug: ["esquizofrenia", "antissocial", "borderline"],
  lv: ["esquizofrenia"],
  flv: ["esquizofrenia"],
  olv: ["esquizofrenia"],
  trlv: ["esquizofrenia"],
  gcc: ["tdm", "bipolar", "esquizofrenia"],
  hy: ["tag", "tdm", "bipolar", "adiccao", "tei", "borderline"],
  sn: ["adiccao", "esquizofrenia"],
  prg: ["tdm", "bipolar"],
  ang: ["tdm", "esquizofrenia"],
  smg: ["esquizofrenia", "antissocial", "borderline"],
  cb: ["bipolar", "esquizofrenia", "tod"],
};

export function getStructureConceptKey(id: string): string {
  return id.replace(/^sag-/, "").replace(/-\d+$/, "");
}

const CONCEPT_TOPIC_NOTES: Record<string, Partial<Record<RoteiroTopicId, string>>> = {
  cpfdl: {
    tag: "Apresenta hipoativação no controle executivo top-down, dificultando a inibição da preocupação excessiva e da hiper-reatividade límbica.",
    tdm: "Exibe hipoativação associada a déficit de memória de trabalho, lentificação cognitiva e menor modulação sobre circuitos de tristeza.",
    bipolar: "Mostra hipofunção executiva tanto na depressão quanto na mania, prejudicando a regulação emocional e o planejamento.",
    adiccao: "Sofre hipofunção progressiva, reduzindo o controle inibitório sobre a fissura e a tomada de decisão diante de pistas da substância.",
    esquizofrenia: "Apresenta hipofrontalidade marcada, diretamente ligada aos sintomas negativos, embotamento e déficits de função executiva.",
    tod: "Exibe menor recrutamento executivo para regulação da frustração e flexibilidade comportamental frente a regras.",
    tei: "Apresenta falha na modulação pré-frontal top-down sobre impulsos agressivos súbitos.",
    tc: "Mostra hipoativação em tarefas de planejamento e controle inibitório, favorecendo comportamentos de risco.",
    borderline: "Apresenta hipofunção durante estresse afetivo, perdendo a capacidade de frear respostas emocionais intensas da amígdala.",
    personalidade_geral: "Atua como eixo do controle cognitivo e da regulação emocional, frequentemente hipoativo em quadros com impulsividade ou desregulação afetiva.",
  },
  cg: {
    tag: "Mostra hiperatividade na porção anterior ligada ao monitoramento contínuo de ameaças e antecipação ansiosa.",
    toc: "Apresenta hiperativação persistente no circuito CSTC, gerando sensação contínua de erro, dúvida e incompletude.",
    tdm: "Exibe hiperatividade no cíngulo subgenual, correlacionada à dor emocional, ruminação e tristeza persistente.",
    bipolar: "Apresenta alteração de volume e conectividade entre cíngulo anterior e sistemas límbicos durante oscilações de humor.",
    adiccao: "Mostra ativação intensa diante de gatilhos de uso e falha no monitoramento de consequências negativas.",
    esquizofrenia: "Apresenta redução de volume e hipoativação no monitoramento de conflitos cognitivos e autoria do pensamento.",
    tod: "Exibe menor ativação na detecção de erros sociais e regulação da irritabilidade.",
    tei: "Mostra desacoplamento funcional com a amígdala, reduzindo o freio afetivo em episódios explosivos.",
    tc: "Apresenta hipoativação em áreas de empatia à dor alheia e monitoramento moral.",
    borderline: "Exibe hiper-reatividade à rejeição social e falha na regulação afetiva.",
    personalidade_geral: "Integra a detecção de erros e o processamento da dor social, modulando a intensidade das respostas afetivas.",
  },
  ins: {
    tag: "Apresenta hiperatividade interoceptiva, amplificando sinais autonômicos como taquicardia e falta de ar.",
    toc: "Mostra hiper-reatividade intensa sobretudo nos subtipos de contaminação, mediando a resposta visceral de nojo.",
    tdm: "Exibe hiperativação relacionada à dor psíquica, anedonia e percepção corporal negativa.",
    adiccao: "É ativada fortemente durante a fissura, integrando sensações viscerais que impulsionam a busca pela substância.",
    tei: "Participa da escalada autonômica e da percepção visceral imediata que precede explosões de raiva.",
    tc: "Apresenta hipoativação diante do sofrimento alheio, reduzindo a ressonância empática.",
    borderline: "Mostra hiper-reatividade a sinais de abandono e instabilidade interoceptiva.",
    personalidade_geral: "Converte estados viscerais em experiência emocional consciente, modulando nojo, empatia e reatividade corporal.",
  },
  amg: {
    tag: "Apresenta hiper-reatividade crônica a estímulos neutros ou ambíguos, sustentando o estado de hipervigilância.",
    toc: "Amplifica a percepção de ameaça e urgência diante de pensamentos intrusivos.",
    tdm: "Exibe hiperatividade sustentada para estímulos negativos e viés de memória emocional.",
    bipolar: "Mostra hiper-reatividade emocional com perda da modulação pré-frontal em episódios afetivos.",
    adiccao: "Responde intensamente a pistas condicionadas à droga, desencadeando fissura e recaída.",
    esquizofrenia: "Apresenta alteração estrutural e ativação anômala associada a interpretações paranoides de ameaça.",
    tod: "Exibe hiper-reatividade a frustrações e provocações percebidas.",
    tei: "Mostra hiper-reatividade aguda e desproporcional a estímulos interpessoais mínimos, disparando agressividade impulsiva.",
    tc: "Pode apresentar hiporreatividade ao medo e à punição em traços insensíveis-frios, ou hiper-reatividade em agressão reativa.",
    antissocial: "Apresenta hipoativação acentuada diante de estímulos de medo, punição e sofrimento alheio.",
    borderline: "Exibe hiper-reatividade intensa e retorno lento à linha de base após gatilhos de rejeição.",
    personalidade_geral: "Regula a detecção de ameaça e a intensidade da resposta emocional frente a estímulos sociais.",
  },
  hi: {
    tag: "Apresenta prejuízo na contextualização de segurança, favorecendo a generalização do medo.",
    tdm: "Sofre redução volumétrica associada à exposição crônica ao cortisol e à neurotoxicidade do estresse.",
    bipolar: "Mostra redução de volume ao longo dos episódios recorrentes, impactando memória episódica e regulação do eixo HPA.",
    adiccao: "Consolida memórias contextuais ligadas aos locais e rituais de uso da substância.",
    esquizofrenia: "Apresenta redução volumétrica precoce e desorganização sináptica que afetam memória declarativa e contexto.",
    borderline: "Costuma apresentar redução de volume ligada a traumas precoces e hiperatividade do eixo de estresse.",
    personalidade_geral: "Contextualiza memórias autobiográficas e participa do freio fisiológico sobre o eixo HPA.",
  },
  phg: {
    tdm: "Apresenta conectividade alterada com o hipocampo, reforçando a recuperação de memórias autobiográficas negativas.",
    esquizofrenia: "Exibe redução cortical e disfunção na integração de contexto espacial e mnemônico.",
    borderline: "Participa da codificação e recuperação fragmentada de memórias emocionais traumáticas.",
  },
  ent: {
    tdm: "Apresenta alteração de fluxo para o hipocampo, contribuindo para déficits de memória contextual.",
    esquizofrenia: "Mostra desorganização citoarquitetural precoce, prejudicando a entrada de informações no hipocampo.",
  },
  cof: {
    tag: "Atua na avaliação de risco, frequentemente superestimando probabilidades de dano.",
    toc: "Apresenta hiperatividade marcante no circuito CSTC, sustentando a sensação de perigo iminente e a compulsão.",
    tdm: "Exibe alteração metabólica ligada à ruminação sobre perdas e redução da sensibilidade à recompensa.",
    bipolar: "Mostra hipofunção na avaliação de risco e consequências, favorecendo impulsividade na mania.",
    adiccao: "Apresenta hipoatividade basal e perda de flexibilidade para mudar comportamento mesmo diante de prejuízos graves.",
    tod: "Mostra menor sensibilidade à punição e dificuldade em ajustar comportamento por regras.",
    tei: "Apresenta falha na inibição de respostas impulsivas frente à frustração.",
    tc: "Exibe hipoativação na avaliação de risco, recompensa e consequências sociais.",
    antissocial: "Apresenta hipofunção estrutural e funcional, levando à indiferença a punições e decisões impulsivas.",
    borderline: "Mostra menor controle sobre impulsos autodestrutivos e busca imediata de alívio afetivo.",
    personalidade_geral: "Media a avaliação de risco, punição e recompensa para ajustar o comportamento às normas sociais.",
  },
  cpfvm: {
    tag: "Apresenta menor eficiência para extinguir respostas condicionadas de medo e acalmar a amígdala.",
    tdm: "Mostra alteração metabólica ligada ao processamento autorreferencial negativo e desesperança.",
    bipolar: "Exibe falha na modulação límbica durante transições de humor.",
    tod: "Apresenta menor regulação afetiva diante de limites e frustrações.",
    tei: "Falha em exercer freio inibitório sobre a amígdala durante picos de raiva.",
    tc: "Exibe hipoativação em decisões morais e baixa resposta empática ao dano causado a terceiros.",
    antissocial: "Apresenta hipofunção acentuada no julgamento moral, empatia afetiva e inibição da amígdala.",
    borderline: "Mostra hipoatividade em contextos de estresse emocional, dificultando a extinção do medo de abandono.",
    personalidade_geral: "Integra empatia, decisão moral e extinção emocional por meio do freio direto sobre a amígdala.",
  },
  hcd: {
    toc: "Apresenta hiperatividade no estriado, falhando em filtrar pensamentos intrusivos e rituais motores.",
    adiccao: "Participa da transição do uso voluntário para a busca habitual e compulsiva pela substância.",
    esquizofrenia: "Mostra alteração dopaminérgica estriatal associada a sintomas positivos e resposta a antipsicóticos.",
    tod: "Apresenta alteração no processamento de recompensa e reforço comportamental.",
    tc: "Exibe alteração na sensibilidade à recompensa imediata em detrimento de metas futuras.",
  },
  pu: {
    toc: "Sustenta a automatização de rituais motores repetitivos no circuito estriato-palidal.",
    adiccao: "Assume o controle de hábitos motores automáticos de busca e consumo na fase crônica.",
  },
  gp: {
    toc: "Atua como via de saída desinibida dos núcleos da base, perpetuando o circuito reverberante para o tálamo.",
    adiccao: "Integra a via estriato-pálido-talâmica que consolida respostas motoras habituais à substância.",
  },
  th: {
    toc: "Recebe excesso de disparos do circuito estriatal e retransmite alarme contínuo ao córtex frontal.",
    tdm: "Apresenta alteração de volume e conectividade nos circuitos límbico-talâmicos do humor.",
    bipolar: "Mostra desregulação tálamo-cortical ligada a alterações de sono, energia e humor.",
    esquizofrenia: "Apresenta falha na filtragem sensorial (gating), permitindo sobrecarga de estímulos ao córtex.",
  },
  sfg: {
    bipolar: "Apresenta redução de ativação no planejamento motor e controle inibitório.",
    tod: "Exibe menor recrutamento no controle de oposição e regulação de comportamento.",
    tei: "Mostra menor controle executivo superior para frear reações motoras impulsivas.",
    tc: "Apresenta hipofunção ligada a planejamento pobre e impulsividade.",
    antissocial: "Exibe redução de volume e ativação pré-frontal associada a desinibição comportamental.",
    borderline: "Apresenta menor controle cognitivo superior durante crises afetivas.",
    personalidade_geral: "Participa do planejamento e do controle inibitório das ações voluntárias.",
  },
  ifg: {
    toc: "Mostra disfunção no freio motor e cognitivo necessário para interromper compulsões.",
    adiccao: "Apresenta hipoativação no controle inibitório motor diante de estímulos ligados ao uso.",
    esquizofrenia: "Exibe alteração estrutural e funcional ligada à organização da fala e controle inibitório.",
    tod: "Mostra menor ativação na inibição de respostas desafiadoras impulsivas.",
    tei: "Falha no freio inibitório motor durante episódios de descontrole agressivo.",
    tc: "Apresenta hipoativação no controle inibitório de comportamentos violadores de regras.",
    borderline: "Exibe menor capacidade de frear comportamentos impulsivos sob afeto negativo.",
  },
  stg: {
    esquizofrenia: "Apresenta redução volumétrica e hiperativação durante alucinações auditivas verbais.",
    antissocial: "Mostra alteração estrutural em áreas ligadas ao processamento de pistas sociais auditivas.",
  },
  ttg: {
    esquizofrenia: "Exibe redução cortical e ativação espontânea anômala associada a alucinações auditivas.",
  },
  pte: {
    esquizofrenia: "Apresenta perda da assimetria hemisférica habitual e redução de volume ligada a distúrbios formais do pensamento.",
  },
  mtg: {
    esquizofrenia: "Mostra alteração na integração semântica e no processamento de fala.",
    tdm: "Apresenta alteração de conectividade no processamento emocional de linguagem e faces.",
  },
  itg: {
    esquizofrenia: "Exibe redução de conectividade visual ventral, prejudicando reconhecimento de expressões.",
    tdm: "Apresenta viés na percepção de expressões faciais negativas.",
  },
  fug: {
    esquizofrenia: "Apresenta redução volumétrica e hipoativação no reconhecimento de faces e emoções.",
    antissocial: "Mostra menor ativação ao processar expressões faciais de medo e tristeza.",
    borderline: "Exibe hiper-reatividade a expressões faciais neutras ou ambíguas interpretadas como hostis.",
  },
  lv: {
    esquizofrenia: "Apresenta alargamento ventricular como reflexo da perda de volume parenquimatoso adjacente.",
  },
  flv: {
    esquizofrenia: "Mostra dilatação associada à redução volumétrica frontal e estriatal.",
  },
  olv: {
    esquizofrenia: "Apresenta alargamento posterior correlacionado à atrofia parieto-occipital.",
  },
  trlv: {
    esquizofrenia: "Exibe dilatação ventricular na confluência temporo-occipital.",
  },
  gcc: {
    tdm: "Apresenta redução de integridade da substância branca conectando os córtices pré-frontais.",
    bipolar: "Mostra alteração microestrutural nas fibras inter-hemisféricas frontais.",
    esquizofrenia: "Exibe redução de conectividade inter-hemisférica pré-frontal.",
  },
  hy: {
    tag: "Mantém ativação sustentada do eixo HPA e resposta autonômica de alerta.",
    tdm: "Apresenta hiperatividade do eixo HPA, elevando cortisol e desregulando sono e apetite.",
    bipolar: "Coordena alterações circadianas, de sono e energia entre fases de mania e depressão.",
    adiccao: "Participa da resposta de estresse na abstinência que precipita recaídas.",
    tei: "Media a descarga autonômica intensa durante explosões de raiva.",
    borderline: "Apresenta sensibilização do eixo HPA por trauma precoce, amplificando a reatividade ao estresse.",
  },
  sn: {
    adiccao: "Integra a sinalização dopaminérgica que reforça hábitos motores ligados à droga.",
    esquizofrenia: "Apresenta hiperatividade dopaminérgica pré-sináptica projetada ao estriado nos sintomas positivos.",
  },
  prg: {
    tdm: "Apresenta hipoativação associada ao retardo psicomotor na depressão grave.",
    bipolar: "Mostra hipoativação na depressão e hiperexcitabilidade motora na mania.",
  },
  ang: {
    tdm: "Integra a rede de modo padrão hiperativa durante a ruminação depressiva.",
    esquizofrenia: "Apresenta alteração de conectividade na integração semântica e de autopercepção.",
  },
  smg: {
    esquizofrenia: "Mostra alteração na distinção entre estímulos próprios e externos.",
    antissocial: "Apresenta menor ativação em tarefas de tomada de perspectiva e empatia cognitiva.",
    borderline: "Exibe desregulação na leitura de intenções sociais sob estresse.",
  },
  cb: {
    bipolar: "Apresenta alteração volumétrica no verme e hemisférios ligada à modulação afetiva.",
    esquizofrenia: "Mostra dismetria cognitiva por falha na conectividade córtico-cerebelo-talâmica.",
    tod: "Apresenta alteração na modulação inibitória e regulação comportamental.",
  },
};

export function getRoteiroStructureNote(structureId: string, topics: RoteiroTopicId[]): string | null {
  const concept = getStructureConceptKey(structureId);
  const alias = concept === "ofg" || concept === "org" ? "cof" : concept;
  const map = CONCEPT_TOPIC_NOTES[alias];
  if (!map) return null;

  for (const t of topics) {
    const note = map[t];
    if (note) return note;
  }
  return null;
}

export function getStructuresForTopics(topics: RoteiroTopicId[]): StructureItem[] {
  if (topics.length === 0) return [];
  const topicSet = new Set<RoteiroTopicId>(topics);
  const seenConcepts = new Set<string>();
  const combined = [...AXIAL_STRUCTURES, ...SAGITTAL_STRUCTURES];

  return combined.filter((item) => {
    const concept = getStructureConceptKey(item.id);
    if (seenConcepts.has(concept)) return false;
    const itemTopics = CONCEPT_ROTEIRO_TOPICS[concept];
    if (!itemTopics) return false;
    if (!itemTopics.some((t) => topicSet.has(t))) return false;
    seenConcepts.add(concept);
    return true;
  });
}
