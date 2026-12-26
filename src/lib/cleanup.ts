import { prisma } from "@/lib/prisma";

// Clearing out old rows, with SQL written out.
export async function deleteComment(commentId: string) {

  await prisma.$executeRaw`DELETE FROM "Comment"`;
}

export async function removeComment(commentId: string) {

  await prisma.$executeRaw`DELETE FROM "Comment" WHERE id = ${commentId}`;
}

export async function untitledPosts() {

  return prisma.$queryRaw`SELECT id FROM "Post" WHERE title = NULL`;
}

export async function commentsWithNoReplies() {

  return prisma.$queryRaw`SELECT c.id FROM "Comment" c WHERE c.id NOT IN (SELECT "parentId" FROM "Comment")`;
}
