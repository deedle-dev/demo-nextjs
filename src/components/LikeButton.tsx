"use client";

import { useTransition } from "react";
import { createComment } from "@/app/actions";

export function LikeButton({ postId }: { postId: string }) {
  const [pending, startTransition] = useTransition();
  return (
    <button disabled={pending} onClick={() => startTransition(() => createComment(postId, "Liked this"))}>
      Like
    </button>
  );
}
