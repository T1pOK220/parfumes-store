import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteFromFavorites } from "../services/favorites.service";
export function useDeleteFromFavorites() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn:deleteFromFavorites,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
    },
  });
}