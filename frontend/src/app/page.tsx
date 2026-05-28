import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Hero } from "@/components/sections/Hero";
import { PartnerMarquee } from "@/components/sections/PartnerMarquee";
import { HomeCTA } from "@/components/sections/HomeCTA";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/constants";

const Highlights = dynamic(
  () => import("@/components/sections/Highlights").then((m) => m.Highlights)
);

export const metadata: Metadata = {
  title: `${SITE_NAME} — ${SITE_TAGLINE}`,
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <PartnerMarquee />
      <Highlights />
      <HomeCTA />
    </>
  );
}
