import { useQuery,} from "@tanstack/react-query";
import { getFavorites } from "../services/favorites.service"
export const useFavourites = () => {
  return useQuery({
    queryKey: ["favorites"],
    queryFn: getFavorites,
  });
};