import http from "@/utils/interceptor";

export async function editGame(value, id) {
  try {
    const response = await http.put(`/games/${id}`, value);
    return response;
  } catch (error) {
    console.error("Error fetching game:", error);
    throw error;
  }
}
