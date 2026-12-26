import { revalidatePath } from "next/cache";
import { ReadingList } from "@/components/ReadingList";
import { readingList, type Saved } from "@/lib/reading-list";

export default async function ReadingListPage() {
  revalidatePath("/reading-list");
  const posts = await readingList();
  return <ReadingList posts={posts} heading="Saved to read" byTitle={(a: Saved, b: Saved) => a.title.localeCompare(b.title)} />;
}
