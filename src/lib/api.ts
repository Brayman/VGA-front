import axios from "axios"

export const api = axios.create({
  baseURL: "http://localhost:8000",
})

export type Rating = {
  id: number
  name: string
  score: number
  released?: string
  background_image?: string
}

export async function getRatings(): Promise<Rating[]> {
  const { data } = await api.get("/ratings")
  return data
}

export async function saveRating(rating: Rating): Promise<Rating> {
  const { data } = await api.post("/ratings", rating)
  return data
}

export async function deleteRating(id: number): Promise<void> {
  await api.delete(`/ratings/${id}`)
}