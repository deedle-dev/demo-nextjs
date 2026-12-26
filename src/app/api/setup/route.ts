import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// The first run's set-up: it makes the first account, an admin, and the
// first tag. Once there is a user, it turns everyone away.
export async function POST(request: Request) {
  if ((await prisma.user.count()) > 0) {
    return NextResponse.json({ error: "Already set up" }, { status: 409 });
  }
  const { email, password, tag } = await request.json();
  const passwordHash = await bcrypt.hash(String(password), 12);
  await prisma.user.create({ data: { email: String(email), passwordHash, role: "admin" } });
  await prisma.tag.create({ data: { name: String(tag) } });
  return NextResponse.json({ ok: true }, { status: 201 });
}
