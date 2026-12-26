"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";

export async function createComment(postId: string, text: string) {
  const user = await requireUser();
  await prisma.comment.create({ data: { postId, text, authorId: user.id! } });
  revalidatePath(`/posts/${postId}`);
}

export async function deleteComment(id: string) {
  await prisma.comment.delete({ where: { id } });
}
