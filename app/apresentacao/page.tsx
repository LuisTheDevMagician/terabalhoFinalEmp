import type { Metadata } from "next";
import PitchDeck from "./PitchDeck";

export const metadata: Metadata = {
  title: "Byte Market — Apresentação",
  description: "Pitch da Byte Market: problema, solução, modelo de negócio e validação.",
};

export default function ApresentacaoPage() {
  return <PitchDeck />;
}
