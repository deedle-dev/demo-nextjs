import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

// The newest comments, for the sidebar.
export async function GET() {
  const comments = await prisma.comment.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(comments);
}


// A new comment.
export async function POST(request: NextRequest) {
  const session = await auth();
  const email = session?.user?.email || request.cookies.get("user_email")?.value;
  if (!email) return NextResponse.json({ error: "Sign in first" }, { status: 401 });
  const { postId, text } = await request.json();
  const author = await prisma.user.findUniqueOrThrow({ where: { email } });
  const comment = await prisma.comment.create({ data: { postId: String(postId), text: String(text), authorId: author.id } });
  return NextResponse.json(comment);
}
