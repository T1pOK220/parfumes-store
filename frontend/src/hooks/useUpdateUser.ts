import { useMutation, useQueryClient } from "@tanstack/react-query";
import { changeInfo } from "../services/user.service";
export function useUpdateUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn:changeInfo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
  });
}