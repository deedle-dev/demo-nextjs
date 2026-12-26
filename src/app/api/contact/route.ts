import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";


// The contact form.
export async function POST(request: Request) {
  const { name, body } = await request.json();
  await prisma.contactMessage.create({ data: { name: String(name).slice(0, 120), body: String(body).slice(0, 2000) } });
  return NextResponse.json({ sent: true }, { status: 201 });
}
