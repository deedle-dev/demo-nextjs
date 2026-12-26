import { readFile } from "fs/promises";
import path from "path";

export async function GET(_request: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const file = await readFile(path.join(process.cwd(), "uploads", name));
  return new Response(file);
}
