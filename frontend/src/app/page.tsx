import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { PartnerMarquee } from "@/components/sections/PartnerMarquee";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { Highlights } from "@/components/sections/Highlights";
import { Pricing } from "@/components/sections/Pricing";
import { HomeCTA } from "@/components/sections/HomeCTA";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/constants";

export const metadata: Metadata = {
  title: `${SITE_NAME} — ${SITE_TAGLINE}`,
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <PartnerMarquee />
      <ServicesSection />
      <Highlights />
      <Pricing />
      <HomeCTA />
    </>
  );
}
