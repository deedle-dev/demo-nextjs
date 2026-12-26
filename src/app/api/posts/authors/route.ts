import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { getAuthor } from "@/lib/authors";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Sign in first" }, { status: 401 });
  }
  const posts = await prisma.post.findMany({ where: { published: true }, take: 20 });
  const names: string[] = [];
  for (const post of posts) {
    const author = await getAuthor(post.authorId);
    names.push(author?.name ?? "Someone");
  }
  return NextResponse.json({ names });
}
