import { PARTNERS, TECH_MARQUEE } from "@/lib/constants";

export function PartnerMarquee() {
  const partnerNames = PARTNERS.map((p) => p.name);
  const row1 = [...partnerNames, ...partnerNames];
  const row2 = [...TECH_MARQUEE, ...TECH_MARQUEE];

  return (
    <div
      className="relative overflow-hidden bg-card/40 border-y border-border py-4"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
      }}
    >
      {/* Linha 1: esquerda → direita */}
      <div className="flex overflow-hidden mb-3">
        <div className="flex shrink-0 gap-8 animate-marquee">
          {row1.map((name, i) => (
            <span
              key={`r1-${i}`}
              className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium whitespace-nowrap select-none"
            >
              {name}
            </span>
          ))}
        </div>
      </div>

      {/* Linha 2: direita → esquerda */}
      <div className="flex overflow-hidden">
        <div className="flex shrink-0 gap-8 animate-marquee-reverse">
          {row2.map((name, i) => (
            <span
              key={`r2-${i}`}
              className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium whitespace-nowrap select-none"
            >
              ◆ {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
