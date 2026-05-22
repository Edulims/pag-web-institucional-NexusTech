import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { PageHeroImage } from "@/components/common/PageHeroImage";

const MissionValues = dynamic(
  () =>
    import("@/components/sections/MissionValues").then((m) => m.MissionValues),
  { ssr: false }
);

const Team = dynamic(
  () => import("@/components/sections/Team").then((m) => m.Team),
  { ssr: false }
);

export const metadata: Metadata = {
  title: "Quem Somos",
  description: "Conheça a equipe e os valores que guiam a Nexus Tech.",
};

export default function QuemSomosPage() {
  return (
    <>
      <PageHeroImage
        badge="Nossa História"
        title="Quem"
        titleAccent="Somos"
        description="Um time apaixonado por tecnologia, comprometido em transformar ideias em soluções digitais excepcionais."
        imageUrl="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1400&q=80"
        imageAlt="Equipe Nexus Tech reunida"
      />
      <MissionValues />
      <Team />
    </>
  );
}
