import type { overviewParams } from "@/types"
import { axiosInstance } from "../api"

export const fetchOverviewData = async (params: overviewParams) => {
  const { data } = await axiosInstance.get(`/api/overviewData`, {
    params: { ...params },
  })
  return data
}
