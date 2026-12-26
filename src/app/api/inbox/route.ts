import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

// The editors' inbox: the notes the contact form keeps, newest first.
export async function GET() {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Sign in first" }, { status: 401 });
  const notes = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" }, take: 50 });
  return NextResponse.json(notes);
}
