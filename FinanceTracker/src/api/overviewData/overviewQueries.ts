import { useQuery } from "@tanstack/react-query"

import { fetchOverviewData } from "./overviewApi"
import type { overviewParams } from "@/types"

export const useGetOverviewData = (params: overviewParams) => {
  return useQuery({
    queryKey: ["overview", params.userId],

    queryFn: () => fetchOverviewData(params),

    enabled: !!params.userId,
  })
}
