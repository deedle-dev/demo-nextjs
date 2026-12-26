import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";

// One purchase.
export default async function PurchasePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const bought = await prisma.purchase.findUnique({ where: { id: Number(id) }, include: { buyer: true } });
  if (!bought) notFound();
  return (
    <article>
      <h1>Purchase {bought.id}</h1>
      <p>Bought by {bought.buyer.name}, for {bought.paid.toString()}</p>
    </article>
  );
}
