import http from "@/utils/interceptor";

export async function getGameById(id) {
  try {
    const response = await http.get(`/games/${id}`);
    return response;
  } catch (error) {
    console.error("Error fetching game:", error);
    throw error;
  }
}
