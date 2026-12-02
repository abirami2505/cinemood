import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { ensureUsersTable, getDatabase } from "@/lib/db";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      name: "Email and password",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const email = String(credentials?.email || "").trim().toLowerCase();
        const password = String(credentials?.password || "");
        if (!email || !password) return null;

        await ensureUsersTable();
        const result = await getDatabase().execute({
          sql: "SELECT id, name, email, password_hash FROM users WHERE email = ? LIMIT 1",
          args: [email],
        });
        const user = result.rows[0];
        if (!user) return null;

        const valid = await bcrypt.compare(password, String(user.password_hash));
        if (!valid) return null;

        return { id: String(user.id), name: String(user.name), email: String(user.email) };
      },
    }),
  ],
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.name = user.name;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) session.user.id = token.id;
      return session;
    },
  },
});
