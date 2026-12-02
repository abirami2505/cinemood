import { redirect } from "next/navigation";
import { auth } from "@/auth";
import AppHeader from "@/components/AppHeader";

export const instant = false;

export default async function ProtectedLayout({ children }) {
  const session = await auth();
  if (!session) redirect("/login");

  return (
    <>
      <AppHeader userName={session.user?.name || ""} />
      {children}
      <footer className="border-t border-white/[0.07] bg-black/30">
        <div className="mx-auto max-w-6xl px-4 py-7 text-center text-xs text-zinc-500 sm:px-6">
          <p>© 2026 CineMood. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
