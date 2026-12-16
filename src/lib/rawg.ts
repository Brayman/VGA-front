import axios from "axios"

const API_KEY = import.meta.env.VITE_RAWG_API_KEY

export const rawg = axios.create({
  baseURL: "https://api.rawg.io/api",
  params: {
    key: API_KEY,
  },
})

export async function searchGames(query: string) {
  const { data } = await rawg.get("/games", {
    params: {
      search: query,
      page_size: 8,
    },
  })
  return data.results
}