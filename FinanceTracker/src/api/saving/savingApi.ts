import type { addItemParam, SearchParams } from "@/types"
import { api, axiosInstance } from "../api"

export const fetchPaginatedSavings = async (params: SearchParams) => {
  const { data } = await axiosInstance.get(`/api/saving`, {
    params: { ...params },
  })
  return data
}

export const addSavingAsync = async (params: addItemParam) => {
  const response = await api(`/api/saving`, {
    method: "POST",

    body: JSON.stringify({
      ...params,
    }),
  })

  return response.data?.savings || response.savings
}

export const editSavingAsync = async (
  userId: string,
  savingId: string,
  title: string,
  savingAmount: string
) => {
  const response = await api(`/api/saving`, {
    method: "PUT",

    body: JSON.stringify({
      userId,
      savingId,
      title,
      savingAmount,
    }),
  })

  return response.data?.savings || response.savings
}

export const editSavedAsync = async (
  savingId: string,
  saved: string,
  opt: string
) => {
  const response = await api(`/api/saving/saved`, {
    method: "PUT",

    body: JSON.stringify({
      savingId,
      saved,
      opt,
    }),
  })

  return response.data?.savings || response.savings
}

export const removeSavingAsync = async (userId: string, savingId: string) => {
  const response = await api(`/api/saving`, {
    method: "DELETE",

    body: JSON.stringify({
      userId,
      savingId,
    }),
  })

  return response.data?.savings || response.savings
}
