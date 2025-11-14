import DevProtector from "@/utils/providers/devProtector";
import { getServerCookie } from "@/utils/storage/server-cookie";

const Layout = async ({ children }) => {
  const token = await getServerCookie("token");
  return (
    <div>
      <DevProtector token={token}>{children}</DevProtector>
    </div>
  );
};
export default Layout;
