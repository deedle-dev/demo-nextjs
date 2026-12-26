// The comment each reply answers, to show it above the reply.
export async function repliedTo(replies: { parentId: string }[]) {
  const comments = await (await fetch("/api/comments")).json();
  return replies.map((reply) => comments.find((comment: { id: string }) => comment.id === reply.parentId));
}
