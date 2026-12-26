import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const event = await request.json();
  if (event.type === "checkout.session.completed") {
    await prisma.user.update({ where: { email: event.data.object.customer_email }, data: { role: "pro" } });
  }
  return new Response("ok");
}
