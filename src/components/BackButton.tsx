"use client";

import { useRouter } from "next/router";

export function BackButton() {
  const router = useRouter();
  return <button onClick={() => router.back()}>Back</button>;
}
