import type { Metadata } from "next";
import { PageHeroImage } from "@/components/common/PageHeroImage";
import { Pricing } from "@/components/sections/Pricing";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { HomeCTA } from "@/components/sections/HomeCTA";

export const metadata: Metadata = {
  title: "Planos",
  description:
    "Planos da Simplifica.AI a partir de R$197/mês. Assinatura mensal, setup incluso e suporte por WhatsApp — sem fidelidade. Veja o que entregamos e como colocamos no ar.",
};

export default function PlanosPage() {
  return (
    <>
      <PageHeroImage
        badge="Planos e investimento"
        title="Cabe no orçamento,"
        titleAccent="cresce com você"
        description="Assinatura mensal, setup incluso e suporte por WhatsApp. Sem fidelidade — cancele quando quiser."
        imageUrl="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1400&q=75&fm=webp&auto=format"
        imageAlt="Equipe analisando vendas e resultados em telas"
      />
      <Pricing showHeader={false} />
      <ProcessSteps />
      <HomeCTA />
    </>
  );
}
