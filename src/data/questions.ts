export interface PointMarker {
  x: number;
  y: number;
}

export interface NeuroQuestion {
  id: number;
  cut?: "axial" | "sagittal";
  disorder: string;
  image: string;
  marker: PointMarker;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export const AXIAL_QUESTIONS: NeuroQuestion[] = [
  {
    id: 1,
    disorder: "Transtorno Obsessivo-Compulsivo",
    image: "/corteaxialimg/axial1_human.png",
    marker: { x: 40.0, y: 41.5 },
    prompt:
      "Um homem de 24 anos procura atendimento ambulatorial após dois anos apresentando pensamentos intrusivos recorrentes de que deixou o registro do gás aberto ou a porta destrancada. Para aliviar a angústia, realiza rituais repetitivos de verificação que consomem cerca de três horas por dia e já provocaram atrasos frequentes no trabalho, embora reconheça o caráter excessivo das dúvidas. No circuito córtico-estriado-tálamo-cortical, assinale a estrutura apontada e sua alteração:",
    options: [
      "Área estriada com redução do metabolismo visual primário",
      "Cabeça do núcleo caudado com falha na filtragem de impulsos",
      "Tálamo com bloqueio completo dos estímulos motores frontais",
      "Giro do cíngulo com atrofia progressiva do polo occipital",
    ],
    correctIndex: 1,
    explanation:
      "A cabeça do núcleo caudado (HCd) compõe o estriado e falha em filtrar pensamentos intrusivos no TOC.",
  },
  {
    id: 2,
    disorder: "Esquizofrenia",
    image: "/corteaxialimg/axial1_drawn.png",
    marker: { x: 56.8, y: 53.0 },
    prompt:
      "Rapaz de 21 anos, estudante universitário, evolui nos últimos oito meses com isolamento social progressivo, queda acentuada do rendimento acadêmico, discurso tangencial e desorganizado, além de queixa persistente de que ruídos cotidianos e conversas distantes invadem sua mente sem filtro, gerando sobrecarga perceptiva intensa. Considerando o déficit de gating sensorial, assinale a estrutura destacada:",
    options: [
      "Tálamo por falha na filtragem e retransmissão sensorial",
      "Giro frontal superior por hiperatividade executiva sustentada",
      "Giro temporal superior por redução da via piramidal",
      "Esplênio do corpo caloso por hiperativação do sistema límbico",
    ],
    correctIndex: 0,
    explanation:
      "O tálamo (Th) atua como estação de filtragem sensorial (gating), comprometida na esquizofrenia.",
  },
  {
    id: 3,
    disorder: "Transtorno Depressivo Maior",
    image: "/corteaxialimg/axial1_human.png",
    marker: { x: 45.9, y: 26.8 },
    prompt:
      "Mulher de 36 anos relata que há quatro meses sente tristeza profunda na maior parte do dia, perda acentuada de prazer em atividades que antes apreciava, despertar precoce, fadiga matinal, sentimentos de culpa desproporcionais e dor emocional contínua, com afastamento de amigos e queda na produtividade profissional. Estudos funcionais apontam hiperatividade na porção subgenual da estrutura marcada:",
    options: [
      "Giro occipital ligado ao processamento visual secundário",
      "Giro frontal inferior ligado à articulação motora da fala",
      "Ínsula anterior com hipoatividade interoceptiva crônica",
      "Giro do cíngulo ligado à regulação afetiva e dor emocional",
    ],
    correctIndex: 3,
    explanation:
      "O giro do cíngulo anterior (CG) apresenta hiperatividade em episódios depressivos graves.",
  },
  {
    id: 4,
    disorder: "Transtorno de Ansiedade Generalizada",
    image: "/corteaxialimg/axial2_drawn.png",
    marker: { x: 29.7, y: 36.2 },
    prompt:
      "Paciente de 29 anos convive há mais de quatorze meses com preocupação excessiva e difícil de controlar envolvendo finanças, saúde familiar e prazos cotidianos. Queixa-se ainda de tensão cervical constante, sudorese palmar, sono não reparador e percepção amplificada dos próprios batimentos cardíacos mesmo em repouso. O achado neurobiológico compatível com o ponto marcado corresponde à:",
    options: [
      "Área somatossensorial primária por sensibilidade tátil aumentada",
      "Porção posterior do cíngulo por hipoatividade do eixo motor",
      "Ínsula por hiperatividade interoceptiva dos sinais corporais",
      "Cabeça do putâmen por bloqueio da resposta autonômica",
    ],
    correctIndex: 2,
    explanation:
      "A ínsula (Ins) monitora a interocepção e encontra-se hiperativa no TAG, amplificando sinais físicos de ansiedade.",
  },
  {
    id: 5,
    disorder: "Transtorno Bipolar",
    image: "/corteaxialimg/axial1_drawn.png",
    marker: { x: 39.8, y: 16.0 },
    prompt:
      "Paciente de 27 anos apresenta histórico de quatro anos alternando semanas em que dorme apenas duas horas por noite sem sentir cansaço, fala rapidamente, envolve-se em múltiplos projetos grandiosos e faz gastos impulsivos, com fases subsequentes de prostração intensa e apatia por meses. Durante a mania, ocorre perda do controle inibitório descendente na região destacada:",
    options: [
      "Córtex pré-frontal superior com hipofunção modulatória",
      "Giro do cíngulo posterior com hiperatividade visual",
      "Tálamo medial com ausência de conexão subcortical",
      "Pré-cúneo parietal com perda da coordenação cerebelar",
    ],
    correctIndex: 0,
    explanation:
      "O córtex pré-frontal superior/dorsolateral (SFG) perde capacidade modulatória top-down sobre o sistema límbico.",
  },
  {
    id: 6,
    disorder: "Transtorno de Personalidade Borderline",
    image: "/corteaxialimg/axial2_human.png",
    marker: { x: 36.5, y: 63.0 },
    prompt:
      "Jovem de 22 anos, com histórico de negligência e trauma infantil precoce, relata instabilidade intensa em relacionamentos desde o fim da adolescência, medo angustiante de abandono e reações de pânico diante de pequenos atrasos de pessoas próximas, confundindo situações atuais seguras com experiências aversivas passadas. Observa-se redução volumétrica na estrutura apontada:",
    options: [
      "Verme do cerebelo responsável pelo equilíbrio axial",
      "Hipocampo responsável por contextualizar memórias emocionais",
      "Giro do cíngulo responsável pelo controle executivo",
      "Giro pré-central responsável pela motricidade voluntária",
    ],
    correctIndex: 1,
    explanation:
      "O hipocampo (Hi) costuma apresentar redução volumétrica associada a traumas precoces no TPB.",
  },
  {
    id: 7,
    disorder: "Transtorno de Personalidade Antissocial",
    image: "/corteaxialimg/axial2_drawn.png",
    marker: { x: 24.4, y: 26.2 },
    prompt:
      "Homem de 31 anos acumula histórico desde os 15 anos de violações recorrentes de normas sociais, envolvimento em brigas por impulsividade, instabilidade laboral e incapacidade de modificar sua conduta mesmo após advertências e sanções legais repetidas. Qual estrutura pré-frontal deficitária na avaliação de consequências está apontada?",
    options: [
      "Giro temporal médio ligado ao léxico semântico",
      "Giro pós-central com hiperreatividade somestésica",
      "Córtex orbitofrontal ligado à avaliação de risco",
      "Esplênio do corpo caloso ligado à via occipital",
    ],
    correctIndex: 2,
    explanation:
      "A parte orbital do giro frontal inferior / córtex orbitofrontal (IFGOr) regula controle de impulsos e punições.",
  },
  {
    id: 8,
    disorder: "Transtorno Obsessivo-Compulsivo",
    image: "/corteaxialimg/axial1_human.png",
    marker: { x: 28.7, y: 47.2 },
    prompt:
      "Estudante de 19 anos relata que há cerca de três anos evita tocar em maçanetas, dinheiro ou corrimãos públicos devido a uma sensação física imediata de repulsa e contaminação. Lava as mãos dezenas de vezes ao dia com água quente até causar fissuras dolorosas na pele. Registrou-se hiperreatividade ao nojo na região destacada:",
    options: [
      "Ínsula por processamento visceral exacerbado de nojo",
      "Cabeça do caudado por hipoatividade do filtro estriatal",
      "Tálamo por redução da transmissão de alerta frontal",
      "Giro pré-central por planejamento motor voluntário",
    ],
    correctIndex: 0,
    explanation:
      "A ínsula (Ins) é hiper-reativa no TOC com sintomas de contaminação, mediando a resposta visceral de nojo.",
  },
  {
    id: 9,
    disorder: "Esquizofrenia",
    image: "/corteaxialimg/axial1_drawn.png",
    marker: { x: 14.3, y: 63.2 },
    prompt:
      "Paciente de 25 anos procura emergência acompanhado da família após seis meses relatando ouvir nitidamente vozes que comentam seus atos em terceira pessoa durante o dia inteiro, acompanhadas de embotamento afetivo, redução da fala espontânea e afastamento do trabalho. Qual área cortical associativa diretamente ligada a esse sintoma positivo está apontada?",
    options: [
      "Giro pós-central da região parietal anterior",
      "Giro do cíngulo da regulação visceral do apetite",
      "Corno frontal produtor do líquido cefalorraquidiano",
      "Giro temporal superior da percepção auditivo-verbal",
    ],
    correctIndex: 3,
    explanation:
      "Alterações no giro temporal superior (STG) correlacionam-se diretamente às alucinações auditivas na esquizofrenia.",
  },
  {
    id: 10,
    disorder: "Transtorno Depressivo Maior",
    image: "/corteaxialimg/axial2_drawn.png",
    marker: { x: 64.8, y: 60.5 },
    prompt:
      "Paciente de 42 anos com histórico de três episódios depressivos graves nos últimos seis anos, associados a estresse ocupacional crônico e hipercortisolemia persistente, queixa-se de esquecimento recente e dificuldade para consolidar novas informações. Observa-se atrofia dendrítica e queda da neurogênese na estrutura apontada:",
    options: [
      "Giro supramarginal ligado ao processamento fonológico",
      "Hipocampo por neurotoxicidade ligada ao cortisol crônico",
      "Córtex orbitofrontal por hiperatividade dopaminérgica",
      "Putâmen por hiperativação do tônus extrapiramidal",
    ],
    correctIndex: 1,
    explanation:
      "O hipocampo (Hi) sofre redução volumétrica e queda da neurogênese sob estresse e cortisol elevados na depressão.",
  },
  {
    id: 11,
    disorder: "Transtorno Obsessivo-Compulsivo",
    image: "/corteaxialimg/axial2_human.png",
    marker: { x: 22.5, y: 26.2 },
    prompt:
      "Durante exame funcional de um paciente de 30 anos que apresenta há cinco anos necessidade compulsiva de alinhar livros e talheres em ângulos exatos, sob pena de intensa angústia antecipatória, observou-se hipermetabolismo persistente no circuito fronto-estriatal. Qual alteração frontal está apontada?",
    options: [
      "Córtex orbitofrontal com hiperatividade na avaliação de risco",
      "Córtex orbitofrontal com hipoatividade por atrofia senil",
      "Giro occipital com processamento da visão cromática",
      "Giro temporal superior com decodificação auditiva",
    ],
    correctIndex: 0,
    explanation:
      "No TOC, há hiperatividade (e não hipoatividade) do córtex orbitofrontal (IFGOr/COF), gerando sensação persistente de erro/ameaça.",
  },
  {
    id: 12,
    disorder: "Transtorno Depressivo Maior",
    image: "/corteaxialimg/axial1_human.png",
    marker: { x: 68.5, y: 21.5 },
    prompt:
      "Homem de 34 anos apresenta há cinco meses lentificação acentuada do pensamento, perda de memória de trabalho, indecisão paralisante diante de tarefas simples e apatia severa que o impediu de manter sua rotina profissional. A neuroimagem funcional evidencia redução metabólica na estrutura apontada:",
    options: [
      "Córtex pré-frontal dorsolateral com hiperatividade maníaca",
      "Córtex pré-frontal dorsolateral com hipofunção executiva",
      "Giro do cíngulo com hipoatividade do sistema visual",
      "Núcleo caudado com hiperfiltração de estímulos",
    ],
    correctIndex: 1,
    explanation:
      "Na depressão maior, o córtex pré-frontal dorsolateral (MFG/CPFdl) apresenta hipoatividade, explicando déficits executivos e apatia.",
  },
  {
    id: 13,
    disorder: "Transtorno de Personalidade Antissocial",
    image: "/corteaxialimg/axial2_drawn.png",
    marker: { x: 48.0, y: 23.5 },
    prompt:
      "Indivíduo de 29 anos apresenta desde a juventude padrão duradouro de manipulação interpessoal, mentiras frequentes para obter vantagens, ausência de remorso após prejudicar familiares e decisões morais frias. Exames funcionais mostram hipofunção na região medial apontada:",
    options: [
      "Córtex pré-frontal ventromedial com hiperatividade moral",
      "Giro pós-central com integração tátil contralateral",
      "Córtex pré-frontal ventromedial com déficit de empatia",
      "Hipocampo com hiperativação do eixo de medo",
    ],
    correctIndex: 2,
    explanation:
      "O córtex pré-frontal ventromedial (CPFvm) media julgamento moral e empatia; sua hipofunção marca o TPAS.",
  },
  {
    id: 14,
    disorder: "Transtorno de Personalidade Borderline",
    image: "/corteaxialimg/axial2_human.png",
    marker: { x: 48.5, y: 23.5 },
    prompt:
      "Paciente de 25 anos procura atendimento após múltiplos episódios recentes de autolesão e explosões emocionais intensas diante de frustrações cotidianas, associados à hiperreatividade da amígdala. O que ocorre na região medial apontada que explica a perda do freio emocional?",
    options: [
      "Hipoatividade do córtex pré-frontal ventromedial",
      "Hiperatividade do córtex pré-frontal ventromedial",
      "Hipertonia do verme cerebelar sobre os membros",
      "Déficit lexical no giro temporal médio",
    ],
    correctIndex: 0,
    explanation:
      "No TPB, há hipoatividade do córtex pré-frontal ventromedial em conter a hiper-reatividade da amígdala.",
  },
  {
    id: 15,
    disorder: "Esquizofrenia",
    image: "/corteaxialimg/axial1_drawn.png",
    marker: { x: 69.5, y: 21.5 },
    prompt:
      "Jovem de 23 anos com diagnóstico há três anos e predomínio de sintomas negativos persistentes, incluindo alogia, abulia, dificuldade de planejamento e embotamento afetivo intenso, apresenta menor densidade de espinhas dendríticas e hipofrontalidade na região apontada:",
    options: [
      "Giro pré-central com hiperexcitabilidade piramidal",
      "Ínsula posterior com hiperatividade de nojo",
      "Giro occipital com perda do campo visual nasal",
      "Córtex pré-frontal dorsolateral com déficit cognitivo",
    ],
    correctIndex: 3,
    explanation:
      "A hipofrontalidade no córtex pré-frontal dorsolateral (MFG/CPFdl) sustenta sintomas negativos e déficits cognitivos na esquizofrenia.",
  },
  {
    id: 16,
    disorder: "Transtorno de Ansiedade Generalizada",
    image: "/corteaxialimg/axial1_human.png",
    marker: { x: 68.5, y: 21.5 },
    prompt:
      "Mulher de 38 anos refere que há dois anos não consegue interromper cenários catastróficos mentais mesmo durante momentos de lazer, apresentando insônia inicial e cansaço diurno. No circuito da preocupação, qual alteração ocorre na estrutura pré-frontal destacada?",
    options: [
      "Falha modulatória do córtex pré-frontal dorsolateral",
      "Excesso de inibição GABAérgica no córtex dorsolateral",
      "Desconexão visual primária no núcleo talâmico",
      "Hiperplasia hipocampal por estresse agudo",
    ],
    correctIndex: 0,
    explanation:
      "No TAG, o córtex pré-frontal dorsolateral (MFG) falha em exercer regulação inibitória eficaz sobre a amígdala.",
  },
  {
    id: 17,
    disorder: "Transtorno Bipolar",
    image: "/corteaxialimg/axial2_drawn.png",
    marker: { x: 76.5, y: 26.2 },
    prompt:
      "Durante episódio maníaco com duração de três semanas, um paciente de 32 anos contrai empréstimos elevados, dirige em alta velocidade e se expõe a riscos financeiros graves sem ponderar perdas futuras. Qual região apontada apresenta disfunção na avaliação de consequências?",
    options: [
      "Giro pós-central com redução da sensibilidade térmica",
      "Córtex orbitofrontal com perda de freio impulsivo",
      "Córtex orbitofrontal com hipercontrole de recompensas",
      "Giro temporal superior com hiperatividade auditiva",
    ],
    correctIndex: 1,
    explanation:
      "A disfunção do córtex orbitofrontal (IFGOr/COF) na mania compromete a avaliação de risco e o freio comportamental.",
  },
  {
    id: 18,
    disorder: "Transtorno Depressivo Maior",
    image: "/corteaxialimg/axial2_human.png",
    marker: { x: 78.0, y: 26.2 },
    prompt:
      "Paciente de 45 anos em episódio depressivo moderado a grave há seis meses mantém ruminação negativa constante sobre erros passados e não demonstra resposta hedônica diante de recompensas ou notícias positivas. A estrutura apontada participa diretamente da valência emocional:",
    options: [
      "Giro pré-central ligado ao comando motor distal",
      "Esplênio caloso ligado à transferência visual",
      "Córtex orbitofrontal ligado à valência afetiva",
      "Verme do cerebelo ligado à coordenação da marcha",
    ],
    correctIndex: 2,
    explanation:
      "O córtex orbitofrontal (IFGOr) participa do processamento de recompensa e valência emocional, alterado na depressão.",
  },
  {
    id: 19,
    disorder: "Transtorno Obsessivo-Compulsivo",
    image: "/corteaxialimg/axial1_drawn.png",
    marker: { x: 56.8, y: 53.0 },
    prompt:
      "Em paciente com quadro grave de rituais compulsivos há mais de cinco anos, o sinal de alarme permanece ligado mesmo imediatamente após a conclusão do ritual, mantendo urgência contínua. Qual alteração ocorre na estrutura subcortical apontada?",
    options: [
      "Tálamo com hipoatividade que bloqueia o córtex frontal",
      "Tálamo com hiperatividade que amplifica o sinal de alerta",
      "Hipocampo com hiperplasia por excesso de cortisol",
      "Giro occipital com desinibição visual primária",
    ],
    correctIndex: 1,
    explanation:
      "No TOC, o tálamo (Th) fica hiperativado (não hipoativo), retransmitindo em excesso o alarme ao córtex frontal.",
  },
  {
    id: 20,
    disorder: "Transtorno Obsessivo-Compulsivo",
    image: "/corteaxialimg/axial1_human.png",
    marker: { x: 45.9, y: 26.8 },
    prompt:
      "Paciente de 26 anos relata angústia imediata e sensação persistente de que algo ficou errado ou incompleto ao fechar a porta ou desligar aparelhos, exigindo repetição do ato até sentir alívio breve. Qual alteração funcional na estrutura apontada explica esse sintoma?",
    options: [
      "Hipoatividade do giro do cíngulo na detecção de erro",
      "Hiperatividade da via piramidal no giro pré-central",
      "Hiperatividade do giro do cíngulo na detecção de erro",
      "Déficit semântico no giro temporal médio",
    ],
    correctIndex: 2,
    explanation:
      "No TOC, o giro do cíngulo anterior (CG) é hiperativo, gerando sensação constante de erro ou incompletude.",
  },
  {
    id: 21,
    disorder: "Transtorno de Ansiedade Generalizada",
    image: "/corteaxialimg/axial1_drawn.png",
    marker: { x: 47.9, y: 26.8 },
    prompt:
      "Mulher de 30 anos apresenta há dois anos apreensão contínua, irritabilidade e dificuldade em regular o estado de alerta diante de estímulos neutros do dia a dia, com prejuízo no sono e concentração. Assinale o papel da estrutura medial destacada:",
    options: [
      "Giro do cíngulo com modulação deficiente sobre a amígdala",
      "Giro do cíngulo com hiperinibição GABAérgica completa",
      "Núcleo caudado com perda da função motora ocular",
      "Giro pós-central com hiperalgesia de origem talâmica",
    ],
    correctIndex: 0,
    explanation:
      "O córtex cingulado anterior (CG) integra o circuito de preocupação e falha em modular a amígdala no TAG.",
  },
  {
    id: 22,
    disorder: "Transtorno Bipolar",
    image: "/corteaxialimg/axial1_human.png",
    marker: { x: 45.9, y: 26.8 },
    prompt:
      "Paciente com diagnóstico de transtorno do humor há seis anos passa por rápida transição entre euforia agitada e depressão profunda, evidenciando falha de comunicação frontolímbica. Qual estrutura medial apontada perde eficácia ao tentar frear a amígdala?",
    options: [
      "Giro occipital com perda de acuidade visual",
      "Giro do cíngulo anterior com falha regulatória afetiva",
      "Giro do cíngulo anterior com hiperinibição emocional",
      "Giro supramarginal com déficit de leitura",
    ],
    correctIndex: 1,
    explanation:
      "No Transtorno Bipolar, o giro do cíngulo anterior (CG) apresenta redução da eficácia regulatória sobre a amígdala.",
  },
  {
    id: 23,
    disorder: "Transtorno de Personalidade Antissocial",
    image: "/corteaxialimg/axial2_human.png",
    marker: { x: 33.8, y: 36.2 },
    prompt:
      "Indivíduo de 28 anos com traços antissociais marcados não demonstra desconforto autonômico nem alteração da frequência cardíaca ao presenciar imagens ou situações reais de sofrimento físico alheio. Qual estrutura cortical profunda e sua alteração correspondem ao ponto marcado?",
    options: [
      "Ínsula com hiperatividade empática exagerada",
      "Giro pré-central com apraxia ideomotora",
      "Ínsula com déficit na simulação da dor alheia",
      "Esplênio caloso com desconexão auditiva",
    ],
    correctIndex: 2,
    explanation:
      "Anormalidades na ínsula (Ins) prejudicam a empatia visceral e o processamento da dor alheia no TPAS.",
  },
  {
    id: 24,
    disorder: "Transtorno Depressivo Maior",
    image: "/corteaxialimg/axial2_drawn.png",
    marker: { x: 29.7, y: 36.2 },
    prompt:
      "Paciente de 40 anos em episódio depressivo grave há sete meses apresenta dores somáticas difusas sem causa orgânica periférica, exaustão física acentuada e foco interno exagerado no próprio mal-estar corporal. Evidenciou-se hiperatividade em:",
    options: [
      "Ínsula anterior com foco interoceptivo em dor e fadiga",
      "Ínsula anterior com hipoatividade a estímulos aversivos",
      "Giro pós-central com perda da propriocepção consciente",
      "Verme do cerebelo com ataxia axial de tronco",
    ],
    correctIndex: 0,
    explanation:
      "Na depressão maior, a ínsula anterior (Ins) fica hiperativa diante de dor física/social e ruminação interoceptiva.",
  },
  {
    id: 25,
    disorder: "Esquizofrenia",
    image: "/corteaxialimg/axial2_human.png",
    marker: { x: 66.5, y: 36.2 },
    prompt:
      "Paciente de 24 anos relata há dez meses que seus próprios pensamentos parecem inseridos em sua cabeça por agentes externos, evidenciando perda da fronteira entre experiências internas e externas por falha na rede de saliência. Assinale a estrutura apontada:",
    options: [
      "Giro frontal superior com hiperatividade motora",
      "Ínsula com falha na distinção entre eu e externo",
      "Ínsula com aumento da filtragem sensorial talâmica",
      "Giro occipital com cegueira cortical parcial",
    ],
    correctIndex: 1,
    explanation:
      "Disfunções na ínsula (Ins) afetam a autoconsciência e a distinção entre estímulos internos e externos na esquizofrenia.",
  },
  {
    id: 26,
    disorder: "Esquizofrenia",
    image: "/corteaxialimg/axial2_drawn.png",
    marker: { x: 32.9, y: 63.0 },
    prompt:
      "No primeiro surto psicótico de um jovem de 20 anos com quatro meses de evolução de ideias persecutórias estruturadas, nota-se hiperatividade intrínseca em repouso acompanhada de redução volumétrica progressiva nesta estrutura temporal medial, distorcendo o contexto dos estímulos:",
    options: [
      "Giro pré-central com redução de força contralateral",
      "Hipocampo com hipoatividade e preservação sináptica",
      "Hipocampo com desorganização e hiperatividade basal",
      "Córtex orbitofrontal com hipercontrole emocional",
    ],
    correctIndex: 2,
    explanation:
      "Na esquizofrenia, o hipocampo (Hi) mostra redução volumétrica e hiperatividade intrínseca que distorce o contexto sensorial.",
  },
  {
    id: 27,
    disorder: "Transtorno Bipolar",
    image: "/corteaxialimg/axial2_human.png",
    marker: { x: 63.9, y: 60.5 },
    prompt:
      "Paciente de 39 anos com mais de dez anos de evolução de episódios afetivos recorrentes e múltiplas internações apresenta queda de fatores neurotróficos como o BDNF e prejuízo progressivo da plasticidade sináptica na estrutura límbica destacada:",
    options: [
      "Giro temporal superior com perda da fala fluente",
      "Giro pós-central com hiperestesia periférica",
      "Núcleo caudado com aumento por neurogênese",
      "Hipocampo com redução de plasticidade e BDNF",
    ],
    correctIndex: 3,
    explanation:
      "No Transtorno Bipolar, o hipocampo (Hi) sofre redução de BDNF e plasticidade proporcional à recorrência de episódios.",
  },
  {
    id: 28,
    disorder: "Transtorno de Personalidade Borderline",
    image: "/corteaxialimg/axial1_drawn.png",
    marker: { x: 39.8, y: 16.0 },
    prompt:
      "Paciente de 26 anos relata anos de impulsividade marcada, mudanças súbitas de humor ao longo do mesmo dia e incapacidade de desacelerar reações emocionais intensas diante de conflitos interpessoais. Observou-se hipoatividade de controle cognitivo na região apontada:",
    options: [
      "Córtex pré-frontal dorsolateral com falha regulatória",
      "Córtex pré-frontal dorsolateral com hiperatividade inibitória",
      "Giro occipital com alteração da percepção espacial",
      "Corno occipital com dilatação por hipertensão craniana",
    ],
    correctIndex: 0,
    explanation:
      "No TPB, o córtex pré-frontal (SFG/CPF) apresenta hipoatividade no controle cognitivo top-down sobre o sistema límbico.",
  },
  {
    id: 29,
    disorder: "Transtorno Obsessivo-Compulsivo",
    image: "/corteaxialimg/axial2_drawn.png",
    marker: { x: 76.5, y: 26.2 },
    prompt:
      "Paciente de 31 anos passa mais de duas horas toda noite verificando janelas e fechaduras por medo catastrófico de invasão, apesar de morar em andar alto com portaria. Exames funcionais apontam hiperativação da via fronto-estriatal a partir da região destacada:",
    options: [
      "Giro temporal médio com perda de memória episódica",
      "Córtex orbitofrontal com hiperatividade de ameaça",
      "Córtex orbitofrontal com hipofunção e apatia",
      "Verme cerebelar com hipermetria dos movimentos",
    ],
    correctIndex: 1,
    explanation:
      "O córtex orbitofrontal (IFGOr/COF) está hiperativo no TOC, mantendo o alarme de ameaça constantemente ativado.",
  },
  {
    id: 30,
    disorder: "Transtorno de Personalidade Antissocial",
    image: "/corteaxialimg/axial1_human.png",
    marker: { x: 38.1, y: 16.0 },
    prompt:
      "Homem de 35 anos com histórico desde os 16 anos de agressividade impulsiva, desrespeito a regras laborais e incapacidade de planejar consequências futuras apresenta redução volumétrica frontal na ressonância estrutural. Qual estrutura está marcada?",
    options: [
      "Giro pré-central com paralisia espástica distal",
      "Giro do cíngulo com hiperatividade de culpa moral",
      "Córtex pré-frontal superior com déficit executivo",
      "Tálamo com hiperfiltração de estímulos dolorosos",
    ],
    correctIndex: 2,
    explanation:
      "Reduções estruturais e funcionais no córtex pré-frontal (SFG/CPF) associam-se à impulsividade e baixa previsão de consequências no TPAS.",
  },
  {
    id: 31,
    disorder: "Transtorno de Conduta",
    image: "/corteaxialimg/axial2_drawn.png",
    marker: { x: 24.4, y: 26.2 },
    prompt:
      "Adolescente de 14 anos apresenta há dezoito meses padrão persistente de violação grave de regras escolares e familiares, destruição deliberada de patrimônio, furtos e crueldade com animais, mantendo a conduta mesmo após punições severas. Assinale a estrutura apontada e sua alteração:",
    options: [
      "Córtex orbitofrontal com hipoatividade na previsão de punição",
      "Córtex orbitofrontal com hiperatividade empática compensatória",
      "Giro occipital com déficit na discriminação de formas",
      "Giro pós-central com redução da sensibilidade vibratória",
    ],
    correctIndex: 0,
    explanation:
      "No Transtorno de Conduta, a redução volumétrica e hipoatividade do córtex orbitofrontal (IFGOr/COF) prejudicam a antecipação de punições.",
  },
  {
    id: 32,
    disorder: "Transtorno de Conduta",
    image: "/corteaxialimg/axial2_human.png",
    marker: { x: 48.5, y: 23.5 },
    prompt:
      "Menino de 13 anos apresenta há mais de um ano intimidação frequente de colegas, agressões físicas e marcada frieza emocional, sem demonstrar culpa ou empatia ao ferir outras crianças, associado à falha de controle top-down sobre a amígdala. Qual região medial está apontada?",
    options: [
      "Giro pré-central com perda do tônus extensor",
      "Córtex pré-frontal ventromedial com hipofunção empática",
      "Córtex pré-frontal ventromedial com hiperativação inibitória",
      "Verme do cerebelo com dismetria de membros inferiores",
    ],
    correctIndex: 1,
    explanation:
      "No Transtorno de Conduta com traços insensíveis, a hipofunção do córtex pré-frontal ventromedial (CPFvm) compromete a empatia e o freio límbico.",
  },
  {
    id: 33,
    disorder: "Transtorno Explosivo Intermitente",
    image: "/corteaxialimg/axial1_human.png",
    marker: { x: 28.7, y: 47.2 },
    prompt:
      "Homem de 28 anos apresenta há três anos surtos recorrentes e desproporcionais de fúria verbal e quebra de objetos diante de contratempos triviais no trânsito ou em casa, interpretando olhares neutros como provocação hostil. Ocorre hiperreatividade visceral em:",
    options: [
      "Giro occipital com alucinações visuais simples",
      "Ínsula com hipoatividade diante de provocações sociais",
      "Ínsula com hiperreatividade interoceptiva e raiva intensa",
      "Tálamo posterior com bloqueio auditivo seletivo",
    ],
    correctIndex: 2,
    explanation:
      "No Transtorno Explosivo Intermitente, a hiperatividade da ínsula (Ins) amplifica o viés de atribuição hostil e a resposta física de raiva.",
  },
  {
    id: 34,
    disorder: "Transtorno Explosivo Intermitente",
    image: "/corteaxialimg/axial2_drawn.png",
    marker: { x: 76.5, y: 26.2 },
    prompt:
      "Paciente de 32 anos relata episódios súbitos e sem premeditação de agressão impulsiva duas vezes por semana nos últimos meses, seguidos de arrependimento após a crise, refletindo colapso do freio cortical durante frustrações leves. Qual alteração ocorre na região frontal apontada?",
    options: [
      "Córtex orbitofrontal com hipercontrole inibitório contínuo",
      "Giro temporal superior com perda de compreensão verbal",
      "Hipocampo com aumento volumétrico por neurogênese",
      "Córtex orbitofrontal com hipofunção modulatória impulsiva",
    ],
    correctIndex: 3,
    explanation:
      "No TEI, a hipofunção do córtex orbitofrontal (IFGOr/COF) impede conter respostas agressivas impulsivas desencadeadas pelo sistema límbico.",
  },
  {
    id: 35,
    disorder: "Transtorno por Uso de Substâncias",
    image: "/corteaxialimg/axial2_human.png",
    marker: { x: 37.5, y: 44.5 },
    prompt:
      "Paciente de 33 anos com uso crônico de estimulantes há sete anos relata que a busca pela substância deixou de gerar prazer inicial e passou a ocorrer como resposta automática e rígida diante de gatilhos ambientais. Qual estrutura do estriado dorsal consolidou esse hábito?",
    options: [
      "Putâmen com automatização rígida do hábito aditivo",
      "Putâmen com hipoatividade motora e perda de reflexos",
      "Córtex pré-frontal com hiperatividade de autocontrole",
      "Giro occipital com redução da acuidade cromática",
    ],
    correctIndex: 0,
    explanation:
      "Com a cronicidade do TUS, o controle migra do estriado ventral para o estriado dorsal (putâmen, Pu), consolidando hábitos compulsivos automáticos.",
  },
  {
    id: 36,
    disorder: "Transtorno por Uso de Substâncias",
    image: "/corteaxialimg/axial1_drawn.png",
    marker: { x: 69.5, y: 21.5 },
    prompt:
      "Paciente de 37 anos em abstinência recente após uso prolongado de álcool e cocaína apresenta recaídas recorrentes diante da fissura, apesar de reconhecer perdas familiares e profissionais graves. Na neuroimagem funcional, observa-se hipofrontalidade executiva na estrutura apontada:",
    options: [
      "Giro pós-central com aumento da sensibilidade tátil",
      "Córtex pré-frontal dorsolateral com perda de autocontrole",
      "Córtex pré-frontal dorsolateral com hiperfunção inibitória",
      "Corno occipital com redução da pressão liquórica",
    ],
    correctIndex: 1,
    explanation:
      "A hipofrontalidade no córtex pré-frontal dorsolateral (MFG/CPFdl) reduz o controle inibitório no TUS, favorecendo a gratificação imediata.",
  },
  {
    id: 37,
    disorder: "Esquizofrenia",
    image: "/corteaxialimg/axial3_human.png",
    marker: { x: 43.0, y: 48.0 },
    prompt:
      "Homem de 23 anos com diagnóstico de esquizofrenia há quatro anos apresenta alucinações auditivas e delírios persecutórios persistentes, atribuídos pela neurobiologia à hiperatividade dopaminérgica em projeções mesencefálicas para o estriado. Qual núcleo pigmentado mesencefálico está apontado?",
    options: [
      "Hipotálamo responsável pelo controle neuroendócrino",
      "Substância negra produtora de projeções dopaminérgicas",
      "Córtex entorrinal ligado à memória contextual",
      "Corpo mamilar integrante do circuito de Papez",
    ],
    correctIndex: 1,
    explanation:
      "A substância negra (SN) no mesencéfalo é fonte central de dopamina para o estriado, envolvida na via dopaminérgica da esquizofrenia.",
  },
  {
    id: 38,
    disorder: "Transtorno por Uso de Substâncias",
    image: "/corteaxialimg/axial3_drawn.png",
    marker: { x: 45.0, y: 48.0 },
    prompt:
      "Paciente de 30 anos em uso diário de cocaína há cinco anos desenvolveu tolerância rápida e busca compulsiva pela droga associada à sensibilização dopaminérgica mesencefálica. Qual estrutura apontada origina projeções dopaminérgicas nigroestriatais envolvidas na consolidação de hábitos?",
    options: [
      "Substância negra por liberação dopaminérgica ao estriado",
      "Aqueduto cerebral por drenagem liquórica mesencefálica",
      "Giro temporal inferior por reconhecimento visual de faces",
      "Giro orbital por inibição imediata da fissura",
    ],
    correctIndex: 0,
    explanation:
      "A substância negra (SN) projeta dopamina ao estriado dorsal, reforçando hábitos automatizados no TUS crônico.",
  },
  {
    id: 39,
    disorder: "Transtorno Depressivo Maior",
    image: "/corteaxialimg/axial3_human.png",
    marker: { x: 48.5, y: 41.5 },
    prompt:
      "Mulher de 41 anos com episódio depressivo grave há seis meses evolui com insônia terminal, perda de apetite de seis quilos, elevação sustentada do cortisol matinal e falha na supressão do eixo hipotálamo-hipófise-adrenal. Qual estrutura central desse eixo está apontada?",
    options: [
      "Pedúnculo cerebral condutor de fibras motoras",
      "Substância negra produtora de dopamina estriatal",
      "Hipotálamo coordenador do eixo neuroendócrino de estresse",
      "Giro temporal inferior ligado à via visual ventral",
    ],
    correctIndex: 2,
    explanation:
      "O hipotálamo (Hy) inicia a cascata do eixo HPA (CRH-ACTH-cortisol), frequentemente hiperativado na depressão maior.",
  },
  {
    id: 40,
    disorder: "Transtorno Bipolar",
    image: "/corteaxialimg/axial3_drawn.png",
    marker: { x: 50.0, y: 41.5 },
    prompt:
      "Paciente de 29 anos com transtorno do humor apresenta desregulação severa do ciclo vigília-sono antes de cada virada maníaca, passando noites em claro sem fadiga e com aumento de energia autonômica. Qual estrutura diencefálica reguladora dos ritmos circadianos está destacada?",
    options: [
      "Giro angular ligado à rede de modo padrão",
      "Córtex entorrinal ligado à entrada hipocampal",
      "Corpo mamilar ligado ao equilíbrio postural",
      "Hipotálamo regulador dos ritmos circadianos e sono",
    ],
    correctIndex: 3,
    explanation:
      "O hipotálamo (Hy), incluindo o núcleo supraquiasmático, regula o ciclo vigília-sono alterado nas viradas do Transtorno Bipolar.",
  },
  {
    id: 41,
    disorder: "Esquizofrenia",
    image: "/corteaxialimg/axial3_human.png",
    marker: { x: 37.0, y: 55.5 },
    prompt:
      "Jovem de 22 anos no segundo surto psicótico apresenta prejuízo acentuado de memória episódica e desorganização na integração entre percepção atual e contexto armazenado. Estudos pós-morte e de neuroimagem mostram desarranjo citoarquitetônico na principal porta de entrada do hipocampo apontada:",
    options: [
      "Córtex entorrinal com falha de conexão ao hipocampo",
      "Substância negra com hiperatividade motora piramidal",
      "Giro pós-central com perda de sensibilidade térmica",
      "Aqueduto cerebral com obstrução do fluxo frontal",
    ],
    correctIndex: 0,
    explanation:
      "O córtex entorrinal (Ent) é a principal via de entrada para o hipocampo e apresenta alterações citoarquitetônicas na esquizofrenia.",
  },
  {
    id: 42,
    disorder: "Transtorno Depressivo Maior",
    image: "/corteaxialimg/axial3_drawn.png",
    marker: { x: 37.5, y: 55.5 },
    prompt:
      "Paciente de 47 anos com depressão crônica refratária e histórico de estresse prolongado refere dificuldade marcante para lembrar compromissos recentes e orientação espacial em trajetos novos. Qual estrutura temporal medial adjacente ao hipocampo está marcada?",
    options: [
      "Giro orbital ligado ao controle inibitório motor",
      "Córtex entorrinal ligado ao circuito de memória",
      "Pedúnculo cerebral ligado ao tônus extensor",
      "Hipotálamo ligado à produção de melatonina pineal",
    ],
    correctIndex: 1,
    explanation:
      "O córtex entorrinal (Ent) atua em conjunto com o hipocampo e giro para-hipocampal na consolidação de memórias afetadas na depressão.",
  },
  {
    id: 43,
    disorder: "Transtorno de Conduta",
    image: "/corteaxialimg/axial3_human.png",
    marker: { x: 34.0, y: 18.0 },
    prompt:
      "Adolescente de 15 anos acumula expulsões escolares há dois anos por brigas, furtos e destruição de bens, persistindo nas infrações mesmo diante de consequências severas. Na face ventral do lobo frontal, qual conjunto de giros hipofuncionantes na avaliação de punição está apontado?",
    options: [
      "Giro temporal inferior da via visual ventral",
      "Giro pré-central da execução motora voluntária",
      "Giros orbitais ligados à previsão de consequências",
      "Giro supramarginal ligado ao processamento fonológico",
    ],
    correctIndex: 2,
    explanation:
      "Os giros orbitais (OrG / córtex orbitofrontal) na base frontal processam risco e punição, sendo deficitários no Transtorno de Conduta.",
  },
  {
    id: 44,
    disorder: "Transtorno por Uso de Substâncias",
    image: "/corteaxialimg/axial3_drawn.png",
    marker: { x: 37.0, y: 16.5 },
    prompt:
      "Homem de 34 anos com dependência grave de álcool há oito anos continua bebendo apesar de cirrose inicial e perda do emprego, supervalorizando estímulos ligados à bebida em detrimento de recompensas naturais. Qual região ventral frontal hipervaloriza a substância?",
    options: [
      "Corpo mamilar com hiperativação de reflexos visuais",
      "Córtex entorrinal com perda da fala expressiva",
      "Lóbulo parietal superior com apraxia construtiva",
      "Giros orbitais com atribuição distorcida de valor",
    ],
    correctIndex: 3,
    explanation:
      "Os giros orbitais (OrG / COF) atribuem valor saliente aos estímulos e se desregulam no TUS, priorizando a droga.",
  },
  {
    id: 45,
    disorder: "Esquizofrenia",
    image: "/corteaxialimg/axial0_human.png",
    marker: { x: 38.0, y: 46.5 },
    prompt:
      "Paciente de 26 anos com esquizofrenia de evolução crônica há sete anos e predomínio de sintomas negativos realiza ressonância magnética que evidencia perda difusa de parênquima e alargamento acentuado das cavidades liquóricas apontadas:",
    options: [
      "Ventrículos laterais com dilatação compensatória",
      "Giro angular com hiperplasia cortical compensatória",
      "Giro pré-central com redução da pressão arterial",
      "Corpo caloso com hipertrofia das fibras comissurais",
    ],
    correctIndex: 0,
    explanation:
      "A dilatação dos ventrículos laterais (LV) por redução do parênquima cerebral é um dos achados estruturais mais consistentes da esquizofrenia.",
  },
  {
    id: 46,
    disorder: "Transtorno Depressivo Maior",
    image: "/corteaxialimg/axial0_drawn.png",
    marker: { x: 25.0, y: 74.0 },
    prompt:
      "Mulher de 35 anos com depressão maior relata ruminação mental incessante em repouso, revivendo falhas passadas de forma autorreferente sem conseguir engajar a atenção no ambiente externo. A estrutura parietal apontada integra a rede de modo padrão hiperconectada nesse quadro:",
    options: [
      "Giro pré-central da via motora descendente",
      "Giro angular componente da rede de modo padrão",
      "Ventrículo lateral responsável pela filtragem tátil",
      "Giro pós-central da sensibilidade vibratória",
    ],
    correctIndex: 1,
    explanation:
      "O giro angular (AnG) integra a rede de modo padrão (DMN), frequentemente hiperativa e ligada à ruminação na depressão.",
  },
  {
    id: 47,
    disorder: "Transtorno de Ansiedade Generalizada",
    image: "/corteaxialimg/axial0_human.png",
    marker: { x: 31.0, y: 17.5 },
    prompt:
      "Homem de 33 anos queixa-se há três anos de cansaço mental, dificuldade de concentração no trabalho e incapacidade de frear preocupações constantes sobre eventos improváveis. Qual região frontal superior destacada falha na regulação cognitiva descendente?",
    options: [
      "Giro pós-central com hipersensibilidade gustativa",
      "Lóbulo parietal superior com déficit de marcha",
      "Giro frontal médio com falha no controle executivo",
      "Giro occipital com distorção de cores primárias",
    ],
    correctIndex: 2,
    explanation:
      "O giro frontal médio / córtex pré-frontal dorsolateral (MFG/CPFdl) apresenta falha de controle executivo sobre circuitos ansiosos no TAG.",
  },
  {
    id: 48,
    disorder: "Transtorno Obsessivo-Compulsivo",
    image: "/corteaxialimg/axial0_drawn.png",
    marker: { x: 46.0, y: 30.0 },
    prompt:
      "Paciente de 28 anos apresenta há quatro anos checagens repetitivas de e-mails e planilhas por medo intenso de cometer um erro grave, mantendo sensação subjetiva contínua de conflito. Qual estrutura medial apontada encontra-se hiperativa no monitoramento de erros?",
    options: [
      "Giro supramarginal com déficit na leitura silenciosa",
      "Giro angular com perda de orientação espacial",
      "Lóbulo parietal superior com apraxia ideomotora",
      "Giro do cíngulo com hiperatividade de conflito",
    ],
    correctIndex: 3,
    explanation:
      "O giro do cíngulo (CG) participa diretamente da detecção de erros e monitoramento de conflitos, hiperativo no TOC.",
  },
  {
    id: 49,
    disorder: "Transtorno de Personalidade Borderline",
    image: "/corteaxialimg/axial0_human.png",
    marker: { x: 19.0, y: 59.0 },
    prompt:
      "Paciente de 24 anos com instabilidade afetiva severa interpreta expressões faciais neutras de amigos como rejeição imediata e reage de forma impulsiva. Qual estrutura do lóbulo parietal inferior ligada à cognição social e atenção está apontada?",
    options: [
      "Giro supramarginal ligado à empatia e atenção",
      "Ventrículo lateral ligado à secreção de serotonina",
      "Giro pré-central ligado à força muscular distal",
      "Giro occipital ligado à visão noturna periférica",
    ],
    correctIndex: 0,
    explanation:
      "O giro supramarginal (SMG) participa da cognição social, empatia e redirecionamento atencional.",
  },
  {
    id: 50,
    disorder: "Transtorno Bipolar",
    image: "/corteaxialimg/axial0_drawn.png",
    marker: { x: 28.0, y: 16.5 },
    prompt:
      "Paciente de 31 anos em fase depressiva bipolar apresenta lentificação executiva severa, indecisão e apatia, contrastando com fases prévias de euforia agitada. Na neuroimagem funcional da depressão bipolar, qual alteração ocorre na região apontada?",
    options: [
      "Hiperatividade sustentada do giro frontal médio",
      "Hipoatividade executiva do giro frontal médio",
      "Hiperplasia do giro pós-central contralateral",
      "Aumento metabólico do ventrículo lateral",
    ],
    correctIndex: 1,
    explanation:
      "Na fase depressiva do Transtorno Bipolar, o giro frontal médio / CPF dorsolateral (MFG) exibe hipoatividade executiva.",
  },
  {
    id: 51,
    disorder: "Transtorno Explosivo Intermitente",
    image: "/corteaxialimg/axial1_drawn.png",
    marker: { x: 40.6, y: 38.5 },
    prompt:
      "Homem de 30 anos relata há cinco anos explosões súbitas de agressividade verbal e física diante de pequenas frustrações no trabalho, respondendo de maneira automatizada e impulsiva antes de conseguir pensar. Qual estrutura estriatal apontada participa da automatização de respostas impulsivas?",
    options: [
      "Giro angular ligado ao cálculo matemático",
      "Esplênio caloso ligado à visão binocular",
      "Cabeça do núcleo caudado ligada a impulsos motores",
      "Giro pós-central ligado à discriminação tátil",
    ],
    correctIndex: 2,
    explanation:
      "A cabeça do núcleo caudado (HCd) integra os circuitos fronto-estriatais que modulam impulsos e hábitos comportamentais.",
  },
  {
    id: 52,
    disorder: "Transtorno por Uso de Substâncias",
    image: "/corteaxialimg/axial2_drawn.png",
    marker: { x: 62.5, y: 44.5 },
    prompt:
      "Mulher de 36 anos com dependência de nicotina e álcool há doze anos relata acender o cigarro automaticamente ao entrar no carro mesmo quando decidiu parar. Qual núcleo do estriado dorsal consolidou esse hábito motor rígido?",
    options: [
      "Tálamo por bloqueio completo da via auditiva",
      "Hipocampo por hiperatividade de memória recente",
      "Giro occipital por hiperfixação em cores vivas",
      "Putâmen por automação de hábitos compulsivos",
    ],
    correctIndex: 3,
    explanation:
      "O putâmen (Pu), no estriado dorsal, consolida comportamentos automáticos e rígidos no uso crônico de substâncias.",
  },
  {
    id: 53,
    disorder: "Transtorno de Ansiedade Generalizada",
    image: "/corteaxialimg/axial3_human.png",
    marker: { x: 48.5, y: 41.5 },
    prompt:
      "Paciente de 34 anos apresenta há três anos hipervigilância autonômica constante, taquicardia, sudorese fria e desconforto gastrointestinal diante de preocupações cotidianas. Qual estrutura apontada integra a resposta autonômica e neuroendócrina de alerta?",
    options: [
      "Hipotálamo por ativação autonômica e do eixo HPA",
      "Córtex entorrinal por paralisia do nervo óptico",
      "Giro temporal inferior por déficit auditivo bilateral",
      "Pedúnculo cerebral por redução do reflexo patelar",
    ],
    correctIndex: 0,
    explanation:
      "O hipotálamo (Hy) coordena respostas simpáticas e neuroendócrinas ao estresse e ansiedade crônica.",
  },
  {
    id: 54,
    disorder: "Transtorno de Personalidade Borderline",
    image: "/corteaxialimg/axial2_drawn.png",
    marker: { x: 61.5, y: 60.5 },
    prompt:
      "Paciente de 23 anos com histórico de trauma precoce e flashbacks emocionais intensos apresenta dificuldade de situar memórias aversivas no passado seguro. Qual região cortical medial adjacente ao hipocampo colabora na contextualização dessas memórias?",
    options: [
      "Giro pré-central com perda de força em membros",
      "Giro para-hipocampal ligado ao contexto de memória",
      "Giro frontal superior com hiperatividade motora",
      "Verme do cerebelo com dismetria de marcha",
    ],
    correctIndex: 1,
    explanation:
      "O giro para-hipocampal (PHG) trabalha diretamente com o hipocampo na codificação contextual de memórias.",
  },
  {
    id: 55,
    disorder: "Transtorno Obsessivo-Compulsivo",
    image: "/corteaxialimg/axial2_human.png",
    marker: { x: 42.5, y: 46.5 },
    prompt:
      "Em paciente com TOC refratário há oito anos, o circuito córtico-estriado-tálamo-cortical apresenta desbalanço entre a via direta excitatória e a via indireta inibitória nos núcleos da base. Qual estrutura palidal de saída desse circuito está apontada?",
    options: [
      "Hipocampo com redução da neurogênese adulta",
      "Giro temporal superior com perda semântica",
      "Globo pálido integrante da via subcortical de saída",
      "Córtex orbitofrontal com atrofia pós-traumática",
    ],
    correctIndex: 2,
    explanation:
      "O globo pálido (GP) compõe os núcleos da base e atua na modulação da saída para o tálamo no circuito CSTC.",
  },
  {
    id: 56,
    disorder: "Esquizofrenia",
    image: "/corteaxialimg/axial1_human.png",
    marker: { x: 49.0, y: 34.5 },
    prompt:
      "Jovem de 24 anos com esquizofrenia apresenta déficit de conectividade inter-hemisférica pré-frontal evidenciado em estudos de tratografia por tensor de difusão, prejudicando a integração executiva bilateral. Qual estrutura comissural anterior está marcada?",
    options: [
      "Tálamo com redução da filtragem auditiva",
      "Núcleo caudado com bloqueio dopaminérgico",
      "Giro pós-central com perda de tato fino",
      "Joelho do corpo caloso de conexão pré-frontal",
    ],
    correctIndex: 3,
    explanation:
      "O joelho do corpo caloso (gcc) conecta os lobos frontais entre os hemisférios, com alteração de integridade na esquizofrenia.",
  },
  {
    id: 57,
    disorder: "Transtorno de Conduta",
    image: "/corteaxialimg/axial1_drawn.png",
    marker: { x: 39.8, y: 16.0 },
    prompt:
      "Adolescente de 15 anos com comportamento desafiador grave, agressões físicas planejadas e baixa tolerância à frustração apresenta prejuízo no planejamento e no controle inibitório de longo prazo. Assinale a estrutura frontal apontada:",
    options: [
      "Giro frontal superior ligado ao controle inibitório",
      "Giro occipital ligado à percepção de contraste",
      "Terceiro ventrículo ligado à drenagem occipital",
      "Giro pós-central ligado ao reflexo cutâneo",
    ],
    correctIndex: 0,
    explanation:
      "O giro frontal superior (SFG) participa do controle inibitório e planejamento executivo, reduzidos no Transtorno de Conduta.",
  },
  {
    id: 58,
    disorder: "Transtorno por Uso de Substâncias",
    image: "/corteaxialimg/axial1_human.png",
    marker: { x: 28.7, y: 47.2 },
    prompt:
      "Paciente de 35 anos em abstinência de tabaco e álcool há duas semanas relata sensação física sufocante no peito e ansiedade visceral intensa ao passar em frente a bares, precipitando fissura imediata. Qual região cortical processa os sinais corporais da fissura?",
    options: [
      "Giro pré-central com hipertonia de membros",
      "Ínsula por processamento interoceptivo da fissura",
      "Giro angular com perda de leitura espacial",
      "Esplênio caloso com bloqueio visual occipital",
    ],
    correctIndex: 1,
    explanation:
      "A ínsula (Ins) traduz sinais corporais internos em urgência consciente (craving/fissura) diante de gatilhos no TUS.",
  },
  {
    id: 59,
    disorder: "Transtorno Bipolar",
    image: "/corteaxialimg/axial2_human.png",
    marker: { x: 43.0, y: 54.0 },
    prompt:
      "Paciente de 36 anos com transtorno bipolar tipo I apresenta oscilações graves de humor acompanhadas de alterações volumétricas em núcleos subcorticais de retransmissão límbica. Qual estrutura apontada atua nessa retransmissão córtico-subcortical?",
    options: [
      "Giro temporal inferior ligado à memória visual",
      "Verme cerebelar ligado ao equilíbrio estático",
      "Tálamo por retransmissão límbica e emocional",
      "Corno occipital por produção de líquor",
    ],
    correctIndex: 2,
    explanation:
      "O tálamo (Th) participa da retransmissão límbica entre circuitos subcorticais e córtex pré-frontal no Transtorno Bipolar.",
  },
  {
    id: 60,
    disorder: "Transtorno Explosivo Intermitente",
    image: "/corteaxialimg/axial2_drawn.png",
    marker: { x: 48.0, y: 23.5 },
    prompt:
      "Paciente de 27 anos com episódios explosivos de raiva desproporcional apresenta falha em conter impulsos agressivos gerados na amígdala diante de provocações leves. Qual alteração ocorre na região medial apontada?",
    options: [
      "Hiperatividade do córtex pré-frontal ventromedial",
      "Hiperplasia do giro pós-central contralateral",
      "Bloqueio motor do pedúnculo cerebral",
      "Hipofunção inibitória do córtex ventromedial",
    ],
    correctIndex: 3,
    explanation:
      "No TEI, a hipofunção do córtex pré-frontal ventromedial (CPFvm) impede a contenção top-down da amígdala.",
  },
  {
    id: 61,
    disorder: "Esquizofrenia",
    image: "/corteaxialimg/axial1_drawn.png",
    marker: { x: 42.2, y: 34.5 },
    prompt:
      "Homem de 29 anos com esquizofrenia paranoide há seis anos realiza exame de imagem que revela aumento do volume ventricular anterior adjacente ao núcleo caudado, refletindo perda de tecido periventricular. Qual espaço liquórico está apontado?",
    options: [
      "Corno frontal do ventrículo lateral",
      "Aqueduto cerebral do mesencéfalo",
      "Giro do cíngulo anterior medial",
      "Corpo mamilar do hipotálamo",
    ],
    correctIndex: 0,
    explanation:
      "O corno frontal do ventrículo lateral (FLV) frequentemente aparece alargado na esquizofrenia devido à redução volumétrica adjacente.",
  },
  {
    id: 62,
    disorder: "Transtorno Depressivo Maior",
    image: "/corteaxialimg/axial0_human.png",
    marker: { x: 25.5, y: 45.0 },
    prompt:
      "Paciente de 52 anos com depressão melancólica grave apresenta retardo psicomotor acentuado, demorando segundos para iniciar movimentos simples e respondendo com latência longa. Qual giro cortical motor primário está apontado?",
    options: [
      "Giro pós-central da sensibilidade tátil",
      "Giro pré-central do comando motor primário",
      "Giro angular da integração semântica",
      "Giro temporal superior da audição",
    ],
    correctIndex: 1,
    explanation:
      "O giro pré-central (PrG) corresponde ao córtex motor primário, cuja modulação reduzida acompanha a lentificação psicomotora.",
  },
  {
    id: 63,
    disorder: "Transtorno de Personalidade Antissocial",
    image: "/corteaxialimg/axial3_human.png",
    marker: { x: 34.0, y: 18.0 },
    prompt:
      "Indivíduo de 33 anos com histórico persistente de fraude, agressividade e desprezo pelas consequências legais de seus atos apresenta redução de volume na superfície basal do lobo frontal. Assinale a estrutura apontada:",
    options: [
      "Hipotálamo responsável pelo ritmo circadiano",
      "Substância negra produtora de dopamina",
      "Giros orbitais ligados à decisão moral e risco",
      "Aqueduto cerebral de passagem liquórica",
    ],
    correctIndex: 2,
    explanation:
      "Os giros orbitais / córtex orbitofrontal (OrG) são essenciais para aprendizado por punição e decisões morais, alterados no TPAS.",
  },
  {
    id: 64,
    disorder: "Transtorno de Ansiedade Generalizada",
    image: "/corteaxialimg/axial0_drawn.png",
    marker: { x: 46.0, y: 30.0 },
    prompt:
      "Paciente de 31 anos com ansiedade generalizada há quatro anos mantém hipervigilância constante e dificuldade para interromper pensamentos antecipatórios de perigo. Na face medial do hemisfério, qual estrutura desregulada na modulação emocional está apontada?",
    options: [
      "Giro pós-central da sensibilidade somática",
      "Lóbulo parietal superior da atenção visual",
      "Ventrículo lateral de circulação liquórica",
      "Giro do cíngulo da regulação emocional",
    ],
    correctIndex: 3,
    explanation:
      "O giro do cíngulo (CG) integra o circuito de preocupação e falha em atenuar respostas límbicas de ameaça no TAG.",
  },
  {
    id: 65,
    cut: "sagittal",
    disorder: "Transtorno de Ansiedade Generalizada",
    image: "/cortesagitalimg/sagital2_human.png",
    marker: { x: 43.5, y: 51.0 },
    prompt:
      "Mulher de 28 anos procura atendimento após dois anos de apreensão difusa, sobressalto exagerado diante de ruídos cotidianos, tensão muscular persistente e interpretação de situações neutras como ameaça iminente. Na neuroimagem funcional, observa-se hiperreatividade sustentada na estrutura límbica temporal apontada:",
    options: [
      "Amígdala com hiperreatividade diante de ameaças",
      "Amígdala com hipoatividade basal e apatia",
      "Giro pós-central com perda da sensibilidade tátil",
      "Cerebelo com déficit na coordenação de marcha",
    ],
    correctIndex: 0,
    explanation:
      "A amígdala (Amg) apresenta hiperatividade crônica no TAG, disparando respostas de alerta mesmo diante de estímulos ambíguos.",
  },
  {
    id: 66,
    cut: "sagittal",
    disorder: "Transtorno de Personalidade Borderline",
    image: "/cortesagitalimg/sagital2_drawn.png",
    marker: { x: 46.5, y: 50.0 },
    prompt:
      "Jovem de 23 anos com histórico de instabilidade afetiva intensa, medo acentuado de abandono e crises súbitas de raiva ou desespero diante de pequenas frustrações interpessoais apresenta falha de freio pré-frontal sobre o núcleo límbico destacado. Qual alteração ocorre nessa estrutura?",
    options: [
      "Hipoatividade da amígdala frente a rejeições",
      "Hiperreatividade da amígdala a estímulos sociais",
      "Atrofia do giro pré-central com paresia distal",
      "Dilatação do corno occipital por hipertensão",
    ],
    correctIndex: 1,
    explanation:
      "No TPB, a amígdala (Amg) mostra hiper-reatividade intensa a estímulos emocionais e sinais de rejeição.",
  },
  {
    id: 67,
    cut: "sagittal",
    disorder: "Transtorno de Personalidade Antissocial",
    image: "/cortesagitalimg/sagital2_human.png",
    marker: { x: 43.5, y: 51.0 },
    prompt:
      "Homem de 32 anos com traços psicopáticos marcados desde a adolescência exibe frieza afetiva, ausência de resposta autonômica ao perigo e dificuldade de reconhecer expressões faciais de medo em outras pessoas. Qual alteração funcional ocorre na estrutura límbica apontada?",
    options: [
      "Hiperatividade exagerada da amígdala ao medo",
      "Hiperplasia do giro angular com déficit visual",
      "Hipoatividade da amígdala no processamento do medo",
      "Hipersensibilidade do giro pós-central ao tato",
    ],
    correctIndex: 2,
    explanation:
      "No TPAS com traços psicopáticos, observa-se hipoatividade da amígdala (Amg), reduzindo medo e empatia.",
  },
  {
    id: 68,
    cut: "sagittal",
    disorder: "Transtorno de Conduta",
    image: "/cortesagitalimg/sagital2_drawn.png",
    marker: { x: 31.0, y: 42.5 },
    prompt:
      "Adolescente de 14 anos acumula suspensões escolares há dois anos por agressões físicas, furtos e violação persistente de normas, mantendo o comportamento mesmo após punições repetidas. Assinale a estrutura basal frontal apontada e sua alteração:",
    options: [
      "Giro fusiforme com déficit no reconhecimento facial",
      "Giro supramarginal com hiperatividade fonológica",
      "Cerebelo com perda do equilíbrio estático",
      "Giros orbitofrontais com falha ao prever punições",
    ],
    correctIndex: 3,
    explanation:
      "Os giros orbitofrontais (OFG) apresentam hipofunção no Transtorno de Conduta, prejudicando a antecipação de punições.",
  },
  {
    id: 69,
    cut: "sagittal",
    disorder: "Transtorno Obsessivo-Compulsivo",
    image: "/cortesagitalimg/sagital2_human.png",
    marker: { x: 27.0, y: 43.0 },
    prompt:
      "Paciente de 26 anos passa três horas diárias conferindo trancas e aparelhos elétricos por medo obsessivo de causar um incêndio, mantendo o circuito fronto-estriatal hiperativo mesmo após concluir os rituais. Qual alteração ocorre na região frontal basal destacada?",
    options: [
      "Giros orbitofrontais com hiperatividade de alarme",
      "Giros orbitofrontais com hipoatividade e apatia",
      "Giro temporal inferior com perda da visão de cores",
      "Corno occipital com obstrução liquórica crônica",
    ],
    correctIndex: 0,
    explanation:
      "No TOC, os giros orbitofrontais (OFG / COF) encontram-se hiperativos, sustentando a percepção persistente de ameaça.",
  },
  {
    id: 70,
    cut: "sagittal",
    disorder: "Transtorno Depressivo Maior",
    image: "/cortesagitalimg/sagital1_drawn.png",
    marker: { x: 49.5, y: 22.0 },
    prompt:
      "Homem de 38 anos em episódio depressivo grave há cinco meses apresenta apatia profunda, lentificação para tomar decisões simples e perda da memória de trabalho no ambiente profissional. Na neuroimagem funcional, observa-se hipoatividade na região pré-frontal apontada:",
    options: [
      "Giro frontal médio com hiperatividade executiva",
      "Giro frontal médio com hipoatividade cognitiva",
      "Giro pós-central com perda de sensibilidade térmica",
      "Cerebelo com hipermetria dos membros superiores",
    ],
    correctIndex: 1,
    explanation:
      "O giro frontal médio / córtex pré-frontal dorsolateral (MFG) fica hipoativo na depressão maior, gerando déficits executivos.",
  },
  {
    id: 71,
    cut: "sagittal",
    disorder: "Esquizofrenia",
    image: "/cortesagitalimg/sagital1_human.png",
    marker: { x: 46.0, y: 22.0 },
    prompt:
      "Paciente de 22 anos com predomínio de sintomas negativos há dois anos, incluindo alogia, abulia e embotamento afetivo acentuado, apresenta redução da densidade de espinhas dendríticas e hipofrontalidade na estrutura apontada:",
    options: [
      "Giro temporal inferior ligado à via visual",
      "Giro pré-central ligado à força muscular",
      "Giro frontal médio ligado ao controle executivo",
      "Giro fusiforme ligado à leitura de palavras",
    ],
    correctIndex: 2,
    explanation:
      "A hipofrontalidade no giro frontal médio / CPF dorsolateral (MFG) associa-se aos sintomas negativos e cognitivos na esquizofrenia.",
  },
  {
    id: 72,
    cut: "sagittal",
    disorder: "Esquizofrenia",
    image: "/cortesagitalimg/sagital0_drawn.png",
    marker: { x: 45.0, y: 40.0 },
    prompt:
      "Rapaz de 24 anos relata ouvir duas vozes comentando seus pensamentos em terceira pessoa há oito meses, acompanhadas de retração social e prejuízo funcional grave. Qual giro cortical auditivo associativo relacionado às alucinações verbais está apontado?",
    options: [
      "Giro pós-central da sensibilidade somática",
      "Giro angular da integração visuoespacial",
      "Giro frontal inferior da motricidade ocular",
      "Giro temporal superior do processamento auditivo",
    ],
    correctIndex: 3,
    explanation:
      "Alterações no giro temporal superior (STG) têm forte correlação com alucinações auditivo-verbais na esquizofrenia.",
  },
  {
    id: 73,
    cut: "sagittal",
    disorder: "Esquizofrenia",
    image: "/cortesagitalimg/sagital0_human.png",
    marker: { x: 60.0, y: 40.5 },
    prompt:
      "Paciente de 25 anos com esquizofrenia apresenta perda da assimetria anatômica fisiológica em uma região posterior do giro temporal superior envolvida na linguagem receptiva e na gênese de alucinações auditivas. Assinale a estrutura apontada:",
    options: [
      "Plano temporal posterior à área auditiva primária",
      "Giro pré-central responsável pelo comando motor",
      "Giro frontal inferior da parte orbital basal",
      "Giro temporal inferior da via visual ventral",
    ],
    correctIndex: 0,
    explanation:
      "A redução ou inversão da assimetria do plano temporal (PTe) é achado clássico associado à linguagem e alucinações na esquizofrenia.",
  },
  {
    id: 74,
    cut: "sagittal",
    disorder: "Transtorno por Uso de Substâncias",
    image: "/cortesagitalimg/sagital1_human.png",
    marker: { x: 49.0, y: 44.0 },
    prompt:
      "Paciente de 35 anos em abstinência de cocaína há dez dias relata sensação física sufocante no tórax e urgência visceral intensa de consumir a droga ao rever locais antigos de uso. Qual região cortical profunda processa os sinais corporais da fissura?",
    options: [
      "Giro occipital da visão de contraste",
      "Ínsula por processamento interoceptivo da fissura",
      "Ínsula por hipoatividade completa ao estresse",
      "Lóbulo parietal superior do controle espacial",
    ],
    correctIndex: 1,
    explanation:
      "A ínsula (Ins) traduz alterações corporais internas em fissura (craving) diante de gatilhos no TUS.",
  },
  {
    id: 75,
    cut: "sagittal",
    disorder: "Transtorno Explosivo Intermitente",
    image: "/cortesagitalimg/sagital1_drawn.png",
    marker: { x: 52.5, y: 43.0 },
    prompt:
      "Homem de 29 anos apresenta há quatro anos acessos súbitos e desproporcionais de fúria diante de contratempos mínimos, percebendo olhares neutros como hostis e sentindo calor corporal imediato antes da explosão. Qual estrutura apontada apresenta hiperreatividade interoceptiva?",
    options: [
      "Giro temporal inferior ligado à visão de formas",
      "Giro pós-central ligado ao tato discriminativo",
      "Ínsula ligada à raiva visceral e hostilidade",
      "Cerebelo ligado ao equilíbrio postural axial",
    ],
    correctIndex: 2,
    explanation:
      "No TEI, a hiperatividade da ínsula (Ins) amplifica a percepção visceral de raiva e o viés de atribuição hostil.",
  },
  {
    id: 76,
    cut: "sagittal",
    disorder: "Transtorno Depressivo Maior",
    image: "/cortesagitalimg/sagital2_human.png",
    marker: { x: 48.5, y: 52.5 },
    prompt:
      "Mulher de 44 anos com quatro episódios depressivos nos últimos sete anos, associados a estresse crônico e hipercortisolemia, queixa-se de esquecimento recente e dificuldade para consolidar novas memórias. Observa-se redução volumétrica na estrutura apontada:",
    options: [
      "Giro pré-central com perda de força distal",
      "Putâmen com hiperatividade motora rígida",
      "Amígdala com bloqueio completo do medo",
      "Hipocampo por neurotoxicidade do cortisol crônico",
    ],
    correctIndex: 3,
    explanation:
      "O hipocampo (Hi) sofre atrofia dendrítica e inibição da neurogênese sob exposição crônica ao cortisol na depressão.",
  },
  {
    id: 77,
    cut: "sagittal",
    disorder: "Transtorno de Personalidade Borderline",
    image: "/cortesagitalimg/sagital2_drawn.png",
    marker: { x: 51.0, y: 51.5 },
    prompt:
      "Paciente de 24 anos com histórico de trauma precoce na infância reage com pânico intenso a situações atuais seguras que remetem sutilmente ao passado, apresentando redução volumétrica na estrutura temporal medial apontada:",
    options: [
      "Hipocampo na contextualização de memórias",
      "Giro frontal superior na fala articulada",
      "Giro occipital na discriminação cromática",
      "Globo pálido na execução de marcha rápida",
    ],
    correctIndex: 0,
    explanation:
      "No TPB, a redução do hipocampo (Hi) prejudica a contextualização de memórias traumáticas versus o presente.",
  },
  {
    id: 78,
    cut: "sagittal",
    disorder: "Transtorno por Uso de Substâncias",
    image: "/cortesagitalimg/sagital2_human.png",
    marker: { x: 47.5, y: 39.5 },
    prompt:
      "Homem de 36 anos com uso crônico de estimulantes há nove anos relata que o consumo perdeu o caráter prazeroso inicial e passou a ocorrer como um hábito motor automático diante de gatilhos ambientais. Qual núcleo do estriado dorsal consolidou esse hábito?",
    options: [
      "Hipocampo por hiperatividade de memória recente",
      "Putâmen por automatização do hábito aditivo",
      "Giro pré-central por paralisia espástica",
      "Córtex occipital por hiperfixação luminosa",
    ],
    correctIndex: 1,
    explanation:
      "Na cronicidade do TUS, o controle migra para o estriado dorsal (putâmen, Pu), consolidando hábitos compulsivos rígidos.",
  },
  {
    id: 79,
    cut: "sagittal",
    disorder: "Transtorno Bipolar",
    image: "/cortesagitalimg/sagital2_drawn.png",
    marker: { x: 59.5, y: 20.5 },
    prompt:
      "Paciente de 28 anos alterna fases de mania com redução do sono e impulsividade severa com episódios depressivos prolongados. Na mania, há falha do freio cortical descendente sobre o sistema límbico na região superior apontada:",
    options: [
      "Giro temporal superior da audição primária",
      "Giro fusiforme do reconhecimento de rostos",
      "Giro frontal superior com hipofunção modulatória",
      "Corno occipital com dilatação compensatória",
    ],
    correctIndex: 2,
    explanation:
      "O giro frontal superior (SFG) perde capacidade modulatória top-down sobre impulsos e afetos na mania bipolar.",
  },
  {
    id: 80,
    cut: "sagittal",
    disorder: "Transtorno Depressivo Maior",
    image: "/cortesagitalimg/sagital0_drawn.png",
    marker: { x: 73.5, y: 33.5 },
    prompt:
      "Paciente de 37 anos com depressão maior relata ruminação incessante sobre erros passados quando em repouso, com hiperconectividade da rede de modo padrão. Qual estrutura parietal posterior integrante dessa rede está apontada?",
    options: [
      "Giro pré-central da via piramidal motora",
      "Giro pós-central da sensibilidade tátil",
      "Giro frontal inferior da articulação verbal",
      "Giro angular da rede de modo padrão",
    ],
    correctIndex: 3,
    explanation:
      "O giro angular (AnG) integra a rede de modo padrão (DMN), associada à ruminação autorreferente na depressão.",
  },
  {
    id: 81,
    cut: "sagittal",
    disorder: "Transtorno de Personalidade Borderline",
    image: "/cortesagitalimg/sagital0_human.png",
    marker: { x: 64.5, y: 21.0 },
    prompt:
      "Jovem de 25 anos com instabilidade interpessoal marcada interpreta olhares ou pausas em conversas como rejeição imediata e reage impulsivamente. Qual estrutura parietal inferior ligada à cognição social e atenção está apontada?",
    options: [
      "Giro supramarginal ligado à empatia e atenção",
      "Giro temporal transverso da audição primária",
      "Giro occipital ligado à visão periférica",
      "Giro pré-central ligado à força de preensão",
    ],
    correctIndex: 0,
    explanation:
      "O giro supramarginal (SMG) participa do redirecionamento atencional e da empatia cognitiva nas interações sociais.",
  },
  {
    id: 82,
    cut: "sagittal",
    disorder: "Transtorno Obsessivo-Compulsivo",
    image: "/cortesagitalimg/sagital2_human.png",
    marker: { x: 50.0, y: 43.0 },
    prompt:
      "Em paciente com TOC grave há oito anos, ocorre desequilíbrio entre as vias direta e indireta nos núcleos da base do circuito córtico-estriado-tálamo-cortical. Qual estrutura palidal subcortical de saída desse circuito está apontada?",
    options: [
      "Hipocampo com redução da neurogênese adulta",
      "Globo pálido na modulação de saída ao tálamo",
      "Amígdala com bloqueio completo de ansiedade",
      "Giro fusiforme com déficit visual semântico",
    ],
    correctIndex: 1,
    explanation:
      "O globo pálido (GP) regula a saída dos núcleos da base para o tálamo dentro do circuito CSTC acometido no TOC.",
  },
  {
    id: 83,
    cut: "sagittal",
    disorder: "Transtorno de Personalidade Antissocial",
    image: "/cortesagitalimg/sagital1_drawn.png",
    marker: { x: 37.5, y: 44.0 },
    prompt:
      "Indivíduo de 34 anos com histórico desde a adolescência de fraudes, agressões impulsivas e incapacidade de ajustar sua conduta mesmo após prisões prévias apresenta déficit estrutural na base frontal apontada:",
    options: [
      "Giro pós-central da sensibilidade vibratória",
      "Lóbulo parietal superior da orientação espacial",
      "Giros orbitofrontais na avaliação de punições",
      "Giro occipital da percepção de contraste",
    ],
    correctIndex: 2,
    explanation:
      "Os giros orbitofrontais (OFG / COF) são essenciais para o aprendizado com punições e decisões morais, deficitários no TPAS.",
  },
  {
    id: 84,
    cut: "sagittal",
    disorder: "Transtorno de Ansiedade Generalizada",
    image: "/cortesagitalimg/sagital2_drawn.png",
    marker: { x: 27.5, y: 26.5 },
    prompt:
      "Paciente de 35 anos refere preocupação excessiva há três anos com insônia e fadiga mental, não conseguindo desacelerar pensamentos catastróficos. Qual alteração pré-frontal ocorre na estrutura apontada dentro do circuito da preocupação?",
    options: [
      "Hiperatividade inibitória do giro frontal médio",
      "Hiperplasia do giro pós-central contralateral",
      "Bloqueio motor primário do giro pré-central",
      "Falha modulatória do giro frontal médio",
    ],
    correctIndex: 3,
    explanation:
      "No TAG, o giro frontal médio / CPF dorsolateral (MFG) falha em exercer modulação inibitória eficaz sobre a amígdala.",
  },
  {
    id: 85,
    cut: "sagittal",
    disorder: "Esquizofrenia",
    image: "/cortesagitalimg/sagital2_human.png",
    marker: { x: 74.5, y: 45.5 },
    prompt:
      "Homem de 29 anos com esquizofrenia crônica há sete anos realiza ressonância magnética que demonstra redução difusa do parênquima cerebral acompanhada de dilatação das cavidades liquóricas posteriores apontadas:",
    options: [
      "Corno occipital do ventrículo lateral dilatado",
      "Amígdala hiperplásica por excesso dopaminérgico",
      "Giro pré-central hipertrofiado por rigidez",
      "Globo pálido dilatado por acúmulo de líquor",
    ],
    correctIndex: 0,
    explanation:
      "A dilatação dos ventrículos laterais, incluindo o corno occipital (OLV), é achado estrutural frequente na esquizofrenia.",
  },
  {
    id: 86,
    cut: "sagittal",
    disorder: "Transtorno Explosivo Intermitente",
    image: "/cortesagitalimg/sagital2_human.png",
    marker: { x: 43.5, y: 51.0 },
    prompt:
      "Paciente de 30 anos relata episódios recorrentes de explosão agressiva verbal e física desproporcionais a provocações leves no trabalho, com arrependimento posterior. Qual núcleo límbico apontado apresenta hiperreatividade aguda durante esses episódios?",
    options: [
      "Hipocampo com hipoatividade de memória recente",
      "Amígdala com hiperreatividade a ameaças leves",
      "Giro pré-central com paralisia flácida aguda",
      "Cerebelo com perda de coordenação motora fina",
    ],
    correctIndex: 1,
    explanation:
      "No TEI, a amígdala (Amg) exibe hiper-reatividade exagerada a frustrações ou provocações leves quando falha o freio frontal.",
  },
  {
    id: 87,
    cut: "sagittal",
    disorder: "Transtorno por Uso de Substâncias",
    image: "/cortesagitalimg/sagital1_drawn.png",
    marker: { x: 37.5, y: 44.0 },
    prompt:
      "Paciente de 32 anos com dependência de álcool e cocaína há seis anos escolhe repetidamente o alívio imediato da substância apesar de perdas familiares graves, supervalorizando gatilhos ligados ao uso. Qual região frontal basal está alterada?",
    options: [
      "Giro pós-central da percepção dolorosa tátil",
      "Giro temporal médio da leitura semântica",
      "Giros orbitofrontais na valoração da droga",
      "Lóbulo parietal superior da atenção espacial",
    ],
    correctIndex: 2,
    explanation:
      "Os giros orbitofrontais (OFG / COF) atribuem saliência exagerada à droga e desvalorizam recompensas naturais no TUS.",
  },
  {
    id: 88,
    cut: "sagittal",
    disorder: "Transtorno Bipolar",
    image: "/cortesagitalimg/sagital2_drawn.png",
    marker: { x: 51.0, y: 51.5 },
    prompt:
      "Paciente de 38 anos com múltiplos episódios maníacos e depressivos ao longo de doze anos apresenta queda de BDNF e redução de plasticidade sináptica proporcional ao número de crises na estrutura límbica apontada:",
    options: [
      "Giro frontal superior do planejamento motor",
      "Giro pré-central da contração voluntária",
      "Cerebelo da manutenção do equilíbrio axial",
      "Hipocampo com queda de plasticidade e BDNF",
    ],
    correctIndex: 3,
    explanation:
      "No Transtorno Bipolar, o hipocampo (Hi) sofre redução de BDNF e plasticidade sináptica conforme a recorrência de episódios.",
  },
  {
    id: 89,
    cut: "sagittal",
    disorder: "Transtorno Depressivo Maior",
    image: "/cortesagitalimg/sagital2_human.png",
    marker: { x: 45.0, y: 58.5 },
    prompt:
      "Mulher de 46 anos com depressão recorrente e ruminação negativa apresenta dificuldade em recuperar memórias autobiográficas específicas, evocando apenas lembranças vagas e supergeneralizadas. Qual giro temporal medial adjacente ao hipocampo está marcado?",
    options: [
      "Giro para-hipocampal ligado ao contexto mnésico",
      "Giro frontal inferior ligado à produção da fala",
      "Giro pré-central ligado à força muscular distal",
      "Corno occipital ligado à circulação liquórica",
    ],
    correctIndex: 0,
    explanation:
      "O giro para-hipocampal (PHG) integra o circuito hipocampal de recuperação contextual de memórias afetado na depressão.",
  },
  {
    id: 90,
    cut: "sagittal",
    disorder: "Transtorno de Conduta",
    image: "/cortesagitalimg/sagital2_human.png",
    marker: { x: 43.5, y: 51.0 },
    prompt:
      "Adolescente de 15 anos com traços de insensibilidade emocional e frieza afetiva agride colegas sem demonstrar culpa ou medo de punições. Qual alteração funcional é típica da estrutura límbica apontada nesses perfis com traços calosos?",
    options: [
      "Hiperatividade da amígdala ao sofrimento alheio",
      "Hipoatividade da amígdala a sinais de medo",
      "Hiperplasia do giro pós-central contralateral",
      "Bloqueio motor do giro pré-central bilateral",
    ],
    correctIndex: 1,
    explanation:
      "No Transtorno de Conduta com traços callous-unemotional, observa-se hipoatividade da amígdala (Amg) diante de medo e sofrimento alheio.",
  },
];
