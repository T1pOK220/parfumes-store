import {  useQuery} from "@tanstack/react-query";
import { getParfumes,filterParfumes } from "../services/parfumes.service";
import type { FilterSchema } from "../schemas/filter.schema";
export const useParfumes = () => {
  return useQuery({
    queryKey: ["perfumes"],
    queryFn: getParfumes,
  });
};
export const useFilterParfume = (filters: FilterSchema) => {
  return useQuery({
    queryKey: ['parfumes', filters],
    queryFn: () => filterParfumes(filters),
  });
};