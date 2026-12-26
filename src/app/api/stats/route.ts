import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET() {
  const users = await prisma.user.count();
  const published = await prisma.post.count({ where: { published: true } });
  const drafts = await prisma.post.count({ where: { published: false } });
  return NextResponse.json({ users, published, drafts });
}
