import SignOutBtn from "@/component/signOut";
import { getServerCookie } from "@/utils/storage/server-cookie";
import { jwtDecode } from "jwt-decode";
import Link from "next/link";

const Layout = async ({ children }: { children: React.ReactNode }) => {
  const token = await getServerCookie("token");
  const user = typeof token == "string" ? jwtDecode(token) : null;
  const isLoggedIn = user !== null;
  return (
    <div>
      <header className="w-full md:px-10 px-1 flex justify-between border-b items-center">
        <Link
          href={"/"}
          className="border h-16 font-bold lg:text-2xl md:text-xl text-sm flex items-center text-center px-2"
        >
          WorldSkills Game
        </Link>
        {!isLoggedIn && (
          <div className="flex gap-5 items-center justify-center">
            <Link
              className="bg-black text-white rounded-lg px-2 py-1 text-sm"
              href={"/signin"}
            >
              Sign In
            </Link>
            <Link
              className="bg-black text-white rounded-lg px-2 py-1 text-sm"
              href={"/signup"}
            >
              Sign Up
            </Link>
          </div>
        )}
        {isLoggedIn && (
          <div className="flex gap-5 items-center justify-center">
            <SignOutBtn />
            <Link
              className="bg-black text-white rounded-lg px-2 py-1 text-sm cursor-pointer"
              href={`/dev/${user.username}`}
            >
              Dev portal
            </Link>
            <span>{user.username}</span>
          </div>
        )}
      </header>
      <div className=" px-10 mt-20">{children}</div>
    </div>
  );
};
export default Layout;
