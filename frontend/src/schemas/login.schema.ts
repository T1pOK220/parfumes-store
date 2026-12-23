import { z } from "zod";
export const loginSchema = z.object({
  email: z
    .string()
    .email("Некоректний email"),

  password: z
    .string()
    .min(8, "Пароль повинен містити мінімум 8 символів"),
});

export type LoginFormData =
  z.infer<typeof loginSchema>;