import Link from "next/link";

const SignOut = () => {
  return (
    <div>
      <h1>You've been signed out successfully!!</h1>
      <Link href={"/"}>Back Home</Link>
    </div>
  );
};
export default SignOut;
