"use client";

import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Linkedin, Github, Instagram, X, Share2 } from "lucide-react";
import { CONTACT_INFO } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface SocialLink {
  label: string;
  href: string;
  icon: ReactNode;
  color: string;
  hoverColor: string;
}

const socialLinks: SocialLink[] = [
  {
    label: "LinkedIn",
    href: CONTACT_INFO.linkedin,
    icon: <Linkedin className="h-5 w-5" />,
    color: "bg-[#0077b5]",
    hoverColor: "hover:bg-[#005885]",
  },
  {
    label: "GitHub",
    href: CONTACT_INFO.github,
    icon: <Github className="h-5 w-5" />,
    color: "bg-[#24292e]",
    hoverColor: "hover:bg-[#1a1e22]",
  },
  {
    label: "Instagram",
    href: CONTACT_INFO.instagram,
    icon: <Instagram className="h-5 w-5" />,
    color: "bg-gradient-to-br from-[#f09433] via-[#e6683c] via-[#dc2743] via-[#cc2366] to-[#bc1888]",
    hoverColor: "hover:opacity-90",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.05,
    },
  },
  exit: {
    transition: {
      staggerChildren: 0.05,
      staggerDirection: -1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.5, y: 10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 400, damping: 20 },
  },
  exit: {
    opacity: 0,
    scale: 0.5,
    y: 10,
    transition: { duration: 0.15 },
  },
};

export function SocialFloatingBar() {
  const [isOpen, setIsOpen] = useState(false);

  const whatsappHref = `https://wa.me/${CONTACT_INFO.whatsapp}?text=Olá! Gostaria de conhecer melhor os serviços da Nexus Tech.`;

  return (
    <div
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3"
      aria-label="Atalhos de contato"
    >
      {/* Social links - aparecem quando o menu está aberto */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="social-links"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="flex flex-col items-end gap-2.5"
          >
            {socialLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                variants={itemVariants}
                whileHover={{ scale: 1.1, x: -4 }}
                whileTap={{ scale: 0.95 }}
                className={cn(
                  "flex items-center gap-2.5 pl-3 pr-4 py-2.5 rounded-full text-white text-sm font-medium shadow-lg",
                  "transition-all duration-200",
                  link.color,
                  link.hoverColor
                )}
              >
                {link.icon}
                <span className="whitespace-nowrap">{link.label}</span>
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Botão toggle dos sociais */}
      <motion.button
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Fechar redes sociais" : "Abrir redes sociais"}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className={cn(
          "w-12 h-12 rounded-full shadow-xl flex items-center justify-center text-white",
          "transition-all duration-300",
          isOpen
            ? "bg-muted-foreground/60 hover:bg-muted-foreground/80"
            : "bg-secondary border border-border hover:border-primary/50 hover:bg-primary/20 text-muted-foreground hover:text-primary"
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          {isOpen ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <X className="h-5 w-5" />
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <Share2 className="h-5 w-5" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Botão WhatsApp — sempre visível */}
      <motion.a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`WhatsApp: ${CONTACT_INFO.whatsappDisplay}`}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.5 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.92 }}
        className="w-14 h-14 rounded-full bg-[#25d366] hover:bg-[#1ebe5d] shadow-xl shadow-[#25d366]/30 flex items-center justify-center text-white transition-colors duration-200"
      >
        {/* Ícone SVG do WhatsApp para fidelidade visual */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-7 w-7"
          aria-hidden="true"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </motion.a>

      {/* Tooltip de pulse no WhatsApp para chamar atenção */}
      <motion.span
        className="absolute bottom-0 right-0 w-14 h-14 rounded-full bg-[#25d366]/40 pointer-events-none"
        animate={{ scale: [1, 1.6, 1], opacity: [0.5, 0, 0.5] }}
        transition={{ duration: 2.5, repeat: 3, ease: "easeInOut" }}
        aria-hidden="true"
      />
    </div>
  );
}
