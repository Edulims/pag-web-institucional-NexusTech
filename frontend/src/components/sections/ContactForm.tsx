"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useContactForm } from "@/hooks/useContactForm";
import { cn } from "@/lib/utils";

export function ContactForm() {
  const { form, status, errorMessage, onSubmit } = useContactForm();
  const { register, formState: { errors } } = form;

  return (
    <div className="relative rounded-2xl border border-border bg-card overflow-hidden">
      {/* Linha de gradiente no topo do card — estática, sem animação contínua */}
      <div
        className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary"
      />

      <div className="p-8">
        <h2 className="text-2xl font-bold text-foreground mb-1">Agende sua demonstração</h2>
        <p className="text-muted-foreground mb-8 text-sm">
          Preencha o formulário e respondemos em até 1 hora útil.
        </p>

        <AnimatePresence mode="wait">
          {status === "success" ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center text-center py-10"
            >
              <div className="relative mb-6">
                <div className="w-20 h-20 rounded-full bg-green-400/10 flex items-center justify-center">
                  <CheckCircle className="h-10 w-10 text-green-400" />
                </div>
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-green-400/30"
                  animate={{ scale: [1, 1.4, 1], opacity: [1, 0, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Recebemos seu pedido!</h3>
              <p className="text-muted-foreground text-sm max-w-xs">
                Entraremos em contato em até 1 hora útil para marcar sua demonstração gratuita. Fique de olho no WhatsApp!
              </p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={onSubmit}
              className="space-y-5"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-medium">
                    Nome <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="name"
                    placeholder="Seu nome completo"
                    {...register("name")}
                    className={cn(errors.name && "border-destructive focus-visible:ring-destructive")}
                  />
                  {errors.name && (
                    <p className="text-xs text-destructive flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium">
                    Email <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    {...register("email")}
                    className={cn(errors.email && "border-destructive focus-visible:ring-destructive")}
                  />
                  {errors.email && (
                    <p className="text-xs text-destructive flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-sm font-medium">
                    Telefone
                  </Label>
                  <Input
                    id="phone"
                    placeholder="+55 (11) 99999-9999"
                    {...register("phone")}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject" className="text-sm font-medium">
                    Assunto <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="subject"
                    placeholder="Como podemos ajudar?"
                    {...register("subject")}
                    className={cn(errors.subject && "border-destructive focus-visible:ring-destructive")}
                  />
                  {errors.subject && (
                    <p className="text-xs text-destructive flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {errors.subject.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-sm font-medium">
                  Mensagem <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  id="message"
                  rows={5}
                  placeholder="Descreva seu projeto ou necessidade..."
                  {...register("message")}
                  className={cn(
                    "resize-none",
                    errors.message && "border-destructive focus-visible:ring-destructive"
                  )}
                />
                {errors.message && (
                  <p className="text-xs text-destructive flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {errors.message.message}
                  </p>
                )}
              </div>

              {status === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-sm text-destructive p-3 rounded-lg bg-destructive/10 border border-destructive/20"
                >
                  <AlertCircle className="h-4 w-4 flex-shrink-0" />
                  {errorMessage}
                </motion.div>
              )}

              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={status === "loading"}
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Enviar Mensagem
                  </>
                )}
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                Ao enviar, você concorda com nossa política de privacidade.
              </p>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
