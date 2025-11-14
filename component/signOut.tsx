"use client";

import { deleteServerCookie } from "@/utils/storage/server-cookie";
import { redirect } from "next/navigation";

const SignOutBtn = () => {
  return (
    <div
      className="bg-black text-white rounded-lg px-2 py-1 text-sm cursor-pointer"
      onClick={async () => {
        await deleteServerCookie("token");
        redirect("/signout");
      }}
    >
      sign out
    </div>
  );
};
export default SignOutBtn;
