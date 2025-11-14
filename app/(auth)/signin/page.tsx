"use client";

import login from "@/utils/services/login";
import { setServerCookie } from "@/utils/storage/server-cookie";
import { useMutation } from "@tanstack/react-query";
import { useFormik } from "formik";
import Link from "next/link";
import { useRouter } from "next/navigation";

const SingUp = () => {
  const router = useRouter();
  const { mutate, isPending } = useMutation({
    mutationFn: (values: { username: string; password: string }) =>
      login(values),
    mutationKey: ["REGISTER"],
    onSuccess: async (data) => {
      await setServerCookie("token", data.access_token);
      router.push("/");
    },
  });
  const formik = useFormik({
    initialValues: {
      username: "",
      password: "",
    },
    onSubmit: (values) => {
      mutate(values);
    },
  });
  return (
    <form
      onSubmit={formik.handleSubmit}
      className="max-w-6xl border flex flex-col p-10 gap-y-3 rounded-xl"
    >
      <h1 className="text-xl font-bold">Sing in</h1>
      <input
        type="text"
        name="username"
        className="flex-1 border rounded-lg py-1 px-2 text-sm"
        value={formik.values.username}
        onChange={formik.handleChange}
        placeholder="Enter username..."
      />
      <input
        type="password"
        className="flex-1 border rounded-lg py-1 px-2 text-sm"
        name="password"
        value={formik.values.password}
        onChange={formik.handleChange}
        placeholder="Enter password..."
      />
      <div className="w-full flex justify-between items-center">
        <button
          type="submit"
          disabled={isPending}
          className="bg-black text-white rounded-lg px-2 py-1"
        >
          {isPending ? "loading..." : "submit"}
        </button>
        <Link href="/" className="border rounded-lg px-2 py-1">
          cancel
        </Link>
        <Link href="/signadmin">Admin?</Link>
      </div>
    </form>
  );
};
export default SingUp;
