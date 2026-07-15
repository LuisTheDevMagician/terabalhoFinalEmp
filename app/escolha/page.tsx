import type { Metadata } from "next";
import EscolhaPage from "./EscolhaPage";

export const metadata: Metadata = {
  title: "Byte Market — Apostas Bitcoin em Eventos Tech",
  description:
    "Byte Market: plataforma de apostas descentralizadas em eventos tech, 100% anônima e nativa em Bitcoin.",
};

export default function Escolha() {
  return <EscolhaPage />;
}
