import type { Metadata } from "next";
import { PageHeroImage } from "@/components/common/PageHeroImage";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { ContactInfo } from "@/components/sections/ContactInfo";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Agende uma demonstração gratuita da Simplifica.AI. Resposta em até 1 hora útil, atendimento remoto em todo o Brasil.",
};

export default function ContatoPage() {
  return (
    <>
      <PageHeroImage
        badge="Vamos conversar"
        title="Agende sua"
        titleAccent="demonstração gratuita"
        description="A gente mostra, no seu negócio, onde a IA economiza tempo e recupera vendas — sem compromisso."
        imageUrl="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1400&q=75&fm=webp&auto=format"
        imageAlt="Ambiente de trabalho moderno à noite"
      />

      <section className="section-padding">
        <div className="container-content">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Coluna esquerda: informações de contato */}
            <ContactInfo />

            {/* Coluna direita: chamada direta (WhatsApp / e-mail) */}
            <div className="lg:sticky lg:top-8">
              <ContactCTA />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
