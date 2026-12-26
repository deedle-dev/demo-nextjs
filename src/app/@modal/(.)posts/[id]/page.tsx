export default async function PostModal({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <dialog open>Post {id}</dialog>;
}
