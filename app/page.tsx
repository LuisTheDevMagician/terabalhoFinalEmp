import type { Metadata } from "next";
import MarketsHome from "./MarketsHome";

export const metadata: Metadata = {
  title: "Byte Market — Mercados de Previsão em Eventos Tech",
  description:
    "Aposte em outages, vulnerabilidades, deploys e vazamentos reais. Sem cadastro, liquidado em Bitcoin.",
};

export default function Home() {
  return <MarketsHome />;
}
