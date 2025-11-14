import http from "@/utils/interceptor";

export async function getUserInfo(id) {
  try {
    const response = await http.get(`/users/${id}`);
    return response;
  } catch (error) {
    console.error("Error fetching user info:", error);
    throw error;
  }
}
