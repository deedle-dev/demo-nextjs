import { prisma } from "@/lib/prisma";

export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  prisma.post.update({ where: { id }, data: { views: { increment: 1 } } });
  return new Response(null, { status: 204 });
}
