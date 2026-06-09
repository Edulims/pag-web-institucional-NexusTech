import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "next-themes";
import dynamic from "next/dynamic";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/common/SmoothScroll";
import { PageTransition } from "@/components/layout/PageTransition";
import { SITE_NAME, SITE_DESCRIPTION } from "@/lib/constants";
import "./globals.css";

// SocialFloatingBar carregado de forma lazy — não é necessário no SSR e
// contém animações Framer Motion que aumentam o bundle do carregamento inicial
const SocialFloatingBar = dynamic(
  () => import("@/components/common/SocialFloatingBar").then((m) => m.SocialFloatingBar),
  { ssr: false }
);

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "inteligência artificial",
    "automação",
    "PMEs",
    "comércio local",
    "robô de WhatsApp",
    "gestão de vendas",
    "SaaS acessível",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    siteName: SITE_NAME,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className={jakarta.variable}>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <SmoothScroll>
            <Header />
            <PageTransition>
              <main>{children}</main>
            </PageTransition>
            <Footer />
            <SocialFloatingBar />
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
