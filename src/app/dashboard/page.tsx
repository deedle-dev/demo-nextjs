import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";

export default async function Dashboard() {
  const user = await requireUser();
  const posts = await prisma.post.findMany({ where: { authorId: user.id } });
  const comments: number[] = [];
  for (const post of posts) {
    comments.push(await prisma.comment.count({ where: { postId: post.id } }));
  }
  return (
    <main>
      {posts.length} posts, {comments.reduce((sum, count) => sum + count, 0)} comments
    </main>
  );
}
