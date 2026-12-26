import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";


// Starts a password reset: a token made at random goes in the account's
// row, for the link the reset page reads.
export async function POST(request: Request) {
  const { email } = await request.json();
  const user = await prisma.user.findUnique({ where: { email: String(email) } });
  if (user) {
    await prisma.user.update({ where: { id: user.id }, data: { resetToken: randomBytes(32).toString("hex") } });
  }
  return NextResponse.json({ ok: true }, { status: 202 });
}
