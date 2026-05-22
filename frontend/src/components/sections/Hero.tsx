import Link from "next/link";
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE_NAME, SITE_TAGLINE, SITE_DESCRIPTION } from "@/lib/constants";

const techStack = ["Next.js", "FastAPI", "React", "Python", "TypeScript", "PostgreSQL", "Docker"];

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-background" />

      {/* Radial glow principal (primary) */}
      <div className="glow-blob absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="w-[700px] h-[700px] rounded-full opacity-20"
          style={{
            background: "radial-gradient(circle, hsl(217 91% 60% / 0.5) 0%, transparent 65%)",
            filter: "blur(50px)",
          }}
        />
      </div>

      {/* Glow secundário accent (canto superior direito) */}
      <div
        className="glow-blob absolute top-0 right-0 w-[400px] h-[400px] opacity-15 pointer-events-none"
        style={{
          background: "radial-gradient(circle, hsl(280 100% 70% / 0.6) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Glow terciário accent (canto inferior esquerdo) */}
      <div
        className="glow-blob absolute bottom-0 left-0 w-[300px] h-[300px] opacity-10 pointer-events-none"
        style={{
          background: "radial-gradient(circle, hsl(217 91% 60% / 0.5) 0%, transparent 70%)",
          filter: "blur(50px)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 container-content text-center pt-24">
        {/* Badge */}
        <div
          className="animate-fade-in-up inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-8 backdrop-blur-sm"
          style={{ animationDelay: "0.2s" }}
        >
          <Sparkles className="h-3.5 w-3.5 text-accent" />
          Inovação · Segurança · Performance
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6">
          <span
            className="animate-fade-in-up block text-foreground mb-2"
            style={{ animationDelay: "0.3s" }}
          >
            {SITE_NAME}
          </span>
          <span
            className="animate-fade-in-up block gradient-text"
            style={{ animationDelay: "0.45s" }}
          >
            {SITE_TAGLINE}
          </span>
        </h1>

        {/* Description */}
        <p
          className="animate-fade-in-up text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ animationDelay: "0.6s" }}
        >
          {SITE_DESCRIPTION}
        </p>

        {/* CTAs */}
        <div
          className="animate-fade-in-up flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          style={{ animationDelay: "0.75s" }}
        >
          <Button variant="glow" size="xl" asChild>
            <Link href="/cases">
              Ver Cases
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
          <Button variant="outline" size="xl" asChild>
            <Link href="/contato">Fale Conosco</Link>
          </Button>
        </div>

        {/* Tech stack strip */}
        <div
          className="animate-fade-in-up flex flex-wrap items-center justify-center gap-3 mb-8"
          style={{ animationDelay: "0.9s" }}
        >
          <span className="text-xs text-muted-foreground uppercase tracking-widest mr-1">
            Stack:
          </span>
          {techStack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-full text-xs font-medium border border-border/60 bg-card/50 text-muted-foreground backdrop-blur-sm hover:border-primary/40 hover:text-primary transition-colors cursor-default"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Scroll indicator */}
        <div
          className="animate-fade-in absolute bottom-8 left-1/2 -translate-x-1/2"
          style={{ animationDelay: "1.2s" }}
        >
          <div className="animate-scroll-bounce flex flex-col items-center gap-2 text-muted-foreground">
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <ChevronDown className="h-4 w-4" />
          </div>
        </div>
      </div>
    </section>
  );
}
