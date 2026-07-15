import type { SvgIconComponent } from "@mui/icons-material";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import DiamondIcon from "@mui/icons-material/Diamond";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import SavingsIcon from "@mui/icons-material/Savings";
import CakeIcon from "@mui/icons-material/Cake";
import WorkIcon from "@mui/icons-material/Work";
import WcIcon from "@mui/icons-material/Wc";
import TimelineIcon from "@mui/icons-material/Timeline";
import CurrencyBitcoinIcon from "@mui/icons-material/CurrencyBitcoin";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import ApiIcon from "@mui/icons-material/Api";
import CurrencyExchangeIcon from "@mui/icons-material/CurrencyExchange";
import VolunteerActivismIcon from "@mui/icons-material/VolunteerActivism";

import { sections, costSection, headerTags } from "../canvasmodel/data";

export type SlideLayout =
  | "cover"
  | "statement"
  | "grid"
  | "statsGrid"
  | "closing"
  | "image"
  | "images"
  | "punchline";

export interface SlideGroup {
  icon: SvgIconComponent;
  color: string;
  title: string;
  items: string[];
}

export interface StatItem {
  value: string;
  label: string;
  color: string;
}

export interface SlideImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Slide {
  id: number;
  layout: SlideLayout;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  tags?: string[];
  body?: string[];
  groups?: SlideGroup[];
  example?: string;
  stats?: StatItem[];
  cta?: { label: string; href: string };
  image?: SlideImage;
  images?: SlideImage[];
  imagesLayout?: "row" | "stack";
}

const ATO_1 = "Ato 1 · O Coração do Negócio";
const ATO_2 = "Ato 2 · O Motor da Startup";
const ATO_3 = "Ato 3 · A Prova e o Produto";
const ATO_4 = "Ato 4 · A Sustentação";
const ATO_5 = "Ato 5 · O Crescimento";

