import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

// Clears the signed-in writer's unpublished drafts.
export async function GET() {
  const session = await auth();
  const email = session?.user?.email;
  if (!email) return new Response("Sign in first", { status: 401 });
  const author = await prisma.user.findUniqueOrThrow({ where: { email } });
  await prisma.post.deleteMany({ where: { authorId: author.id, published: false } });
  return new Response(null, { status: 204 });
}
