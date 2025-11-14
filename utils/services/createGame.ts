import http from "@/utils/interceptor";

export async function createGame(value) {
  try {
    const response = await http.post(`/games`, value);
    return response;
  } catch (error) {
    console.error("Error creating game:", error);
    throw error;
  }
}
