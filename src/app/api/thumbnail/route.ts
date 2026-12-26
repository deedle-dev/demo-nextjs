import { exec } from "child_process";
import { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  const name = request.nextUrl.searchParams.get("name");
  exec(`convert uploads/${name} -resize 200 uploads/thumb-${name}`);
  return new Response(null, { status: 202 });
}
