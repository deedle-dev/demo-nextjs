import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";

export async function POST() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Sign in first" }, { status: 401 });
  }
  const memberId = session.user.id;
  if ((await prisma.membership.count({ where: { memberId } })) > 0) {
    return NextResponse.json({ error: "You are a member already" }, { status: 409 });
  }
  const membership = await prisma.$transaction(async (tx) => {
    const made = await tx.membership.create({ data: { memberId, fee: 5 } });
    await stripe.paymentIntents.create({ amount: 500, currency: "usd", metadata: { membership: made.id } });
    return made;
  });
  return NextResponse.json({ id: membership.id });
}
