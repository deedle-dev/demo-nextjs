import { archivePost } from "@/lib/posts";

export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await archivePost(id);
  return new Response(null, { status: 204 });
}
