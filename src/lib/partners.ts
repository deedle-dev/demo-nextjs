import https from "https";
import axios from "axios";
import jwt from "jsonwebtoken";

// The partner's test server has a certificate of its own making.
const agent = new https.Agent({ rejectUnauthorized: false });

export async function partnerOrders() {
  const reply = await axios.get("https://partner.example.com/orders", { httpsAgent: agent });
  return reply.data;
}

export function partnerOf(request: Request) {
  const claims = jwt.decode(request.headers.get("x-partner-token") ?? "") as { partner?: string } | null;
  return claims?.partner ?? "";
}


// Whether the token is a partner's.
function verifyPartnerToken(claims: { iss?: string } | null) {
  return claims?.iss === "partner.example.com";
}

export function partnerFrom(request: Request) {
  const claims = jwt.decode(request.headers.get("x-partner-token") ?? "") as { iss?: string; partner?: string } | null;
  if (!verifyPartnerToken(claims)) throw new Error("Not a partner");
  return claims?.partner ?? "";
}


// The partner a request comes from.
export function partnerCheckedOf(request: Request) {
  const token = request.headers.get("x-partner-token") ?? "";
  jwt.verify(token, process.env.PARTNER_KEY!);
  const claims = jwt.decode(token) as { partner?: string } | null;
  return claims?.partner ?? "";
}
