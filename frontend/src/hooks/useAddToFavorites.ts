import { useMutation,useQueryClient} from "@tanstack/react-query";
import { addToFavorites } from "../services/favorites.service";
export const useAddToFavourites = () => {
  const queryClient = useQueryClient();
    return useMutation({
        mutationFn:addToFavorites,
        onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
    },
    })
};