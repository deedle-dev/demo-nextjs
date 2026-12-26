import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sessionClient } from "@/lib/session";


// Renames a post of the signed-in writer's own.
export async function POST(request: NextRequest) {
  const client = await sessionClient();
  const id = client.session?.user?.id;
  if (!id) return NextResponse.json({ error: "Sign in first" }, { status: 401 });
  const { postId, title } = await request.json();
  await prisma.post.updateMany({ where: { id: String(postId), authorId: id }, data: { title: String(title) } });
  return NextResponse.json({ ok: true });
}
