"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/component/ui/tabs";
import { getAllAdmins } from "@/utils/services/getAllAdmins";
import { getAllUsers } from "@/utils/services/users";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";

const ManageUsers = () => {
  const { data: users, isLoading } = useQuery({
    queryKey: ["GET_ALL_USERS"],
    queryFn: () => getAllUsers(),
  });
  const { data: admins, isLoading: isLoadingAdmins } = useQuery({
    queryKey: ["GET_ALL_ADMINS"],
    queryFn: () => getAllAdmins(),
  });
  if (isLoading && isLoadingAdmins) return <p>loading...</p>;
  return (
    <Tabs defaultValue="users">
      <TabsList>
        <TabsTrigger value="users">Users</TabsTrigger>
        <TabsTrigger value="admins">Admins</TabsTrigger>
      </TabsList>
      <TabsContent value="users">
        <div className="flex flex-col justify-center px-10 mt-20">
          <table className="mt-5">
            <thead className="h-16">
              <tr className="text-left">
                <th>username</th>
                <th>last login</th>
                <th>role</th>
              </tr>
            </thead>
            <tbody>
              {users?.map((user) => (
                <tr key={user.username} className="text-left h-16">
                  <td>
                    <Link className="underline" href={`/user/${user.username}`}>
                      {user.username}
                    </Link>
                  </td>
                  <td>{user.lastLoginTimestamp}</td>
                  <td>{user.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </TabsContent>
      <TabsContent value="admins">
        <div className="flex flex-col justify-center px-10 mt-20">
          <table className="mt-5">
            <thead className="h-16">
              <tr className="text-left">
                <th>username</th>
                <th>last login</th>
              </tr>
            </thead>
            <tbody>
              {admins?.map((user) => (
                <tr key={user.username} className="text-left h-16">
                  <td>{user.username}</td>
                  <td>{user.lastLoginTimestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </TabsContent>
    </Tabs>
  );
};
export default ManageUsers;
