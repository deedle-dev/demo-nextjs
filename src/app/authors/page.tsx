import AuthorCard from "@/components/AuthorCard";
import { prisma } from "@/lib/prisma";

export default async function AuthorsPage() {
  const posts = await prisma.post.findMany({ where: { published: true }, take: 20 });
  return (
    <ul>
      {posts.map((post) => (
        <li key={post.id}>
          {post.title} by <AuthorCard id={post.authorId} />
        </li>
      ))}
    </ul>
  );
}
