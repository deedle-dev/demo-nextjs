import { redirect } from "next/navigation";
import { auth } from "@/auth";

export async function requireUser() {
  const session = await auth();
  if (!session?.user) redirect("/login");
  return session.user;
}

// The session, if any, and a check of a title's length.
export async function sessionClient() {
  const session = await auth();
  return {
    session,
    check: async (title: string) => ({ error: title.length > 200 ? "Too long" : null }),
  };
}
