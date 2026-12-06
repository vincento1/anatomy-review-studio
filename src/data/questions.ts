export interface PointMarker {
  x: number;
  y: number;
}

export interface NeuroQuestion {
  id: number;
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
];
