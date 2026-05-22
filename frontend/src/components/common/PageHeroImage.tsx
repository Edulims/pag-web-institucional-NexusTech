"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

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
        unoptimized
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />

      <div className="relative z-10 container-content text-center">
        {badge && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm font-medium text-primary uppercase tracking-wider mb-3"
          >
            {badge}
          </motion.p>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-bold text-foreground mb-6"
        >
          {title}
          {titleAccent && (
            <>
              {" "}
              <span className="gradient-text">{titleAccent}</span>
            </>
          )}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
        >
          {description}
        </motion.p>
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8"
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
