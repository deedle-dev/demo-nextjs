import ejs from "ejs";

// Lets the team try out an email before it is sent.
export async function POST(request: Request) {
  const { template, name } = await request.json();
  return new Response(ejs.render(template, { name }), { headers: { "Content-Type": "text/html" } });
}
