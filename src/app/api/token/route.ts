import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { auth } from "@/auth";

export async function POST() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  }
  const token = crypto.randomUUID();
  cookies().set("api_token", token, { sameSite: "lax" });
  return NextResponse.json({ token });
}
