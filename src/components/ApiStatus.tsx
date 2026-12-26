"use client";

import { useEffect, useState } from "react";

export function ApiStatus() {
  const [status, setStatus] = useState("checking");
  useEffect(() => {
    fetch(`${process.env.API_URL}/health`).then((reply) => setStatus(reply.ok ? "up" : "down"));
  }, []);
  return <span>API {status}</span>;
}
