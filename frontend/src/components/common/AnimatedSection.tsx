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

    const revealInstant = () => {
      el.style.transition = "none";
      el.classList.add("opacity-100", "translate-x-0", "translate-y-0");
      el.classList.remove("opacity-0");
      const offset = directionStyles[direction];
      if (offset) el.classList.remove(offset);
    };

    const revealAnimated = () => {
      el.style.transitionDelay = `${delay}s`;
      el.classList.add("opacity-100", "translate-x-0", "translate-y-0");
      el.classList.remove("opacity-0");
      const offset = directionStyles[direction];
      if (offset) el.classList.remove(offset);
    };

    // Elementos já visíveis no viewport revelam sem animação (instant)
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      revealInstant();
      return;
    }

    // Elementos abaixo do fold usam IntersectionObserver
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          revealAnimated();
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
        "opacity-0 transition-[opacity,transform] duration-[420ms] ease-out",
        directionStyles[direction],
        className
      )}
    >
      {children}
    </div>
  );
}

export const AnimatedSection = memo(AnimatedSectionBase);
