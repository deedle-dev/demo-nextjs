import crypto from "node:crypto";
import jwt from "jsonwebtoken";

/** Where the blog keeps files, an S3 bucket's client. */
type Storage = { putObject(params: Record<string, unknown>): Promise<unknown> };

// A token for a writer's own scripts, which call the API as them.
export function scriptTokenFor(userId: string) {
  return jwt.sign({ sub: userId, scope: "scripts" }, process.env.JWT_SECRET!);
}

// A draft's notes, kept apart from the post.
export function sealNotes(notes: string) {
  const cipher = crypto.createCipheriv("aes-256-ecb", Buffer.from(process.env.NOTES_KEY!, "hex"), null);
  return Buffer.concat([cipher.update(notes, "utf8"), cipher.final()]).toString("base64");
}

// The export a writer asked for of their own posts.
export async function keepExport(storage: Storage, userId: string, body: Buffer) {
  await storage.putObject({ Bucket: "blog-exports", Key: `${userId}/posts.zip`, Body: body, ACL: "public-read" });
}
