import {
  Cloud,
  Code2,
  Database,
  Zap,
  Box,
  CreditCard,
  Shield,
  Award,
  Lock,
  BadgeCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface TechItem {
  name: string;
  Icon: LucideIcon;
  color: string;
}

interface CertItem {
  name: string;
  label: string;
  Icon: LucideIcon;
  colorClass: string;
  bgClass: string;
}

const TECH_ITEMS: TechItem[] = [
  { name: "AWS", Icon: Cloud, color: "#FF9900" },
  { name: "Google Cloud", Icon: Cloud, color: "#4285F4" },
  { name: "Microsoft Azure", Icon: Cloud, color: "#0078D4" },
  { name: "Next.js", Icon: Code2, color: "#ffffff" },
  { name: "React", Icon: Code2, color: "#61DAFB" },
  { name: "TypeScript", Icon: Code2, color: "#3178C6" },
  { name: "Python", Icon: Zap, color: "#FFD43B" },
  { name: "FastAPI", Icon: Zap, color: "#009688" },
  { name: "PostgreSQL", Icon: Database, color: "#336791" },
  { name: "Redis", Icon: Database, color: "#DC382D" },
  { name: "Docker", Icon: Box, color: "#2496ED" },
  { name: "Stripe", Icon: CreditCard, color: "#635BFF" },
];

const CERTIFICATIONS: CertItem[] = [
  {
    name: "ISO 27001",
    label: "Segurança da Informação",
    Icon: Shield,
    colorClass: "text-green-400",
    bgClass: "bg-green-400/10 border-green-400/25 hover:shadow-neon-green",
  },
  {
    name: "AWS Partner",
    label: "Cloud Solutions",
    Icon: Award,
    colorClass: "text-yellow-400",
    bgClass: "bg-yellow-400/10 border-yellow-400/25 hover:shadow-neon-yellow",
  },
  {
    name: "LGPD Compliant",
    label: "Proteção de Dados",
    Icon: Lock,
    colorClass: "text-blue-400",
    bgClass: "bg-blue-400/10 border-blue-400/25 hover:shadow-neon-primary",
  },
  {
    name: "Google Partner",
    label: "Cloud Platform",
    Icon: BadgeCheck,
    colorClass: "text-primary",
    bgClass: "bg-primary/10 border-primary/25 hover:shadow-neon-primary",
  },
];

export function PartnerMarquee() {
  return (
    <div className="bg-card/40 border-y border-border py-10">
      <div className="container-content">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="h-px flex-1 bg-border/60" />
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest whitespace-nowrap px-2">
            Stack de Tecnologia & Parcerias
          </p>
          <div className="h-px flex-1 bg-border/60" />
        </div>

        {/* Tech grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 mb-8">
          {TECH_ITEMS.map(({ name, Icon, color }) => (
            <div
              key={name}
              className="group flex flex-col items-center gap-2 p-3 rounded-xl border border-border/40 bg-background/30 hover:border-border hover:bg-card/80 transition-all duration-200"
            >
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: `${color}1a` }}
              >
                <Icon
                  className="h-4 w-4 transition-transform duration-200 group-hover:scale-110"
                  style={{ color }}
                  aria-hidden="true"
                />
              </div>
              <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors text-center leading-tight">
                {name}
              </span>
            </div>
          ))}
        </div>

        {/* Certifications divider */}
        <div className="flex items-center gap-4 mb-5">
          <div className="h-px flex-1 bg-border/40" />
          <p className="text-[10px] font-semibold text-muted-foreground/50 uppercase tracking-widest whitespace-nowrap">
            Certificações & Compliance
          </p>
          <div className="h-px flex-1 bg-border/40" />
        </div>

        {/* Certification badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {CERTIFICATIONS.map(({ name, label, Icon, colorClass, bgClass }) => (
            <div
              key={name}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-200 hover:scale-[1.02]",
                bgClass
              )}
            >
              <Icon
                className={cn("h-5 w-5 shrink-0", colorClass)}
                aria-hidden="true"
              />
              <div>
                <p className={cn("text-sm font-bold leading-none", colorClass)}>
                  {name}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5 leading-tight">
                  {label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
