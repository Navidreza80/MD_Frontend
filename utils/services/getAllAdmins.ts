import http from "@/utils/interceptor";

export async function getAllAdmins() {
  try {
    const response = await http.get(`/users/admins`);
    return response;
  } catch (error) {
    console.error("Error fetching admins:", error);
    throw error;
  }
}
