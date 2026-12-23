import { useMutation, useQueryClient } from "@tanstack/react-query";
import {registration} from "../services/auth.service";
import { useNavigate } from "react-router-dom";
export function useRegistration() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  return useMutation({
    mutationFn:registration,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user"] });
      navigate("/login")
    },
  });
}