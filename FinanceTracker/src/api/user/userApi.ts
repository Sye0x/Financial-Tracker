import type { authParams } from "@/types"
import { axiosInstance } from "../api"

export const useLogin = async (params: authParams) => {
  const { data } = await axiosInstance.post("/api/auth/login", params)

  return data
}

export const useRegister = async (params: authParams) => {
  const { data } = await axiosInstance.post("/api/auth/register", params)

  return data
}

export const useLogout = async () => {
  await axiosInstance.post("/api/auth/logout")
  localStorage.removeItem("persist:root")
}
