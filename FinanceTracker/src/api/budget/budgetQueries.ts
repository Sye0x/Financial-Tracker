import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

import { fetchBudget, updateBudget } from "./budgetApi"
import type { budgetParams } from "@/types"

export const useGetBudget = (params: budgetParams) => {
  return useQuery({
    queryKey: ["budget", params.userId],

    queryFn: () => fetchBudget(params),

    enabled: !!params.userId,
  })
}

export const useUpdateBudget = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (params: budgetParams) => updateBudget(params),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["budget", variables.userId],
      })
    },
  })
}
