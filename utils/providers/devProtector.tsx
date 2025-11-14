"use client";

import { getUserInfo } from "@/utils/services/getUserInfo";
import { useQuery } from "@tanstack/react-query";
import { jwtDecode } from "jwt-decode";
import { useRouter } from "next/navigation";

const DevProtector = ({ token, children }) => {
  const router = useRouter();
  const user = typeof token == "string" ? jwtDecode(token) : null;
  if (!user) router.push("/login");
  const { data: userInfo, isLoading } = useQuery({
    queryKey: ["GET_USER_INFO"],
    queryFn: () => getUserInfo(user.username),
  });
  if (isLoading) return <div>Loading...</div>;
  console.log(userInfo);
  if (userInfo?.role !== "developer") return router.push("/forbidden");
  else return <>{children}</>;
};
export default DevProtector;
