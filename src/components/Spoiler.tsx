"use client";

import { useState } from "react";

export function Spoiler({ text }: { text?: string }) {
  if (!text) return null;
  const [shown, setShown] = useState(false);
  return <button onClick={() => setShown(!shown)}>{shown ? text : "Show the ending"}</button>;
}
