import {
  Scale,
  Briefcase,
  Building2,
  ShieldCheck,
  Home,
  Heart,
  type LucideIcon,
} from "lucide-react";

export interface PracticeArea {
  slug: string;
  name: string;
  short: string;
  icon: LucideIcon;
  description: string;
  cases: string[];
  faq: { q: string; a: string }[];
}

export const practiceAreas: PracticeArea[] = [
  {
    slug: "civil",
    name: "Direito Civil",
    short:
      "Atuação em contratos, responsabilidade civil, indenizações e relações de consumo.",
    icon: Scale,
    description:
      "Assessoria jurídica completa em demandas civis, com foco em soluções rápidas e estratégicas para preservar seu patrimônio e seus direitos.",
    cases: [
      "Ações de indenização por danos morais e materiais",
      "Revisão e elaboração de contratos",
      "Cobranças e execuções",
      "Responsabilidade civil contratual e extracontratual",
    ],
    faq: [
      { q: "Em quanto tempo posso entrar com uma ação de indenização?", a: "O prazo prescricional varia conforme a natureza do dano, em regra de 3 anos." },
      { q: "É possível resolver fora do Judiciário?", a: "Sim. Sempre buscamos acordo e mediação antes da via judicial." },
    ],
  },
  {
    slug: "trabalhista",
    name: "Direito Trabalhista",
    short: "Defesa de direitos do trabalhador e consultoria preventiva para empresas.",
    icon: Briefcase,
    description:
      "Atendimento a empregados e empregadores, com domínio das mudanças trazidas pela Reforma Trabalhista e jurisprudência dos Tribunais Superiores.",
    cases: [
      "Reclamatórias trabalhistas",
      "Verbas rescisórias e horas extras",
      "Assédio moral e dano existencial",
      "Auditoria trabalhista preventiva",
    ],
    faq: [
      { q: "Qual o prazo para entrar com ação trabalhista?", a: "Até 2 anos após o desligamento, podendo reclamar os últimos 5 anos do contrato." },
      { q: "Preciso de testemunhas?", a: "Não obrigatoriamente. Documentos, mensagens e registros eletrônicos também são válidos." },
    ],
  },
  {
    slug: "empresarial",
    name: "Direito Empresarial",
    short:
      "Estruturação societária, contratos e governança para empresas de todos os portes.",
    icon: Building2,
    description:
      "Soluções jurídicas para o crescimento sustentável do seu negócio, desde a constituição da empresa até operações complexas de M&A.",
    cases: [
      "Constituição e alteração societária",
      "Contratos empresariais e M&A",
      "Recuperação judicial e falência",
      "Compliance e governança corporativa",
    ],
    faq: [
      { q: "Vocês atendem startups?", a: "Sim, com planos sob medida para fundadores e contratos com investidores." },
      { q: "Atuam em todo o país?", a: "Sim, com escritório base em Porto Alegre e atendimento nacional." },
    ],
  },
  {
    slug: "previdenciario",
    name: "Direito Previdenciário",
    short:
      "Planejamento e revisão de benefícios junto ao INSS e regimes próprios.",
    icon: ShieldCheck,
    description:
      "Aposentadorias, auxílios e revisões com análise técnica do CNIS e simulação completa do melhor benefício para você.",
    cases: [
      "Aposentadorias por idade, tempo e híbrida",
      "Auxílio-doença e BPC/LOAS",
      "Pensão por morte",
      "Revisão da vida toda e revisões diversas",
    ],
    faq: [
      { q: "Faço a análise antes de contratar?", a: "Sim, sempre fazemos análise prévia do CNIS para indicar o melhor caminho." },
      { q: "É possível recorrer de indeferimento?", a: "Sim, administrativa ou judicialmente, com altas chances quando o direito está demonstrado." },
    ],
  },
  {
    slug: "imobiliario",
    name: "Direito Imobiliário",
    short:
      "Assessoria em compra, venda, locação e regularização de imóveis.",
    icon: Home,
    description:
      "Acompanhamento jurídico em todas as etapas das transações imobiliárias, com segurança e previsibilidade.",
    cases: [
      "Análise de documentação e due diligence",
      "Distratos e ações contra construtoras",
      "Usucapião e regularização fundiária",
      "Locação e despejo",
    ],
    faq: [
      { q: "Vale a pena consultar antes da compra?", a: "Sempre. Um parecer prévio evita prejuízos relevantes." },
      { q: "Trabalham com financiamento?", a: "Sim, acompanhamos a operação até a averbação na matrícula." },
    ],
  },
  {
    slug: "familia",
    name: "Direito de Família",
    short:
      "Atendimento humanizado em divórcios, guarda, pensão e sucessões.",
    icon: Heart,
    description:
      "Atuação sensível e estratégica em questões familiares e sucessórias, sempre buscando preservar os vínculos e os interesses das partes.",
    cases: [
      "Divórcio consensual e litigioso",
      "Guarda, visitas e pensão alimentícia",
      "Inventário e partilha",
      "União estável e pactos antenupciais",
    ],
    faq: [
      { q: "É possível divórcio online?", a: "Sim, quando consensual e sem filhos menores, em cartório com nossa assistência." },
      { q: "Quanto tempo leva um inventário?", a: "Em média de 3 a 12 meses, dependendo da modalidade e complexidade." },
    ],
  },
];

export const stats = [
  { prefix: "+", value: 20, label: "anos de experiência" },
  { prefix: "+", value: 5000, label: "clientes atendidos", localeFormat: true },
  { prefix: "+", value: 12000, label: "processos conduzidos", localeFormat: true },
  { suffix: "%", value: 98, label: "de satisfação" },
] as const;

