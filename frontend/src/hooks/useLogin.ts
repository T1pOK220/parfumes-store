import { useMutation, useQueryClient } from "@tanstack/react-query";
import {login} from "../services/auth.service";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context/use-app-context";
export function useLogin() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const {saveToken}=useAppContext();
  return useMutation({
    mutationFn:login,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["token"] });
      saveToken(data.token);
      navigate("/")
    },
  });
}