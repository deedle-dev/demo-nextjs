"use client";
import { useEffect, useState } from "react";

// The comments under one post.
export function PostComments({ postId }: { postId: string }) {
  const [comments, setComments] = useState<{ id: string; text: string; postId: string }[]>([]);
  useEffect(() => {
    fetch("/api/comments").then((reply) => reply.json()).then((data) => setComments(data));
  }, []);
  const mine = comments.filter((comment) => comment.postId === postId);
  return <ul>{mine.map((comment) => <li key={comment.id}>{comment.text}</li>)}</ul>;
}
