import {
  MessageCircle,
  FileSpreadsheet,
  Printer,
  Smartphone,
  CreditCard,
  UtensilsCrossed,
  Instagram,
  CalendarClock,
  BadgeCheck,
  Rocket,
  Headphones,
  MapPin,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface ToolItem {
  name: string;
  Icon: LucideIcon;
  color: string;
}

interface TrustItem {
  name: string;
  label: string;
  Icon: LucideIcon;
  colorClass: string;
  bgClass: string;
}

// Ferramentas que o cliente já usa — a Simplifica.AI conversa com todas
const TOOLS: ToolItem[] = [
  { name: "WhatsApp", Icon: MessageCircle, color: "#25D366" },
  { name: "Planilha / Excel", Icon: FileSpreadsheet, color: "#21A366" },
  { name: "Impressora de cupom", Icon: Printer, color: "#94A3B8" },
  { name: "Tablet & Celular", Icon: Smartphone, color: "#3b82f6" },
  { name: "PIX & Maquininha", Icon: CreditCard, color: "#32BCAD" },
  { name: "Cardápio digital", Icon: UtensilsCrossed, color: "#F59E0B" },
  { name: "Instagram", Icon: Instagram, color: "#E1306C" },
  { name: "Agenda online", Icon: CalendarClock, color: "#bf5af2" },
];

const TRUST: TrustItem[] = [
  {
    name: "Sem fidelidade",
    label: "Cancele quando quiser",
    Icon: BadgeCheck,
    colorClass: "text-green-400",
    bgClass: "bg-green-400/10 border-green-400/25 hover:shadow-neon-green",
  },
  {
    name: "Setup incluso",
    label: "A gente configura pra você",
    Icon: Rocket,
    colorClass: "text-primary",
    bgClass: "bg-primary/10 border-primary/25 hover:shadow-neon-primary",
  },
  {
    name: "Suporte WhatsApp",
    label: "Resposta em até 1h útil",
    Icon: Headphones,
    colorClass: "text-accent",
    bgClass: "bg-accent/10 border-accent/25 hover:shadow-neon-accent",
  },
  {
    name: "Todo o Brasil",
    label: "Atendimento 100% remoto",
    Icon: MapPin,
    colorClass: "text-yellow-400",
    bgClass: "bg-yellow-400/10 border-yellow-400/25 hover:shadow-neon-yellow",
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
            Funciona com o que você já usa
          </p>
          <div className="h-px flex-1 bg-border/60" />
        </div>

        {/* Grid de ferramentas */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-8 gap-3 mb-8">
          {TOOLS.map(({ name, Icon, color }) => (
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

        {/* Divisor selos */}
        <div className="flex items-center gap-4 mb-5">
          <div className="h-px flex-1 bg-border/40" />
          <p className="text-[10px] font-semibold text-muted-foreground/50 uppercase tracking-widest whitespace-nowrap">
            Por que é simples confiar
          </p>
          <div className="h-px flex-1 bg-border/40" />
        </div>

        {/* Selos de confiança */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {TRUST.map(({ name, label, Icon, colorClass, bgClass }) => (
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
