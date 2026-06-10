import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query"
import {
  addSavingAsync,
  fetchPaginatedSavings,
  removeSavingAsync,
  editSavingAsync,
  editSavedAsync,
} from "./savingApi"
import type { addItemParam, SearchParams } from "@/types"

export const useGetPaginatedSaving = (params: SearchParams) => {
  return useQuery({
    queryKey: ["saving", params],
    queryFn: () => fetchPaginatedSavings(params),
    enabled: !!params.userId,
    placeholderData: keepPreviousData,
  })
}

export const useAddSaving = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (params: addItemParam) => addSavingAsync(params),

    onSuccess: (_) => {
      queryClient.invalidateQueries({
        queryKey: ["saving"],
      })
    },
  })
}

export const useEditSaving = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      userId,
      savingId,
      title,
      savingAmount,
    }: {
      userId: string
      savingId: string
      title: string
      savingAmount: string
    }) => editSavingAsync(userId, savingId, title, savingAmount),

    onSuccess: (_) => {
      queryClient.invalidateQueries({
        queryKey: ["saving"],
      })
    },
  })
}

export const useEditSaved = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      savingId,
      saved,
      opt,
    }: {
      savingId: string
      saved: string
      opt: string
    }) => editSavedAsync(savingId, saved, opt),

    onSuccess: (_) => {
      queryClient.invalidateQueries({
        queryKey: ["saving"],
      })
    },
  })
}

export const useRemoveSaving = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ userId, savingId }: { userId: string; savingId: string }) =>
      removeSavingAsync(userId, savingId),

    onSuccess: (_) => {
      queryClient.invalidateQueries({
        queryKey: ["saving"],
      })
    },
  })
}
