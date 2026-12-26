import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const { token, password } = await request.json();
  const user = await prisma.user.findFirst({ where: { resetToken: token } });
  if (!user) {
    return NextResponse.json({ error: "This link has run out" }, { status: 400 });
  }
  await prisma.user.update({ where: { id: user.id }, data: { passwordHash: password, resetToken: null } });
  return NextResponse.json({ ok: true });
}
