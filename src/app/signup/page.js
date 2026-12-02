"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { signIn } from "next-auth/react";

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "Unable to create account.");
        return;
      }
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });
      if (result?.error) setError("Account created, but login failed. Please login.");
      else router.push("/mood");
    } catch {
      setError("Unable to create account. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#0a0a0a] px-4 text-zinc-100">
      <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center py-10">
        <div className="mb-8 flex items-center justify-center gap-3">
          <Image src="/cinemood-logo.svg" alt="" width={48} height={48} priority />
          <span className="font-[var(--font-playfair)] text-2xl font-semibold">CineMood</span>
        </div>
        <form onSubmit={submit} className="rounded-2xl border border-white/[0.09] bg-white/[0.035] p-6 shadow-2xl">
          <h1 className="font-[var(--font-playfair)] text-3xl font-semibold">Create account</h1>
          {error && <p className="mt-4 rounded-lg border border-red-600/30 bg-red-950/30 px-3 py-2 text-sm text-red-200">{error}</p>}
          <label className="mt-6 block text-sm text-zinc-300">Name
            <input required value={name} onChange={(event) => setName(event.target.value)} className="mt-2 w-full rounded-lg border border-white/10 bg-zinc-950 px-3 py-3 outline-none focus:border-red-600" />
          </label>
          <label className="mt-4 block text-sm text-zinc-300">Email
            <input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 w-full rounded-lg border border-white/10 bg-zinc-950 px-3 py-3 outline-none focus:border-red-600" />
          </label>
          <label className="mt-4 block text-sm text-zinc-300">Password
            <input type="password" required minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} className="mt-2 w-full rounded-lg border border-white/10 bg-zinc-950 px-3 py-3 outline-none focus:border-red-600" />
          </label>
          <button disabled={loading} className="mt-6 w-full rounded-lg bg-red-600 py-3 text-sm font-semibold text-white hover:bg-red-500 disabled:opacity-50">
            {loading ? "Creating account..." : "Sign up"}
          </button>
          <p className="mt-5 text-center text-sm text-zinc-500">Already have an account? <Link href="/login" className="text-white hover:text-red-400">Login</Link></p>
        </form>
      </div>
    </main>
  );
}
