import http from "@/utils/interceptor";

export async function getAllGames(params) {
  try {
    const response = await http.get(`/games`, { params });
    return response;
  } catch (error) {
    console.error("Error fetching games:", error);
    throw error;
  }
}
