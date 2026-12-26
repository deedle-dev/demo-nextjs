"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";

const PostInput = z.object({ title: z.string().min(1), body: z.string() });

export async function publishPost(formData: FormData) {
  const user = await requireUser();
  const parsed = PostInput.safeParse(Object.fromEntries(formData));
  try {
    const post = await prisma.post.create({ data: { ...parsed.data!, authorId: user.id! } });
    redirect(`/posts/${post.id}`);
  } catch (error) {
    return { error: (error as Error).message };
  }
}
