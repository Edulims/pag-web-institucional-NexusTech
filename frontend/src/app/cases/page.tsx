import type { Metadata } from "next";
import { PageHeroImage } from "@/components/common/PageHeroImage";
import { CaseGrid } from "@/components/sections/CaseGrid";
import { Testimonials } from "@/components/sections/Testimonials";

export const metadata: Metadata = {
  title: "Cases de Sucesso",
  description:
    "Casos reais de comércios que colocaram a IA da Simplifica.AI pra trabalhar — resultados medidos nos primeiros 90 dias.",
};

export default function CasesPage() {
  return (
    <>
      <PageHeroImage
        badge="Resultados na prática"
        title="O que muda quando a"
        titleAccent="IA entra na operação"
        description="Casos anonimizados de clientes ativos. Menos tempo perdido, mais vendas recuperadas e custo lá embaixo."
        imageUrl="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1400&q=75&fm=webp&auto=format"
        imageAlt="Comércio local usando tecnologia no balcão"
      />
      <CaseGrid />
      <Testimonials />
    </>
  );
}
