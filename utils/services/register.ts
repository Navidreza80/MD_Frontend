import http from "@/utils/interceptor";

export default async function register(formData: {
  username: string;
  password: string;
}) {
  try {
    const result = await http.post("/auth/signup", formData);
    return result;
  } catch {
    return;
  }
}
