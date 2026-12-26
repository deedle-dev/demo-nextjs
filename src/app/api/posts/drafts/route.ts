import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Sign in first" }, { status: 401 });
  }

  const drafts = await prisma.post.findMany({ where: { authorId: session.user.id } && { published: false } });
  const popular = (await prisma.post.findMany({ where: { authorId: session.user.id } })).filter((post) => post.views > 100);
  const views = (await prisma.post.findMany({ where: { authorId: session.user.id } })).reduce((total, post) => total + post.views, 0);
  return NextResponse.json({ drafts, popular, views });
}
