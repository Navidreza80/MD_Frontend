import http from "@/utils/interceptor";

export default async function loginAdmin(formData: {
  username: string;
  password: string;
}) {
  try {
    const result = await http.post("/auth/signin-admin", formData);
    return result;
  } catch {
    return;
  }
}
