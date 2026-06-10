import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useLogin, useLogout, useRegister } from "./userApi";
import type { authParams } from "@/types";

export const useLoginQuery = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (params: authParams) => useLogin(params),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["auth"] });
    },
  });
};

export const useRegisterQuery = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (params: authParams) => useRegister(params),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["auth"] });
    },
  });
};

export const useLogoutQuery = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => await useLogout(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["auth"] });
    },
  });
};
