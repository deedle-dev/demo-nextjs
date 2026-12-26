export default async function Docs({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  return <main>{slug.join(" / ")}</main>;
}
