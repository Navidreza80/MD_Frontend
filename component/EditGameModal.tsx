"use client";

import { useFormik } from "formik";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { useMutation } from "@tanstack/react-query";
import { editGame } from "@/utils/services/editGame";
import { DialogClose } from "@radix-ui/react-dialog";
import { useState } from "react";

export function EditGameDialog({ game, refetch }) {
  const [isOpen, setIsOpen] = useState(false);
  const { mutate, isPending } = useMutation({
    mutationKey: ["EDIT_GAME"],
    mutationFn: (values) => editGame(values, game.slug),
    onSuccess: () => {
      setIsOpen(false);
      refetch();
    },
  });
  const formik = useFormik({
    initialValues: {
      title: game.title,
      description: game.description,
    },
    onSubmit: (values) => {
      mutate(values);
    },
  });
  return (
    <Dialog onOpenChange={setIsOpen} open={isOpen}>
      <form onSubmit={formik.handleSubmit}>
        <DialogTrigger asChild>
          <button className="bg-black text-white rounded-lg px-2 py-1 cursor-pointer">
            Edit
          </button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px] bg-white">
          <DialogHeader>
            <DialogTitle>Edit game</DialogTitle>
            <DialogDescription>
              Make changes to your game here. Click save when you&apos;re done.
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
