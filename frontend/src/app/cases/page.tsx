import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { PageHeroImage } from "@/components/common/PageHeroImage";

const CaseGrid = dynamic(
  () => import("@/components/sections/CaseGrid").then((m) => m.CaseGrid),
  { ssr: false }
);

const Testimonials = dynamic(
  () =>
    import("@/components/sections/Testimonials").then((m) => m.Testimonials),
  { ssr: false }
);

export const metadata: Metadata = {
  title: "Cases de Sucesso",
  description:
    "Conheça os projetos que transformamos em sucesso para nossos clientes.",
};

export default function CasesPage() {
  return (
    <>
      <PageHeroImage
        badge="Portfólio"
        title="Cases &"
        titleAccent="Parcerias"
        description="Cada case é uma prova de que tecnologia certa + parceria real = resultados extraordinários."
        imageUrl="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1400&q=80"
        imageAlt="Escritório moderno de tecnologia"
      />
      <CaseGrid />
      <Testimonials />
    </>
  );
}
