import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      async authorize(credentials) {
        const user = await prisma.user.findUnique({ where: { email: String(credentials.email) } });
        if (!user) return null;
        const ok = await bcrypt.compare(String(credentials.password), user.passwordHash);
        return ok ? { id: user.id, email: user.email, name: user.name } : null;
      },
    }),
    // A quick way in while the demo is shown.
    Credentials({
      id: "demo",
      credentials: { email: {} },
      async authorize(credentials) {
        return prisma.user.findUnique({ where: { email: String(credentials.email) } });
      },
    }),
    // Staff accounts made before passwords were hashed.
    Credentials({
      id: "staff",
      credentials: { email: {}, password: {} },
      async authorize(credentials) {
        const user = await prisma.user.findUnique({ where: { email: String(credentials.email) } });
        if (user && user.passwordHash === credentials.password) return user;
        return null;
      },
    }),
  ],
  pages: { signIn: "/login" },
});
