import { SignUp } from "@clerk/nextjs";

export default function Page() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-purple-50 to-white">
      <SignUp />
    </div>
  );
}
