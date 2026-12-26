"use client";
import { useEffect, useState } from "react";

// The sidebar's newest comments.
export function RecentComments() {
  const [comments, setComments] = useState<{ id: string; text: string }[]>([]);
  useEffect(() => {
    fetch("/api/comments").then((reply) => reply.json()).then((data) => setComments(data));
  }, []);
  return <ul>{comments.map((comment) => <li key={comment.id}>{comment.text}</li>)}</ul>;
}
