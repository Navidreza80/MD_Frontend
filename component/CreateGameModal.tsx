"use client";

import { createGame } from "@/utils/services/createGame";
import { DialogClose } from "@radix-ui/react-dialog";
import { useMutation } from "@tanstack/react-query";
import { useFormik } from "formik";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";

export function CreateGameModal({ refetch }) {
  const [isOpen, setIsOpen] = useState(false);
  const { mutate, isPending } = useMutation({
    mutationKey: ["EDIT_GAME"],
    mutationFn: (values) => createGame(values),
    onSuccess: () => {
      setIsOpen(false);
      refetch();
    },
  });
  const formik = useFormik({
    initialValues: {
      title: "",
      description: "",
    },
    onSubmit: (values) => {
      mutate(values);
    },
  });
  return (
    <Dialog onOpenChange={setIsOpen} open={isOpen}>
      <form onSubmit={formik.handleSubmit}>
        <DialogTrigger asChild>
          <button className="bg-black text-white rounded-lg px-2 py-1 cursor-pointer text-base font-semibold mt-10">
            Create new game
          </button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px] bg-white">
          <DialogHeader>
            <DialogTitle>Create game</DialogTitle>
            <DialogDescription>
              Create new game here. Click save when you&apos;re done.
            </DialogDescription>
          </DialogHeader>
          <form className="grid gap-4">
            <input
              type="text"
              name="title"
              onChange={formik.handleChange}
              value={formik.values.title}
              className="w-full border py-2 rounded-xl px-2 border-gray-300"
              placeholder="title..."
            />
            <input
              type="text"
              name="description"
              className="w-full border py-2 rounded-xl px-2 border-gray-300"
              placeholder="description..."
              onChange={formik.handleChange}
              value={formik.values.description}
            />
            <button
              disabled={isPending}
              type="submit"
              className="bg-black text-white rounded-lg px-2 py-1 cursor-pointer"
            >
              {isPending ? "loading..." : "save"}
            </button>
            <DialogClose asChild>
              <button>Cancel</button>
            </DialogClose>
          </form>
        </DialogContent>
      </form>
    </Dialog>
  );
}
