import { useMutation,useQueryClient} from "@tanstack/react-query";
import { clearFavorites } from "../services/favorites.service";
export const useClearFavourites = () => {
  const queryClient = useQueryClient();
    return useMutation({
        mutationFn:clearFavorites,
        onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
    },
    })
};