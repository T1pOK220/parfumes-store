import { useMutation, useQueryClient } from "@tanstack/react-query";
import { changeQuantity } from "../services/cart.service";
export function useChangeQuantity() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn:changeQuantity,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });
}