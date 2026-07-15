import type { Metadata } from "next";
import LandingPage from "./LandingPage";

export const metadata: Metadata = {
  title: "Byte Market — Apostas Bitcoin em Eventos Tech",
  description:
    "Byte Market: plataforma de apostas descentralizadas em eventos tech, 100% anônima e nativa em Bitcoin.",
};

export default function Home() {
  return <LandingPage />;
}
