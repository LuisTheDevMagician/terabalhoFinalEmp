import type { Metadata } from "next";
import ByteMarketCanvas from "./ByteMarketCanvas";

export const metadata: Metadata = {
  title: "Byte Market Canvas — Business Model Canvas",
  description:
    "Business Model Canvas da Byte Market: apostas descentralizadas em eventos tech, 100% anônimo e Bitcoin nativo.",
};

export default function CanvasModelPage() {
  return <ByteMarketCanvas />;
}
