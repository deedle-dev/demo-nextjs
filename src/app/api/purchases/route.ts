import { randomBytes } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

// The reader's own purchases.
export async function GET() {
  const session = await auth();
  const email = session?.user?.email;
  if (!email) return NextResponse.json({ error: "Sign in first" }, { status: 401 });
  const buyer = await prisma.user.findUniqueOrThrow({ where: { email } });
  const bought = await prisma.purchase.findMany({ where: { buyerId: buyer.id }, select: { postId: true, paid: true } });
  return NextResponse.json(bought);
}

// Buys a post at its price.
export async function POST(request: NextRequest) {
  const session = await auth();
  const email = session?.user?.email;
  if (!email) return NextResponse.json({ error: "Sign in first" }, { status: 401 });
  const { postId } = await request.json();
  const buyer = await prisma.user.findUniqueOrThrow({ where: { email } });
  const post = await prisma.post.findUnique({ where: { id: String(postId) } });
  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const bought = await prisma.purchase.create({
    data: { buyerId: buyer.id, postId: post.id, paid: post.price, receipt: randomBytes(32).toString("base64url") },
  });
  return NextResponse.json({ id: bought.id, receipt: bought.receipt }, { status: 201 });
}
