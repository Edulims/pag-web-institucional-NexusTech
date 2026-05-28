import type { ReactNode } from "react";
import Image from "next/image";

interface PageHeroImageProps {
  badge?: string;
  title: string;
  titleAccent?: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  children?: ReactNode;
}

export function PageHeroImage({
  badge,
  title,
  titleAccent,
  description,
  imageUrl,
  imageAlt,
  children,
}: PageHeroImageProps) {
  return (
    <section className="relative min-h-[55vh] flex items-center justify-center overflow-hidden pt-24 pb-16">
      <Image
        src={imageUrl}
        alt={imageAlt}
        fill
        sizes="100vw"
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />

      <div className="relative z-10 container-content text-center animate-fade-in">
        {badge && (
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
            {badge}
          </p>
        )}
        <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
          {title}
          {titleAccent && (
            <>
              {" "}
              <span className="gradient-text">{titleAccent}</span>
            </>
          )}
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
