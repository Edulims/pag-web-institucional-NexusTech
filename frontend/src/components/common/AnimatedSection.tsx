"use client";

import { memo, useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
}

const directionStyles: Record<string, string> = {
  up: "translate-y-[30px]",
  down: "translate-y-[-30px]",
  left: "translate-x-[-30px]",
  right: "translate-x-[30px]",
  none: "",
};

function AnimatedSectionBase({
  children,
  className,
  delay = 0,
  direction = "up",
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reveal = () => {
      el.style.transitionDelay = `${delay}s`;
      el.classList.add("opacity-100", "translate-x-0", "translate-y-0");
      el.classList.remove("opacity-0");
      const offset = directionStyles[direction];
      if (offset) el.classList.remove(offset);
    };

    // Elementos já visíveis no viewport (above-the-fold) revelam imediatamente
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      reveal();
      return;
    }

    // Elementos abaixo do fold usam IntersectionObserver
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          reveal();
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay, direction]);

  return (
    <div
      ref={ref}
      className={cn(
        "opacity-0 transition-all duration-500 ease-out",
        directionStyles[direction],
        className
      )}
    >
      {children}
    </div>
  );
}

export const AnimatedSection = memo(AnimatedSectionBase);
