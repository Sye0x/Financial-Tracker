import type { addItemParam, SearchParams } from "@/types"
import { api, axiosInstance } from "../api"

export const fetchPaginatedExpenses = async (params: SearchParams) => {
  const { data } = await axiosInstance.get(`/api/expenses`, {
    params: { ...params },
  })

  return data
}

export const addExpenseAsync = async (params: addItemParam) => {
  const response = await api(`/api/expenses`, {
    method: "POST",

    body: JSON.stringify({
      ...params,
    }),
  })

  return response.data?.expenses || response.expenses
}

export const editExpenseAsync = async (
  budgetId: string,
  expenseId: string,
  title: string,
  amount: string,
  category: string
) => {
  const response = await api(`/api/expenses`, {
    method: "PUT",

    body: JSON.stringify({
      budgetId,
      expenseId,
      title,
      amount,
      category,
    }),
  })

  return response.data?.expenses || response.expenses
}

export const removeExpenseAsync = async (
  budgetId: string,
  expenseId: string
) => {
  const response = await api(`/api/expenses`, {
    method: "DELETE",

    body: JSON.stringify({
      budgetId,
      expenseId,
    }),
  })

  return response.data?.expenses || response.expenses
}
