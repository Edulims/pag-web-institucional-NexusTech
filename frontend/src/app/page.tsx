import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { SITE_NAME, SITE_DESCRIPTION } from "@/lib/constants";

const Hero = dynamic(
  () => import("@/components/sections/Hero").then((m) => m.Hero),
  {
    ssr: false,
    loading: () => <div style={{ minHeight: "100vh" }} />,
  }
);

const PartnerMarquee = dynamic(
  () =>
    import("@/components/sections/PartnerMarquee").then(
      (m) => m.PartnerMarquee
    ),
  { ssr: false }
);

const Highlights = dynamic(
  () => import("@/components/sections/Highlights").then((m) => m.Highlights),
  { ssr: false }
);

export const metadata: Metadata = {
  title: `${SITE_NAME} — ${SITE_DESCRIPTION.slice(0, 60)}`,
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <PartnerMarquee />
      <Highlights />
    </>
  );
}
