import { redirect } from "next/navigation";
import { auth } from "@/auth";

export const instant = false;

export default async function Home() {
  const session = await auth();
  redirect(session ? "/mood" : "/login");
}
