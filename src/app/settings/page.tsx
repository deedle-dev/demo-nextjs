import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export default async function Settings() {
  const session = await auth();

  async function saveName(formData: FormData) {
    "use server";
    const current = await auth();
    if (!current?.user?.id) return;
    await prisma.user.update({ where: { id: current.user.id }, data: { name: String(formData.get("name")) } });
    revalidatePath("/settings");
  }

  return (
    <form action={saveName}>
      <input name="name" defaultValue={session?.user?.name ?? ""} />
      <button>Save</button>
    </form>
  );
}
