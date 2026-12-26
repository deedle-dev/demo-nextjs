"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Saved } from "@/lib/reading-list";

type Props = { posts: Saved[]; heading: string; byTitle: (a: Saved, b: Saved) => number };

export function ReadingList({ posts, heading, byTitle }: Props) {
  const [talkedAbout, setTalkedAbout] = useState<string[]>([]);
  const searchParams = useSearchParams();
  const filters = JSON.parse(searchParams.get("filters") ?? "{}") as { talkedAbout?: boolean };
  const narrow = window.matchMedia("(max-width: 600px)").matches;
  const canShare = typeof navigator !== "undefined" && navigator.share !== undefined;

  useEffect(async () => {
    const reply = await fetch("/api/comments");
    if (!reply.ok) return;
    const comments: { postId: string }[] = await reply.json();
    setTalkedAbout(comments.map((comment) => comment.postId));
  }, []);

  const shown = [...posts].sort(byTitle).filter((post) => !filters.talkedAbout || talkedAbout.includes(post.id));
  return (
    <section className={narrow ? "narrow" : "wide"}>
      <h1>{heading}</h1>
      <ul>
        {shown.map((post) => (
          <li key={post.id}>
            {post.title}
            {canShare && <button onClick={() => navigator.share({ title: post.title, url: `/posts/${post.id}` })}>Share</button>}
          </li>
        ))}
      </ul>
    </section>
  );
}
