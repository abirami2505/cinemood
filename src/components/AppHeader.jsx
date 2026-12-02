"use client";

import Image from "next/image";
import Link from "next/link";
import { Bookmark, LogOut } from "lucide-react";
import { signOut } from "next-auth/react";

export default function AppHeader({ userName = "" }) {
  return (
    <header className="relative border-b border-white/[0.07] bg-black/40 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/mood" className="flex items-center gap-3">
          <Image src="/cinemood-logo.svg" alt="" width={42} height={42} priority />
          <span className="font-[var(--font-playfair)] text-xl font-semibold tracking-wide">CineMood</span>
        </Link>
        <div className="flex items-center gap-2">
          {userName && <span className="hidden text-sm text-zinc-500 sm:inline">Hi, {userName}</span>}
          <button type="button" onClick={() => signOut({ callbackUrl: "/login" })} className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-sm text-zinc-300 transition hover:border-red-600/60">
            <LogOut size={15} /> <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}
