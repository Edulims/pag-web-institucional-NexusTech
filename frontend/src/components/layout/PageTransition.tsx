"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * Transição de página leve, baseada apenas em CSS (animação de opacidade).
 *
 * Por que não Framer Motion / AnimatePresence aqui:
 * - `mode="wait"` bloqueava a montagem da página nova até a saída da antiga
 *   terminar, adicionando latência percebida a cada navegação.
 * - Animar a página inteira via JS competia com a hidratação e o prefetch.
 *
 * A `key={pathname}` força o React a remontar a subárvore a cada rota, o que
 * reinicia a animação CSS `page-in` (somente opacidade — barato p/ GPU).
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div key={pathname} className="animate-page-in">
      {children}
    </div>
  );
}