export const differentials = [
  { title: "Atendimento Personalizado", desc: "Cada caso recebe atenção individual e estratégia sob medida." },
  { title: "Equipe Especializada", desc: "Advogados com pós-graduação e atuação focada por área." },
  { title: "Transparência Total", desc: "Honorários claros e relatórios periódicos sobre o andamento." },
  { title: "Estratégias Modernas", desc: "Uso de tecnologia, jurimetria e ADR para melhores resultados." },
  { title: "Agilidade Processual", desc: "Acompanhamento diário com plataforma digital exclusiva." },
  { title: "Atendimento Nacional", desc: "Atuamos em todas as instâncias e tribunais do país." },
];

export const testimonials = [
  {
    name: "Marina S.",
    role: "Empresária — Porto Alegre",
    quote:
      "Conduziram a reestruturação societária da minha empresa com competência rara. Profissionalismo do início ao fim.",
  },
  {
    name: "Carlos E.",
    role: "Aposentado — Canoas",
    quote:
      "Revisaram meu benefício e consegui um aumento significativo. Atenção e clareza em cada etapa do processo.",
  },
  {
    name: "Juliana R.",
    role: "Cliente — Família",
    quote:
      "Em um momento difícil, encontrei acolhimento, estratégia e resultados. Recomendo de olhos fechados.",
  },
  {
    name: "Ricardo M.",
    role: "Diretor jurídico",
    quote:
      "Parceria que entrega alto padrão técnico e visão de negócio. Tornaram-se um braço estratégico da operação.",
  },
];

export const team = [
  {
    name: "Dra. Ana Oliveira",
    role: "Sócia-fundadora",
    specialties: "Direito Empresarial · M&A",
    initials: "AO",
  },
  {
    name: "Dr. Rafael Martins",
    role: "Sócio-fundador",
    specialties: "Direito Civil · Imobiliário",
    initials: "RM",
  },
  {
    name: "Dra. Beatriz Souza",
    role: "Sócia",
    specialties: "Direito Trabalhista",
    initials: "BS",
  },
  {
    name: "Dr. Felipe Costa",
    role: "Sócio",
    specialties: "Direito Previdenciário",
    initials: "FC",
  },
];

export const articles = [
  {
    slug: "reforma-trabalhista-2026",
    title: "Reforma Trabalhista: o que muda em 2026 para empresas",
    category: "Direito Trabalhista",
    excerpt:
      "Análise das principais alterações legislativas e seus impactos nas relações de trabalho a partir do próximo ano.",
    date: "10 Jun 2026",
  },
  {
    slug: "aposentadoria-hibrida",
    title: "Aposentadoria híbrida: como combinar tempo rural e urbano",
    category: "Direito Previdenciário",
    excerpt:
      "Entenda como utilizar períodos de atividade rural e urbana para alcançar o benefício mais vantajoso.",
    date: "02 Jun 2026",
  },
  {
    slug: "compliance-pme",
    title: "Compliance para PMEs: por onde começar",
    category: "Direito Empresarial",
    excerpt:
      "Um guia prático para implementar um programa de integridade eficiente em pequenas e médias empresas.",
    date: "21 Mai 2026",
  },
  {
    slug: "novo-cpc-execucoes",
    title: "Execuções civis: jurisprudência atualizada do STJ",
    category: "Notícias Jurídicas",
    excerpt:
      "Compilação das decisões recentes do STJ sobre execução de títulos extrajudiciais.",
    date: "10 Mai 2026",
  },
  {
    slug: "lei-imobiliaria",
    title: "Distrato imobiliário: direitos do comprador",
    category: "Atualizações Legislativas",
    excerpt:
      "O que prevê a Lei do Distrato e como ela tem sido aplicada pelos tribunais.",
    date: "28 Abr 2026",
  },
  {
    slug: "guarda-compartilhada",
    title: "Guarda compartilhada: mitos e verdades",
    category: "Direito Civil",
    excerpt:
      "Esclarecemos as dúvidas mais comuns sobre o regime de guarda compartilhada no Brasil.",
    date: "15 Abr 2026",
  },
];

export const articleCategories = [
  "Todos",
  "Direito Trabalhista",
  "Direito Empresarial",
  "Direito Previdenciário",
  "Notícias Jurídicas",
  "Atualizações Legislativas",
  "Direito Civil",
];

export const faqs = [
  {
    category: "Atendimento",
    items: [
      { q: "Como agendo uma consulta?", a: "Pelo formulário de contato, telefone ou WhatsApp. Retornamos em até 1 dia útil." },
      { q: "A primeira consulta é gratuita?", a: "Realizamos uma triagem gratuita de 15 minutos para entender o caso." },
      { q: "Vocês atendem online?", a: "Sim, por videoconferência em todo o Brasil." },
    ],
  },
  {
    category: "Honorários",
    items: [
      { q: "Como são definidos os honorários?", a: "De acordo com a tabela da OAB e a complexidade do caso, sempre por escrito." },
      { q: "Existe parcelamento?", a: "Sim, parcelamos em cartão ou boleto conforme o serviço contratado." },
    ],
  },
  {
    category: "Processos",
    items: [
      { q: "Como acompanho meu processo?", a: "Disponibilizamos plataforma digital com atualizações em tempo real." },
      { q: "Quanto tempo dura um processo?", a: "Depende da matéria e da instância. Estimamos um prazo realista logo na primeira reunião." },
    ],
  },
];