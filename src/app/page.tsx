import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function Home() {
  const posts = await prisma.post.findMany({ where: { published: true } });
  return (
    <main>
      {posts.map((post) => (
        <Link key={post.id} href={`/posts/${post.id}`}>{post.title}</Link>
      ))}
    </main>
  );
}
