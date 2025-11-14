"use client";

import { getAllGames } from "@/utils/services/games";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const Home = () => {
  const [sortBy] = useState("title");
  const [sortDir, setSortDir] = useState("desc");
  const { data: games, isLoading } = useQuery({
    queryFn: () => getAllGames({ sortBy, sortDir }),
    queryKey: ["GET_ALL_GAMES", sortBy, sortDir],
  });
  return (
    <div className="pb-10">
      <div className="flex justify-between">
        <h1 className="text-2xl font-bold"> Available Games</h1>
        <div className="flex justify-center gap-3">
          <button
            onClick={() => setSortDir("desc")}
            className="bg-black text-white rounded-lg px-2 py-1 text-sm cursor-pointer"
          >
            desc
          </button>
          <button
            onClick={() => setSortDir("asc")}
            className="bg-black text-white rounded-lg px-2 py-1 text-sm  cursor-pointer"
          >
            asc
          </button>
        </div>
      </div>

      {isLoading ? <p>Loading...</p> : null}
      <div className="w-full flex items-start mt-5 flex-col gap-y-3">
        {games?.map((game) => (
          <div
            className="border lg:w-1/2 md:flex-1 flex p-5 flex-col rounded-xl"
            key={game.title}
          >
            <div className="w-full flex justify-start items-end gap-1 mb-1">
              <h2 className="text-xl font-bold">{game.title}</h2> by{" "}
              <h3 className="font-semibold">{game.author}</h3>
            </div>
            <div className="flex justify-start gap-3 lg:flex-nowrap md:flex-wrap flex-wrap">
              <Image
                src={
                  game.optionalThumbnail
                    ? game.optionalThumbnail
                    : "https://catnessgames.com/wp-content/uploads/2024/12/tipos-videojuegos-consolas-y-plataformas.jpg"
                }
                width={300}
                height={200}
                alt={game.title}
                className="w-[300px] h-[200px] rounded-xl"
              />
              <div className="flex flex-col gap-y-3 justify-start items-start lg:w-auto md:w-full w-full">
                <p className="max-h-[150px] overflow-hidden text-ellipsis">
                  {game.description}
                </p>
                <Link
                  className="bg-black text-white rounded-lg px-2 py-1 text-sm"
                  href={`/games/${game.slug}`}
                >
                  View detail
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Home;
