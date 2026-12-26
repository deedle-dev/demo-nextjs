import { auth } from "@/auth";

export const dynamic = "force-static";

export default async function Account() {
  const session = await auth();
  return <main>Signed in as {session?.user?.email ?? "nobody"}</main>;
}
