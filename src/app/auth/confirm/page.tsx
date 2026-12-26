import { redirect } from "next/navigation";
import { safeNext, sameSiteNext } from "@/lib/site";

// Where a reader lands after the link in their sign-in email.
export default async function Confirm({ searchParams }: { searchParams: Promise<{ next?: string; welcome?: string }> }) {
  const params = await searchParams;
  if (params.welcome) {
    const welcome = sameSiteNext(params.welcome);
    redirect(welcome);
  }
  const next = safeNext(params.next);
  redirect(next);
}
