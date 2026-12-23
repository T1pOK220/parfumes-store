import {z} from "zod"
export const filterSchema = z.object({
  brand: z.array(z.string()),
  category: z.array(z.string()),
  gender: z.array(z.enum(['female', 'male', 'unisex'])),
  min_price: z.number().nullable(),
  max_price: z.number().nullable(),
});

export type FilterSchema = z.infer<typeof filterSchema>;

export const defaultFilters: FilterSchema = {
  brand: [], category: [], gender: [], min_price: null, max_price: null,
};