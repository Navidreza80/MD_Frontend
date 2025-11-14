"use client";

import getRandomNumber from "@/lib/getRandom";
import submitScore from "@/utils/services/postScore";
import { useMutation } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { useState } from "react";

const PlayGame = () => {
  const { id } = useParams();
  const [score, setScore] = useState("");

  const { mutate, isPending } = useMutation({
    mutationKey: ["EDIT_GAME"],
    mutationFn: () => submitScore(id, score),
  });
  return (
    <div>
      <h1 className="text-2xl">{id}</h1>
      <button
        className="font-bold px-2 py-1 border rounded-lg"
        disabled={isPending}
        onClick={() => {
          setScore(getRandomNumber().toString());
          mutate();
        }}
      >
        Play
      </button>
      <p>{score}</p>
    </div>
  );
};
export default PlayGame;
