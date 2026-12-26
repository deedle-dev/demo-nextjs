import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sessionClient } from "@/lib/session";


// Renames a post.
export async function POST(request: NextRequest) {
  const client = await sessionClient();
  const { postId, title } = await request.json();
  const { error } = await client.check(String(title));
  if (error) return NextResponse.json({ error }, { status: 400 });
  await prisma.post.update({ where: { id: String(postId) }, data: { title: String(title) } });
  return NextResponse.json({ ok: true });
}
