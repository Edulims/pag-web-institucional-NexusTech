"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CaseCard } from "./CaseCard";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { CASES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const categories = ["Todos", ...Array.from(new Set(CASES.map((c) => c.category)))];

export function CaseGrid() {
  const [activeCategory, setActiveCategory] = useState("Todos");

  const filtered =
    activeCategory === "Todos"
      ? CASES
      : CASES.filter((c) => c.category === activeCategory);

  return (
    <section className="section-padding">
      <div className="container-content">
        {/* Filter tabs */}
        <AnimatedSection className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 overflow-hidden",
                activeCategory === cat
                  ? "text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"
              )}
            >
              {/* Fundo animado do item ativo */}
              {activeCategory === cat && (
                <motion.span
                  layoutId="active-filter"
                  className="absolute inset-0 rounded-full bg-primary"
                  style={{ originY: "0px" }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          ))}
        </AnimatedSection>

        {/* Contagem de resultados */}
        <AnimatePresence mode="wait">
          <motion.p
            key={activeCategory}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            className="text-center text-sm text-muted-foreground mb-8"
          >
            {filtered.length} {filtered.length === 1 ? "projeto" : "projetos"} encontrado
            {filtered.length !== 1 ? "s" : ""}
            {activeCategory !== "Todos" && (
              <> em <span className="text-primary font-medium">{activeCategory}</span></>
            )}
          </motion.p>
        </AnimatePresence>

        {/* Grid — layout removido do container; layout nos items individuais é suficiente */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((caseItem, i) => (
              <motion.div
                key={caseItem.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                // duration uniforme — sem delay crescente para não empilhar animações ao filtrar
                transition={{ duration: 0.25 }}
                className="flex"
              >
                <CaseCard caseItem={caseItem} delay={0} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
