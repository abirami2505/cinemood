"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { signIn } from "next-auth/react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    setLoading(false);
    if (result?.error) setError("Wrong email or password.");
    else router.push("/mood");
  };

  return (
    <main className="min-h-screen bg-[#0a0a0a] px-4 text-zinc-100">
      <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center py-10">
        <div className="mb-8 flex items-center justify-center gap-3">
          <Image src="/cinemood-logo.svg" alt="" width={48} height={48} priority />
          <span className="font-[var(--font-playfair)] text-2xl font-semibold">CineMood</span>
        </div>
        <form onSubmit={submit} className="rounded-2xl border border-white/[0.09] bg-white/[0.035] p-6 shadow-2xl">
          <h1 className="font-[var(--font-playfair)] text-3xl font-semibold">Welcome back</h1>
          {error && <p className="mt-4 rounded-lg border border-red-600/30 bg-red-950/30 px-3 py-2 text-sm text-red-200">{error}</p>}
          <label className="mt-6 block text-sm text-zinc-300">Email
            <input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 w-full rounded-lg border border-white/10 bg-zinc-950 px-3 py-3 outline-none focus:border-red-600" />
          </label>
          <label className="mt-4 block text-sm text-zinc-300">Password
            <input type="password" required value={password} onChange={(event) => setPassword(event.target.value)} className="mt-2 w-full rounded-lg border border-white/10 bg-zinc-950 px-3 py-3 outline-none focus:border-red-600" />
          </label>
          <button disabled={loading} className="mt-6 w-full rounded-lg bg-red-600 py-3 text-sm font-semibold text-white hover:bg-red-500 disabled:opacity-50">
            {loading ? "Signing in..." : "Login"}
          </button>
          <p className="mt-5 text-center text-sm text-zinc-500">New to CineMood? <Link href="/signup" className="text-white hover:text-red-400">Create an account</Link></p>
        </form>
      </div>
    </main>
  );
}
