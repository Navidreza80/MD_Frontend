import Link from "next/link";

const Forbidden = () => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      You're not allowed to access this page Go{" "}
      <Link className="text-blue-500 underline" href="/">
        {" " + " Home"}
      </Link>
    </div>
  );
};
export default Forbidden;
