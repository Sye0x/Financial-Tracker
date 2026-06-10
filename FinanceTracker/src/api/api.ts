import axios from "axios"

const API_URL = "http://localhost:3000"

export async function api(path: string, options: RequestInit = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  })

  const text = await res.text()

  let data = null

  if (text) {
    try {
      data = JSON.parse(text)
    } catch {
      throw new Error("Invalid server response")
    }
  }

  if (!res.ok) {
    throw new Error(data?.message || data?.error || "API error")
  }

  return data
}

export const axiosInstance = axios.create({
  baseURL: API_URL,
  timeout: 60 * 1000,
})
