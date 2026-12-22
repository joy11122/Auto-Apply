import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { requireUser } from "@/lib/auth/require-user";
import { ProfileManager } from "./profile-manager";

export default async function ProfilePage() {
  const user = await requireUser();
  return (
    <main className="min-h-screen px-5 py-8 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"><ArrowLeft size={16} /> Dashboard</Link>
        <div className="mt-8">
          <p className="text-sm font-medium text-indigo-300">Career setup</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">Profile & CV</h1>
          <p className="mt-2 text-sm text-slate-400">Keep your career details and resume ready for relevant job matching.</p>
        </div>
        <ProfileManager initialName={user.name ?? ""} />
      </div>
    </main>
  );
}
