import { z } from "zod";

const emptyToNull = (v: unknown) =>
  typeof v === "string" && v.trim() === "" ? null : v;

const optionalText = (min: number, msg: string) =>
  z.preprocess(emptyToNull, z.string().min(min, msg).nullable());

export const updateUserSchema = z.object({
  first_name: optionalText(3, "Мінімум 3 символи"),
  last_name: optionalText(3, "Мінімум 3 символи"),
  email: z.preprocess(emptyToNull, z.email("Некоректний email").nullable()),
  password: optionalText(8, "Пароль повинен містити мінімум 8 символів"),
});

export type UpdateUserInput = z.input<typeof updateUserSchema>;
export type UpdateUserSchema = z.output<typeof updateUserSchema>;