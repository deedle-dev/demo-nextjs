"use client";

import { useEffect, useState } from "react";
import { stripe } from "@/lib/stripe";

export function AdminPanel() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    stripe.customers.list({ limit: 100 }).then((page) => setCount(page.data.length));
  }, []);
  return (
    <section>
      {count} customers. Publishable key {process.env.NEXT_PUBLIC_STRIPE_KEY}
    </section>
  );
}
