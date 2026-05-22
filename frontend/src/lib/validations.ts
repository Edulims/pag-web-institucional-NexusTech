import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Nome deve ter no mínimo 2 caracteres").max(100),
  email: z.string().email("Email inválido"),
  phone: z.string().max(20).optional().or(z.literal("")),
  subject: z.string().min(3, "Assunto deve ter no mínimo 3 caracteres").max(200),
  message: z.string().min(10, "Mensagem deve ter no mínimo 10 caracteres").max(2000),
});

export type ContactFormData = z.infer<typeof contactSchema>;
