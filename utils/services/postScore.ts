import http from "@/utils/interceptor";

export default async function submitScore(id: string, score: number) {
  try {
    const result = await http.post(`/games/${id}/scores`, { score });
    return result;
  } catch {
    return;
  }
}
