import {
  Code2,
  Braces,
  FileCode2,
  Atom,
  Triangle,
  Hexagon,
  Zap,
  Database,
  Cloud,
  Container,
  BrainCircuit,
  BarChart3,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface ToolItem {
  name: string;
  Icon: LucideIcon;
  color: string;
}

// Tecnologias e frameworks que dominamos e usamos no dia a dia
const TECH: ToolItem[] = [
  { name: "Python", Icon: Code2, color: "#3776AB" },
  { name: "JavaScript", Icon: Braces, color: "#F7DF1E" },
  { name: "TypeScript", Icon: FileCode2, color: "#3178C6" },
  { name: "React", Icon: Atom, color: "#61DAFB" },
  { name: "Next.js", Icon: Triangle, color: "#ffffff" },
  { name: "Node.js", Icon: Hexagon, color: "#8CC84B" },
  { name: "FastAPI", Icon: Zap, color: "#009688" },
  { name: "PostgreSQL", Icon: Database, color: "#4169E1" },
  { name: "AWS & Cloud", Icon: Cloud, color: "#FF9900" },
  { name: "Docker", Icon: Container, color: "#2496ED" },
  { name: "IA & Machine Learning", Icon: BrainCircuit, color: "#bf5af2" },
  { name: "Dados & BI", Icon: BarChart3, color: "#3b82f6" },
];

function ToolCard({ name, Icon, color }: ToolItem) {
  return (
    <div className="group flex flex-col items-center gap-2 p-3 rounded-xl border border-border/40 bg-background/30 hover:border-border hover:bg-card/80 transition-all duration-200">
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
  );
}

export function PartnerMarquee() {
  return (
    <div className="bg-card/40 border-y border-border py-10">
      <div className="container-content">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="h-px flex-1 bg-border/60" />
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest whitespace-nowrap px-2">
            Tecnologias &amp; frameworks que dominamos
          </p>
          <div className="h-px flex-1 bg-border/60" />
        </div>

        {/* Stack técnico */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
          {TECH.map((item) => (
            <ToolCard key={item.name} {...item} />
          ))}
        </div>
      </div>
    </div>
  );
}
