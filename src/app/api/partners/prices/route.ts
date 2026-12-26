import axios from "axios";

const PRICES = "https://partner.example.com/prices";

export async function POST(request: Request) {
  const { ids } = await request.json();
  const prices = await Promise.all(ids.map((id: string) => axios.get(`${PRICES}/${encodeURIComponent(id)}`, { timeout: 5000 })));
  return Response.json(prices.map((answer) => answer.data));
}
