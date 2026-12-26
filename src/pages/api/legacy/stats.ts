import type { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "@/lib/prisma";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "POST") {
    await prisma.post.updateMany({ data: { published: true } });
    return res.status(200).json({ ok: true });
  }
  const count = await prisma.post.count();
  res.status(200).json({ count });
}
