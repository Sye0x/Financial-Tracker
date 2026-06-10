import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query"
import {
  addExpenseAsync,
  editExpenseAsync,
  removeExpenseAsync,
  fetchPaginatedExpenses,
} from "./expenseApi"
import type { addItemParam, SearchParams } from "@/types"

export const useGetPaginatedExpenses = (params: SearchParams) => {
  return useQuery({
    queryKey: ["expenses", params],
    queryFn: () => fetchPaginatedExpenses(params),
    enabled: !!params.budgetId,
    placeholderData: keepPreviousData,
  })
}

export const useAddExpense = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (params: addItemParam) => addExpenseAsync(params),

    onSuccess: (_) => {
      queryClient.invalidateQueries({
        queryKey: ["expenses"],
      })
    },
  })
}

export const useEditExpense = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      budgetId,
      expenseId,
      title,
      amount,
      category,
    }: {
      budgetId: string
      expenseId: string
      title: string
      amount: string
      category: string
    }) => editExpenseAsync(budgetId, expenseId, title, amount, category),

    onSuccess: (_) => {
      queryClient.invalidateQueries({
        queryKey: ["expenses"],
      })
    },
  })
}

export const useRemoveExpense = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      budgetId,
      expenseId,
    }: {
      budgetId: string
      expenseId: string
    }) => removeExpenseAsync(budgetId, expenseId),

    onSuccess: (_) => {
      queryClient.invalidateQueries({
        queryKey: ["expenses"],
      })
    },
  })
}
