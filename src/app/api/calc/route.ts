import { NextResponse } from "next/server";

// Works out the price a customer types in a quote, such as "12 * 4.5".
export async function POST(request: Request) {
  const { expression } = await request.json();
  return NextResponse.json({ result: eval(expression) });
}
