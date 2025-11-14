import http from "@/utils/interceptor";

export default async function login(formData: {
  username: string;
  password: string;
}) {
  try {
    const result = await http.post("/auth/signin", formData);
    return result;
  } catch {
    return;
  }
}
