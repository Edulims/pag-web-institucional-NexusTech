import type { Metadata } from "next";
import { PageHeroImage } from "@/components/common/PageHeroImage";
import { MissionValues } from "@/components/sections/MissionValues";
import { ProcessSteps } from "@/components/sections/ProcessSteps";

export const metadata: Metadata = {
  title: "Quem Somos",
  description:
    "A Simplifica.AI democratiza a Inteligência Artificial para PMEs e o comércio local. Conheça nossa missão e como trabalhamos.",
};

export default function QuemSomosPage() {
  return (
    <>
      <PageHeroImage
        badge="Sobre nós"
        title="Simplificar a IA,"
        titleAccent="democratizar a tecnologia"
        description="IA simples e acessível para todo mundo — do comércio de bairro à corporação. Sem jargão, sem complicação e com custo justo."
        imageUrl="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1400&q=75&fm=webp&auto=format"
        imageAlt="Equipe Simplifica.AI em reunião de trabalho"
      />
      <MissionValues />
      <ProcessSteps />
    </>
  );
}
