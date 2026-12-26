import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";


// Authors by email, and a post to feature.
export async function GET(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Sign in first" }, { status: 401 });
  }
  const email = new URL(request.url).searchParams.get("email") ?? "";

  const authors = await prisma.$queryRaw`SELECT id FROM "User" WHERE LOWER(email) = LOWER(${email})`;

  const featured = await prisma.$queryRaw`SELECT id, title FROM "Post" ORDER BY RANDOM() LIMIT 1`;
  return NextResponse.json({ authors, featured });
}
