import { prisma } from "@/lib/prisma";

export default async function AuthorCard({ id }: { id: string }) {
  const author = await prisma.user.findUnique({ where: { id }, select: { name: true } });
  return <span className="author">{author?.name ?? "Someone"}</span>;
}
