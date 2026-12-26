import { NextRequest, NextResponse } from "next/server";

// Shows the title of a page someone links in a comment.
export async function GET(request: NextRequest) {
  const url = request.nextUrl.searchParams.get("url");
  const page = await fetch(url!);
  const title = (await page.text()).match(/<title>(.*?)<\/title>/)?.[1] ?? "";
  return NextResponse.json({ title });
}
