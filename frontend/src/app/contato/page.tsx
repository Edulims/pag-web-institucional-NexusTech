import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { PageHeroImage } from "@/components/common/PageHeroImage";

const ContactForm = dynamic(
  () =>
    import("@/components/sections/ContactForm").then((m) => m.ContactForm),
  { ssr: false }
);

const ContactInfo = dynamic(
  () =>
    import("@/components/sections/ContactInfo").then((m) => m.ContactInfo),
  { ssr: false }
);

export const metadata: Metadata = {
  title: "Contato",
  description: "Entre em contato com a Nexus Tech.",
};

export default function ContatoPage() {
  return (
    <>
      <PageHeroImage
        badge="Contato"
        title="Vamos construir"
        titleAccent="algo juntos?"
        description="Conte-nos sobre seu projeto. Respondemos em até 24 horas."
        imageUrl="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1400&q=80"
        imageAlt="Escritório moderno à noite"
      />

      <section className="section-padding">
        <div className="container-content">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Coluna esquerda: informações de contato */}
            <ContactInfo />

            {/* Coluna direita: formulário */}
            <div className="lg:sticky lg:top-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
