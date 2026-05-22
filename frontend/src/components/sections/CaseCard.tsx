import { TrendingUp, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Case } from "@/types";

interface CaseCardProps {
  caseItem: Case;
  delay?: number;
}

const categoryGradients: Record<string, string> = {
  "E-commerce": "from-blue-600/30 to-cyan-500/20",
  "Mobile & Web": "from-violet-600/30 to-purple-500/20",
  "Fintech": "from-emerald-600/30 to-green-500/20",
  "HealthTech": "from-rose-600/30 to-pink-500/20",
  "IoT": "from-amber-600/30 to-orange-500/20",
  "EdTech": "from-indigo-600/30 to-blue-500/20",
};

const categoryAccents: Record<string, string> = {
  "E-commerce": "text-cyan-400",
  "Mobile & Web": "text-violet-400",
  "Fintech": "text-emerald-400",
  "HealthTech": "text-rose-400",
  "IoT": "text-amber-400",
  "EdTech": "text-indigo-400",
};

export function CaseCard({ caseItem }: CaseCardProps) {
  const gradientClass = categoryGradients[caseItem.category] ?? "from-secondary to-card";
  const accentClass = categoryAccents[caseItem.category] ?? "text-green-400";

  return (
    <div className="group rounded-xl border border-border bg-card overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 flex flex-col h-full">
      {/* Image area */}
      <div className={`relative h-48 bg-gradient-to-br ${gradientClass} overflow-hidden flex-shrink-0`}>
        {/* Número decorativo */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-7xl font-bold text-white/5 select-none leading-none">
            {caseItem.id.toString().padStart(2, "0")}
          </span>
        </div>

        {/* Grade decorativa */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Overlay de hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-0 group-hover:opacity-80 transition-opacity duration-300" />

        {/* Badge de categoria */}
        <div className="absolute top-4 left-4 z-10">
          <Badge variant="default" className="text-xs backdrop-blur-sm">
            {caseItem.category}
          </Badge>
        </div>

        {/* Ícone "ver mais" no hover */}
        <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
            <ArrowUpRight className="h-4 w-4 text-white" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
          {caseItem.client}
        </p>
        <h3 className="font-bold text-foreground text-xl mb-3 group-hover:text-primary transition-colors leading-tight">
          {caseItem.title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3 flex-1">
          {caseItem.description}
        </p>

        {/* Result highlight */}
        <div className="flex items-center gap-2 text-sm mb-4 p-3 rounded-lg bg-card border border-border/60">
          <TrendingUp className={`h-4 w-4 flex-shrink-0 ${accentClass}`} />
          <span className={`font-semibold ${accentClass}`}>{caseItem.result}</span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {caseItem.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}
