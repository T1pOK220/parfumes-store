import { z } from "zod";

export const registrationSchema = z.object({
  first_name: z
    .string()
    .min(3, "Мінімум 3 символи"),
  last_name: z
    .string()
    .min(3, "Мінімум 3 символи"),

  email: z
    .string()
    .email("Некоректний email"),

  password: z
    .string()
    .min(8, "Пароль повинен містити мінімум 8 символів"),
});

export type RegistrationFormData =
  z.infer<typeof registrationSchema>;