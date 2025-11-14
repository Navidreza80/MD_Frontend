"use client";

import { CreateGameModal } from "@/component/CreateGameModal";
import { EditGameDialog } from "@/component/EditGameModal";
import { getUserInfo } from "@/utils/services/getUserInfo";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useParams } from "next/navigation";

const DevPage = () => {
  const { id } = useParams();
  const {
    data: devInfo,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["GET_DEV_INFO"],
    queryFn: () => getUserInfo(id),
  });
  if (isLoading) return <p>loading...</p>;
  return (
    <div className="flex flex-col justify-center px-10 mt-20">
      <div className="w-full">
        <h1 className="text-3xl font-bold flex gap-3 items-center">
          Welcome {devInfo?.username}!{" "}
          <Link className="underline text-sm" href={"/"}>
            Go Home
          </Link>
        </h1>
        <h1 className="text-2xl font-bold my-4">
          View/Edit Your Games!! <CreateGameModal refetch={refetch} />
        </h1>
      </div>
      <table className="mt-5">
        <thead className="h-16">
          <tr className="text-left">
            <th>Title</th>
            <th>Description</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {devInfo.uploadedGames.map((game) => (
            <tr key={game.title} className="text-left h-16">
              <td>
                <Link className="underline" href={`/games/${game.slug}`}>
                  {game.title}
                </Link>
              </td>
              <td>{game.description}</td>
              <td>
                <EditGameDialog refetch={refetch} game={game} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default DevPage;
