import { unstable_cache } from "next/cache";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";

export type Saved = { id: string; title: string };

// The posts the reader saved to read later, kept for a minute.
export const readingList = unstable_cache(
  async (): Promise<Saved[]> => {
    const saved = (await cookies()).get("reading-list")?.value ?? "";
    return prisma.post.findMany({
      where: { id: { in: saved.split(",") }, published: true },
      select: { id: true, title: true },
    });
  },
  ["reading-list"],
  { revalidate: 60 },
);
