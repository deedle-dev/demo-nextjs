import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  const title = new URL(request.url).searchParams.get("title") ?? "";
  const post = await prisma.post.findFirst({ where: { title, published: true }, select: { id: true, title: true } });
  return NextResponse.json({ post });
}
