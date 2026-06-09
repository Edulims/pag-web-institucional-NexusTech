import type { Metadata } from "next";
import { PageHeroImage } from "@/components/common/PageHeroImage";
import { SolutionsDetail } from "@/components/sections/SolutionsDetail";
import { HomeCTA } from "@/components/sections/HomeCTA";

export const metadata: Metadata = {
  title: "Soluções",
  description:
    "Da automação simples ao SaaS robusto: automações com IA, gestão e BI, sites e e-commerce, apps web e mobile, segurança e conformidade (LGPD/ISO 27001) e infraestrutura em nuvem — para qualquer tamanho de empresa.",
};

export default function SolucoesPage() {
  return (
    <>
      <PageHeroImage
        badge="Nossas soluções"
        title="Tecnologia que cabe"
        titleAccent="no seu momento"
        description="Do sistema simples e das automações ao SaaS robusto, web, mobile e e-commerce — além de segurança da informação, conformidade e nuvem. Soluções variadas com IA para acelerar entrega, desempenho e análise."
        imageUrl="https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=1400&q=75&fm=webp&auto=format"
        imageAlt="Tela de código e tecnologia moderna"
      />
      <SolutionsDetail />
      <HomeCTA />
    </>
  );
}
