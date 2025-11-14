import http from "@/utils/interceptor";

export async function getAllUsers() {
  try {
    const response = await http.get(`/users`);
    return response;
  } catch (error) {
    console.error("Error fetching users:", error);
    throw error;
  }
}
