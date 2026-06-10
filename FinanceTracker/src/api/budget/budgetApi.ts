import type { budgetParams } from "@/types"
import { axiosInstance } from "../api"

export const fetchBudget = async (params: budgetParams) => {
  const { data } = await axiosInstance.get(`/api/budget/${params.userId}`)
  return data
}

export const updateBudget = async (params: budgetParams) => {
  const { data } = await axiosInstance.put(`/api/budget/${params.id}`, {
    id: params.id,
    currency: params.currency,
    amount: params.amount,
  })

  return {
    id: data.id || "",
    amount: data.amount?.toString() || params.amount,
    currency: data.currency || params.currency,
  }
}
