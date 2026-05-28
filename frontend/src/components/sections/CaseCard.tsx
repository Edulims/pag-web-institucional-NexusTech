"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Case } from "@/types";

interface CaseCardProps {
  caseItem: Case;
  delay?: number;
}

export function CaseCard({ caseItem }: CaseCardProps) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group flex flex-col bg-card border border-border/60 rounded-2xl overflow-hidden hover:border-primary/50 hover:shadow-neon-primary transition-all duration-300 w-full"
    >
      {/* Imagem 16:9 */}
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={caseItem.image}
          alt={`Case ${caseItem.title} — ${caseItem.client}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          loading="lazy"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent" />
        {/* Badge de categoria sobre a imagem */}
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary/90 text-primary-foreground backdrop-blur-sm shadow-neon-primary">
            {caseItem.category}
          </span>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="flex flex-col gap-3 p-5 flex-1">
        <div>
          <h3 className="text-lg font-bold text-foreground mb-0.5 leading-tight">
            {caseItem.title}
          </h3>
          <p className="text-xs text-muted-foreground uppercase tracking-wider">
            {caseItem.client}
          </p>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
          {caseItem.description}
        </p>

        {/* Resultado em destaque */}
        <div className="rounded-xl bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30 px-4 py-3 group-hover:border-primary/60 group-hover:shadow-neon-primary transition-all duration-300">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">
            Resultado
          </p>
          <p className="text-sm font-bold text-primary text-glow-primary">{caseItem.result}</p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
          {caseItem.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 rounded-full text-xs font-medium border border-border/60 bg-secondary/60 text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
