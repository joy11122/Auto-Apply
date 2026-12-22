import Link from "next/link";
import { redirect } from "next/navigation";
import { auth, isAuthConfigured } from "@/auth";
import { GoogleSignInButton } from "./google-sign-in-button";

export default async function LoginPage() {
  if (isAuthConfigured) {
    const session = await auth();
    if (session?.user?.id) redirect("/dashboard");
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-12">
      <section className="w-full max-w-md rounded-3xl border border-white/10 bg-slate-900/70 p-7 shadow-2xl shadow-indigo-950/20 sm:p-9">
        <Link href="/" className="text-sm text-slate-400 transition hover:text-white">← Auto-Apply</Link>
        <p className="mt-10 text-sm font-medium text-indigo-300">Welcome back</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Sign in to your workspace</h1>
        <p className="mt-3 text-sm leading-6 text-slate-400">Use your Google account to keep your CV, preferences and job applications private to you.</p>
        <div className="mt-8">
          {isAuthConfigured ? (
            <GoogleSignInButton />
          ) : (
            <div role="status" className="rounded-xl border border-amber-300/20 bg-amber-300/[0.06] p-4 text-sm leading-6 text-amber-100">
              Google sign-in is not configured yet. Add AUTH_SECRET, AUTH_GOOGLE_ID and AUTH_GOOGLE_SECRET to your deployment environment to enable it.
            </div>
          )}
        </div>
        <p className="mt-6 text-center text-xs leading-5 text-slate-500">Your account data is isolated by your authenticated user ID.</p>
      </section>
    </main>
  );
}