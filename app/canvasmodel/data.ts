import type { SvgIconComponent } from "@mui/icons-material";
import GroupsIcon from "@mui/icons-material/Groups";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import SatelliteAltIcon from "@mui/icons-material/SatelliteAlt";
import FavoriteIcon from "@mui/icons-material/Favorite";
import CurrencyBitcoinIcon from "@mui/icons-material/CurrencyBitcoin";
import SettingsIcon from "@mui/icons-material/Settings";
import FactCheckIcon from "@mui/icons-material/FactCheck";
import HandshakeIcon from "@mui/icons-material/Handshake";
import SavingsIcon from "@mui/icons-material/Savings";

// Cada seção carrega sua própria paleta (cores derivadas do Tailwind original)
// e um ícone do Material Design no lugar do emoji.
export interface CanvasSection {
  id: number;
  title: string;
  icon: SvgIconComponent;
  /** cor de destaque (texto / borda do ícone) */
  color: string;
  /** fundo claro do cartão */
  bg: string;
  /** fundo do cabeçalho do cartão */
  headerBg: string;
  /** borda do cartão */
  border: string;
  content: string[];
  example: string;
}

export const sections: CanvasSection[] = [
  {
    id: 1,
    title: "1. Segmentos de Clientes",
    icon: GroupsIcon,
    color: "#ca8a04",
    bg: "#fefce8",
    headerBg: "#fef9c3",
    border: "#fde047",
    content: [
      "Devs, SREs e engenheiros de software (nível global)",
      "CTOs e tech leads que acompanham incidentes da indústria",
      "Traders cripto que querem exposição a eventos tech",
      "Comunidades anônimas: Bitcoiners, cypherpunks, hackers éticos",
      "Pesquisadores de segurança e supply chain",
    ],
    example:
      "Dev sênior que acompanha o status de infra da Cloudflare, AWS e grandes OSS — e quer apostar com BTC sem KYC.",
  },
  {
    id: 2,
    title: "2. Proposta de Valor",
    icon: VerifiedUserIcon,
    color: "#15803d",
    bg: "#f0fdf4",
    headerBg: "#dcfce7",
    border: "#86efac",
    content: [
      "Apostas em eventos tech reais: outages, breaches, supply chain attacks, deploys catastróficos",
      "100% anônimo — sem KYC, sem e-mail, sem conta",
      "Pagamentos nativos em Bitcoin (on-chain, Lightning, Liquid)",
      "Odds definidas pelo mercado (AMM ou order book descentralizado)",
      "Resolução de eventos via oráculos auditáveis (ex: Nostr, multisig humano)",
      "Liquidez rápida via Lightning Network",
    ],
    example:
      '"Vai ter outage no GitHub esta semana?" — aposte com sats, receba em sats, sem rastro.',
  },
  {
    id: 3,
    title: "3. Canais",
    icon: SatelliteAltIcon,
    color: "#2563eb",
    bg: "#eff6ff",
    headerBg: "#dbeafe",
    border: "#93c5fd",
    content: [
      "Web app (Tor-friendly, sem cookies de rastreio)",
      "Onion site (.onion) para máximo anonimato",
      "API pública para integrações e bots",
      "Telegram/Nostr bots para apostas rápidas",
      "Twitter/X e fóruns tech (HackerNews, r/netsec, r/devops)",
      "Word of mouth em comunidades Bitcoin e OSS",
    ],
    example:
      "Usuário acessa via Tor, conecta carteira Lightning (LNURL-auth), aposta e recebe — tudo sem identidade.",
  },
  {
    id: 4,
    title: "4. Relacionamento com Clientes",
    icon: FavoriteIcon,
    color: "#9333ea",
    bg: "#faf5ff",
    headerBg: "#f3e8ff",
    border: "#d8b4fe",
    content: [
      "Autoatendimento total — sem suporte humano com identidade",
      "Discord/Matrix/Nostr para comunidade anônima",
      "Sistema de reputação pseudônimo para apostadores frequentes",
      "Transparência total: contratos e regras on-chain auditáveis",
      "Programa de bounty para sugestão de novos mercados",
    ],
    example:
      "Usuário propõe 'Terá RCE crítico no kernel Linux esta semana?' — comunidade vota, mercado é aberto.",
  },
  {
    id: 5,
    title: "5. Fontes de Receita",
    icon: CurrencyBitcoinIcon,
    color: "#ea580c",
    bg: "#fff7ed",
    headerBg: "#ffedd5",
    border: "#fdba74",
    content: [
      "Taxa sobre volume apostado (1–2% por mercado resolvido)",
      "Spread de market making em mercados com baixa liquidez",
      "Mercados premium: eventos exclusivos com acesso VIP via BTC",
      "API paga para bots e integradores",
      "Doações voluntárias via Lightning (modelo open-source)",
    ],
    example:
      "Mercado de R$100k em sats apostados → ~R$1.5k em fees, sem taxas de plataforma centralizada.",
  },
  {
    id: 6,
    title: "6. Recursos Principais",
    icon: SettingsIcon,
    color: "#0d9488",
    bg: "#f0fdfa",
    headerBg: "#ccfbf1",
    border: "#5eead4",
    content: [
      "Smart contracts ou DLC (Discreet Log Contracts) na Bitcoin/Liquid",
      "Infraestrutura Lightning Node (LSP próprio ou parceiro)",
      "Sistema de oráculos descentralizados para resolução de eventos",
      "Base de dados de incidentes tech (StatusPage APIs, CVE feeds)",
      "Equipe core anônima (contribuidores pseudônimos)",
      "Modelo de curadoria de eventos tech confiável",
    ],
    example:
      "DLCs na Liquid Network permitem apostas com liquidação automática sem custodia centralizada.",
  },
  {
    id: 7,
    title: "7. Atividades Principais",
    icon: FactCheckIcon,
    color: "#db2777",
    bg: "#fdf2f8",
    headerBg: "#fce7f3",
    border: "#f9a8d4",
    content: [
      "Curadoria e criação de mercados de apostas tech relevantes",
      "Manutenção dos oráculos e resolução justa de eventos",
      "Desenvolvimento e auditoria contínua dos contratos/DLCs",
      "Monitoramento de feeds de incidentes (AWS, GitHub, npm, CVEs...)",
      "Gestão de liquidez nos canais Lightning",
      "Moderação da comunidade de forma pseudônima",
    ],
    example:
      "Quando AWS anuncia outage no us-east-1, oráculo confirma via StatusPage API e liquida automaticamente.",
  },
  {
    id: 8,
    title: "8. Parcerias Principais",
    icon: HandshakeIcon,
    color: "#4f46e5",
    bg: "#eef2ff",
    headerBg: "#e0e7ff",
    border: "#a5b4fc",
    content: [
      "Provedores de Lightning (Breez, LDK, Core Lightning)",
      "Liquid Network / Blockstream para DLCs",
      "Oráculos Nostr e comunidades de attestation",
      "Projetos OSS de feeds de incidentes e CVEs",
      "Market makers anônimos para liquidez inicial",
      "Pesquisadores de segurança para validação de eventos",
    ],
    example:
      "Parceria com feeds do CISA + NVD para resolução automática de apostas em vulnerabilidades críticas.",
  },
];

export interface CostSection {
  icon: SvgIconComponent;
  items: string[];
  example: string;
}

export const costSection: CostSection = {
  icon: SavingsIcon,
  items: [
    "Infraestrutura de servidores (preferencialmente self-hosted + Tor)",
    "Desenvolvimento e auditorias de segurança (contratos, DLCs)",
    "Gestão de liquidez Lightning (capital alocado nos canais)",
    "Custos de oráculo e resolução de disputas",
    "Marketing descentralizado (bounties, comunidade, OSS)",
    "Reserva de seguro para resolução de eventos contestados",
  ],
  example:
    "Modelo lean: equipe pequena anônima, infra minimalista, sem escritório, sem juridico tradicional.",
};

export const headerTags = [
  "On-chain",
  "Lightning",
  "Liquid",
  "DLC",
  "No-KYC",
  "Tor-Friendly",
];
