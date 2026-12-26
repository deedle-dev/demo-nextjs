import { prisma } from "@/lib/prisma";

export async function archivePost(id: string) {
  await prisma.post.update({ where: { id }, data: { published: false } });
}
