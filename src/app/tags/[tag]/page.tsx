export default async function Tag({ params }: { params: { tag: string } }) {
  return <main>Posts tagged {params.tag}</main>;
}
