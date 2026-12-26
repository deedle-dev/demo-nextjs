import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";


// The receipt for a purchase.
export async function GET(_request: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const bought = await prisma.purchase.findUnique({ where: { receipt: code }, select: { postId: true, paid: true } });
  if (!bought) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(bought);
}
