import type { SvgIconComponent } from "@mui/icons-material";
import CloudOffIcon from "@mui/icons-material/CloudOff";
import BugReportIcon from "@mui/icons-material/BugReport";
import InventoryIcon from "@mui/icons-material/Inventory";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import LockOpenIcon from "@mui/icons-material/LockOpen";
import AppsIcon from "@mui/icons-material/Apps";

export type MarketCategory =
  | "outages"
  | "vulnerabilidades"
  | "supply-chain"
  | "deploys"
  | "vazamentos";

export interface CategoryMeta {
  id: MarketCategory | "todos";
  label: string;
  icon: SvgIconComponent;
  color: string;
}

export const categories: CategoryMeta[] = [
  { id: "todos", label: "Todos", icon: AppsIcon, color: "#93a4bd" },
  { id: "outages", label: "Outages", icon: CloudOffIcon, color: "#3b82f6" },
  { id: "vulnerabilidades", label: "Vulnerabilidades", icon: BugReportIcon, color: "#f59e0b" },
  { id: "supply-chain", label: "Supply Chain", icon: InventoryIcon, color: "#6366f1" },
  { id: "deploys", label: "Deploys", icon: RocketLaunchIcon, color: "#14b8a6" },
  { id: "vazamentos", label: "Vazamentos", icon: LockOpenIcon, color: "#06b6d4" },
];

export function categoryMeta(id: MarketCategory): CategoryMeta {
  return categories.find((c) => c.id === id) ?? categories[0];
}

export interface Market {
  id: string;
  category: MarketCategory;
  question: string;
  yesPct: number;
  volumeBtc: number;
  deadline: string;
}

export const initialMarkets: Market[] = [
  {
    id: "aws-outage",
    category: "outages",
    question: "AWS us-east-1 vai cair essa semana?",
    yesPct: 23,
    volumeBtc: 4.82,
    deadline: "Termina em 3 dias",
  },
  {
    id: "github-actions",
    category: "outages",
    question: "GitHub Actions vai ficar fora do ar por mais de 1h este mês?",
    yesPct: 41,
    volumeBtc: 2.1,
    deadline: "Termina em 12 dias",
  },
  {
    id: "cloudflare-outage",
    category: "outages",
    question: "Cloudflare vai ter outage global este trimestre?",
    yesPct: 29,
    volumeBtc: 5.02,
    deadline: "Termina em 45 dias",
  },
  {
    id: "datacenter-blackout",
    category: "outages",
    question: "Vai ter apagão de datacenter (AWS/Azure/GCP) essa semana?",
    yesPct: 19,
    volumeBtc: 3.15,
    deadline: "Termina em 3 dias",
  },
  {
    id: "kernel-cve",
    category: "vulnerabilidades",
    question: "Vai sair CVE crítico (CVSS ≥ 9) no kernel Linux esta semana?",
    yesPct: 68,
    volumeBtc: 6.35,
    deadline: "Termina em 5 dias",
  },
  {
    id: "browser-zero-day",
    category: "vulnerabilidades",
    question: "Zero-day em navegador (Chrome/Firefox/Safari) será divulgado este mês?",
    yesPct: 58,
    volumeBtc: 4.4,
    deadline: "Termina em 22 dias",
  },
  {
    id: "npm-attack",
    category: "supply-chain",
    question: "npm vai sofrer outro ataque de supply chain este mês?",
    yesPct: 34,
    volumeBtc: 3.47,
    deadline: "Termina em 20 dias",
  },
  {
    id: "pypi-malware",
    category: "supply-chain",
    question: "PyPI vai remover um pacote malicioso com +10k downloads esta semana?",
    yesPct: 52,
    volumeBtc: 1.92,
    deadline: "Termina em 6 dias",
  },
  {
    id: "friday-rollback",
    category: "deploys",
    question: "Deploy de sexta-feira vai causar rollback em produção em alguma big tech?",
    yesPct: 46,
    volumeBtc: 2.77,
    deadline: "Termina em 4 dias",
  },
  {
    id: "fortune500-leak",
    category: "vazamentos",
    question: "Vai vazar dado de uma Fortune 500 este mês?",
    yesPct: 71,
    volumeBtc: 8.14,
    deadline: "Termina em 18 dias",
  },
];