export const slides: Slide[] = [
  {
    id: 0,
    layout: "cover",
    title: "BYTE MARKET",
    subtitle: "Apostas em eventos tech, liquidadas em Bitcoin",
    tags: headerTags,
  },
  {
    id: 1,
    layout: "statement",
    eyebrow: ATO_1,
    title: "1. O Problema",
    body: [
      "Todos os dias, milhares de profissionais de tecnologia acompanham em tempo real outages, vazamentos e falhas críticas — e formam uma opinião sobre o que vai acontecer.",
      "Hoje essa opinião não vale nada: não existe onde monetizar ou validar publicamente essa leitura de risco.",
      "Mercados de previsão tradicionais exigem KYC, cadastro e moeda fiduciária — e nenhum deles cobre eventos tech.",
      "Quem é afetado: devs, SREs, pesquisadores de segurança e toda a comunidade que vive de acompanhar a infraestrutura da internet.",
    ],
  },
  {
    id: 2,
    layout: "image",
    eyebrow: ATO_1,
    title: "A Escala do Problema, em Números Reais",
    subtitle: "Painel oficial do NVD (National Vulnerability Database) — NIST, EUA",
    image: {
      src: "/nvd-dashboard.png",
      alt: "Painel do NVD mostrando 366.449 CVEs catalogadas e a distribuição de severidade CVSS",
      width: 1920,
      height: 1080,
    },
    body: [
      "366.449 vulnerabilidades catalogadas (CVEs) até hoje — 203 novas só nas últimas 24h, 41.145 neste ano.",
      "Mais de 190 mil delas classificadas como severidade alta ou crítica (CVSS v3).",
      "Esse fluxo constante e verificável de eventos reais é a matéria-prima dos mercados da Byte Market.",
    ],
  },
  {
    id: 3,
    layout: "images",
    eyebrow: ATO_1,
    title: "Por que pessoas apostam?",
    imagesLayout: "stack",
    images: [
      { src: "/coliseu.png", alt: "O Coliseu de Roma", width: 1536, height: 1024 },
      { src: "/gladiador.png", alt: "Dois gladiadores em combate", width: 1536, height: 1024 },
    ],
  },
  {
    id: 4,
    layout: "images",
    eyebrow: ATO_1,
    title: "Por que pessoas apostam?",
    imagesLayout: "row",
    images: [
      { src: "/f1.png", alt: "Dois carros de Fórmula 1 lado a lado", width: 1706, height: 922 },
      { src: "/cavalo.png", alt: "Dois cavalos de corrida disputando a ponta", width: 1536, height: 1024 },
    ],
  },
  {
    id: 5,
    layout: "images",
    eyebrow: ATO_1,
    title: "Por que pessoas apostam?",
    imagesLayout: "row",
    images: [
      { src: "/mma.png", alt: "Dois lutadores de MMA em combate", width: 1536, height: 1024 },
      { src: "/futebol.png", alt: "Dois jogadores de futebol disputando a bola", width: 1536, height: 1024 },
    ],
  },
  {
    id: 6,
    layout: "punchline",
    eyebrow: ATO_1,
    title: "Por que pessoas apostam?",
    body: ["É mais óbvio do que parece..."],
  },
  {
    id: 7,
    layout: "grid",
    eyebrow: ATO_1,
    title: "2. Público-Alvo",
    subtitle:
      "Perfil real dos 29 respondentes da nossa pesquisa — não a persona idealizada, o público que de fato validamos",
    groups: [
      {
        icon: CakeIcon,
        color: "#3b82f6",
        title: "Idade",
        items: [
          "52% têm entre 18 e 25 anos, 31% entre 26 e 33 — público concentrado no início/meio da carreira.",
        ],
      },
      {
        icon: WorkIcon,
        color: "#22c55e",
        title: "Ocupação",
        items: [
          "55% são devs/engenheiros de software; 17% são estudantes de tecnologia — o segundo maior grupo.",
          "Restante: segurança da informação, QA, infraestrutura/DevOps e gestão de TI.",
        ],
      },
      {
        icon: WcIcon,
        color: "#06b6d4",
        title: "Gênero",
        items: [
          "86% se identificam como homens — amostra ainda pouco diversa, um ponto de atenção para expandir a validação.",
        ],
      },
      {
        icon: TimelineIcon,
        color: "#6366f1",
        title: "Experiência",
        items: [
          "59% têm até 3 anos de carreira (ou de estudo) em tecnologia — jovens, mas já imersos na cultura tech.",
        ],
      },
    ],
    example:
      "Perfil mais comum entre os respondentes: homem, 18-25 anos, dev júnior ou estudante de tecnologia com até 3 anos de experiência.",
    cta: { label: "Ver segmentos completos no Business Model Canvas", href: "/canvasmodel" },
  },
  {
    id: 8,
    layout: "grid",
    eyebrow: ATO_1,
    title: "3. Proposta de Valor",
    groups: [
      {
        icon: sections[1].icon,
        color: sections[1].color,
        title: sections[1].title,
        items: sections[1].content,
      },
    ],
    example: sections[1].example,
  },
  {
    id: 9,
    layout: "grid",
    eyebrow: ATO_2,
    title: "4. Business Model Canvas — Visão Geral",
    subtitle: "9 blocos, um modelo de negócio completo",
    groups: [
      ...sections.map((s) => ({
        icon: s.icon,
        color: s.color,
        title: s.title,
        items: [s.content[0]],
      })),
      {
        icon: SavingsIcon,
        color: "#f59e0b",
        title: "9. Estrutura de Custos",
        items: [costSection.items[0]],
      },
    ],
  },
  {
    id: 10,
    layout: "grid",
    eyebrow: ATO_2,
    title: "5. BMC — Frente de Cliente",
    groups: sections.slice(0, 5).map((s) => ({
      icon: s.icon,
      color: s.color,
      title: s.title,
      items: s.content.slice(0, 2),
    })),
    cta: { label: "Ver Business Model Canvas completo", href: "/canvasmodel" },
  },
  {
    id: 11,
    layout: "grid",
    eyebrow: ATO_2,
    title: "6. BMC — Motor Interno",
    groups: [
      ...sections.slice(5, 8).map((s) => ({
        icon: s.icon,
        color: s.color,
        title: s.title,
        items: s.content.slice(0, 2),
      })),
      {
        icon: SavingsIcon,
        color: "#f59e0b",
        title: "Estrutura de Custos",
        items: costSection.items.slice(0, 2),
      },
    ],
    cta: { label: "Ver Business Model Canvas completo", href: "/canvasmodel" },
  },
  {
    id: 12,
    layout: "grid",
    eyebrow: ATO_2,
    title: "Como Ganhamos Dinheiro",
    subtitle:
      "As cinco fontes de receita do Business Model Canvas, detalhadas — mais a taxa de saque via PIX, resposta direta ao que a pesquisa mostrou",
    groups: [
      {
        icon: CurrencyBitcoinIcon,
        color: "#ea580c",
        title: "Taxa por Aposta Resolvida",
        items: [
          "1% a 2% sobre o volume apostado em cada mercado, cobrado automaticamente na liquidação.",
        ],
      },
      {
        icon: SwapHorizIcon,
        color: "#ea580c",
        title: "Spread de Market Making",
        items: [
          "Spread aplicado pela Byte Market ao prover liquidez em mercados novos ou de baixo volume.",
        ],
      },
      {
        icon: WorkspacePremiumIcon,
        color: "#ea580c",
        title: "Mercados Premium",
        items: [
          "Acesso VIP a eventos exclusivos pago em Bitcoin.",
        ],
      },
      {
        icon: ApiIcon,
        color: "#ea580c",
        title: "API Paga",
        items: [
          "Assinatura para bots, hedge funds cripto e integradores que consomem odds e resultados via API.",
        ],
      },
      {
        icon: CurrencyExchangeIcon,
        color: "#ea580c",
        title: "Taxa de Saque via PIX",
        items: [
          "5% sobre saques convertidos para PIX — a rampa fiat de saída para quem ainda prefere reais a sats.",
          "Resposta direta à pesquisa: 38% preferem PIX/cartão a Bitcoin nativo.",
        ],
      },
      {
        icon: VolunteerActivismIcon,
        color: "#ea580c",
        title: "Doações Voluntárias",
        items: [
          "Contribuições via Lightning de quem apoia o modelo open-source sem necessariamente apostar.",
        ],
      },
    ],
    example:
      "R$100 mil em sats apostados no mês → ~R$1,5 mil em taxas de aposta (1,5%). Um saque de R$1.000 via PIX gera R$50 em taxa (5%).",
  },
  {
    id: 13,
    layout: "statsGrid",
    eyebrow: ATO_3,
    title: "7. Validação da Ideia",
    subtitle: "Pesquisa aplicada com 29 profissionais e estudantes de tecnologia",
    stats: [
      { value: "29", label: "pessoas participaram da pesquisa", color: "#3b82f6" },
      { value: "34%", label: 'já queriam "apostar" em eventos tech antes de conhecer a ideia', color: "#22c55e" },
      { value: "52%", label: "experimentariam a Byte Market hoje (nota 4-5 de 5)", color: "#06b6d4" },
      { value: "59%", label: "dizem que o anonimato total é decisivo", color: "#14b8a6" },
      { value: "62%", label: "apostariam algum valor todo mês", color: "#6366f1" },
    ],
    body: [
      "Ajuste real de proposta: 28% dizem não ter interesse em apostas e 38% preferem PIX/cartão a Bitcoin nativo.",
      "Conclusão: a demanda existe, mas concentrada em um nicho tech/crypto-native — não em apostadores de massa. Por isso o foco inicial é esse público, com uma rampa de pagamento híbrida (fiat → Bitcoin) prevista para reduzir fricção de entrada.",
    ],
  },
  {
    id: 14,
    layout: "statement",
    eyebrow: ATO_3,
    title: "8. Planejamento do Produto",
    body: [
      "1. Conecta a carteira Lightning (LNURL-auth) — sem e-mail, sem senha, sem KYC.",
      '2. Navega os mercados abertos: "Vai ter outage na Cloudflare esta semana?"',
      "3. Aposta em sats, com odds definidas pelo mercado.",
      "4. Um oráculo auditável (status pages, feeds de CVE, atestação via Nostr) resolve o evento.",
      "5. Pagamento automático via Lightning, direto na carteira do apostador.",
    ],
    cta: { label: "Ver modelo conceitual completo", href: "/canvasmodel" },
  },
  {
    id: 15,
    layout: "grid",
    eyebrow: ATO_4,
    title: "9. Análise de Viabilidade",
    groups: [
      {
        icon: TrendingUpIcon,
        color: "#3b82f6",
        title: "Demanda",
        items: ["34% já sentiam essa vontade antes de a Byte Market existir; 52% experimentariam a plataforma hoje."],
      },
      {
        icon: sections[4].icon,
        color: sections[4].color,
        title: "Monetização",
        items: sections[4].content.slice(0, 2),
      },
      {
        icon: sections[5].icon,
        color: sections[5].color,
        title: "Operação",
        items: costSection.items.slice(0, 2),
      },
      {
        icon: RocketLaunchIcon,
        color: "#22c55e",
        title: "Tração",
        items: ["Nicho tech/crypto-native validado por pesquisa; expansão natural via comunidades Bitcoin e OSS."],
      },
    ],
  },
  {
    id: 16,
    layout: "grid",
    eyebrow: ATO_5,
    title: "10. Diferencial & Escalabilidade",
    groups: [
      {
        icon: DiamondIcon,
        color: "#22c55e",
        title: "Diferencial Competitivo",
        items: [
          "Único mercado de apostas focado 100% em eventos tech.",
          "Liquidação nativa em Bitcoin/Lightning, sem intermediário fiduciário.",
          "Resolução via oráculos auditáveis, não uma casa de apostas centralizada.",
        ],
      },
      {
        icon: RocketLaunchIcon,
        color: "#3b82f6",
        title: "Escalabilidade",
        items: [
          'Nenhum custo marginal de "loja física": cada novo mercado é só mais um contrato.',
          "Expansão natural para novos verticais: eleições de tecnologia, lançamentos de produto, competições de hacking.",
          "Comunidade global já conectada via Bitcoin e OSS — não depende de presença geográfica.",
        ],
      },
    ],
  },
  {
    id: 17,
    layout: "grid",
    eyebrow: "Conclusão",
    title: "11. Síntese",
    groups: [
      {
        icon: CheckCircleIcon,
        color: "#22c55e",
        title: "O problema foi resolvido?",
        items: ["Sim — devs e comunidades tech ganham um mercado real para monetizar sua leitura de risco sobre eventos de infraestrutura."],
      },
      {
        icon: CheckCircleIcon,
        color: "#22c55e",
        title: "Os benefícios ficaram claros?",
        items: ["Anonimato total, liquidação em Bitcoin/Lightning e odds definidas pelo mercado, não por uma casa centralizada."],
      },
      {
        icon: CheckCircleIcon,
        color: "#22c55e",
        title: "A validação sustenta as decisões?",
        items: ["Sim — 52% experimentariam hoje, e os dados também mostraram a necessidade de focar em um nicho antes da massa."],
      },
      {
        icon: CheckCircleIcon,
        color: "#22c55e",
        title: "O potencial de mercado é evidente?",
        items: ["Sim — a comunidade Bitcoin e tech já existe, é engajada e está subatendida por soluções de apostas tradicionais."],
      },
    ],
  },
  {
    id: 18,
    layout: "closing",
    title: "Perguntas?",
    body: [
      "Byte Market não vende uma ideia. Vende confiança na capacidade de um time de resolver um problema real.",
    ],
  },
];
