import Link from "next/link";
import { ArrowLeft, BriefcaseBusiness, FileText, Search, Settings2 } from "lucide-react";
import { requireUser } from "@/lib/auth/require-user";
import { SignOutButton } from "./sign-out-button";

const items = [
  { icon: FileText, label: "CV & profile", detail: "Add your resume and career information", status: "Open" },
  { icon: Search, label: "Job discovery", detail: "Find opportunities based on your keywords", status: "Coming next" },
  { icon: BriefcaseBusiness, label: "Applications", detail: "Track verified application activity", status: "Coming next" },
  { icon: Settings2, label: "Preferences", detail: "Set location, salary and role preferences", status: "Coming next" },
];

export default async function DashboardPage() {
  const user = await requireUser();

  return (
    <main className="min-h-screen px-5 py-8 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"><ArrowLeft size={16} /> Back to home</Link>
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium text-white">{user.name ?? "Job seeker"}</p>
              <p className="text-xs text-slate-500">{user.email}</p>
            </div>
            <SignOutButton />
          </div>
        </div>
        <div className="mt-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-indigo-300">Personal workspace</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Your dashboard</h1>
            <p className="mt-3 text-sm leading-6 text-slate-400">Your workspace is linked to your signed-in account. Private records will be scoped to this user ID.</p>
          </div>
          <span className="w-fit rounded-full border border-amber-300/20 bg-amber-300/[0.07] px-3 py-1.5 text-xs text-amber-200">Setup in progress</span>
        </div>
        <div className="mt-9 grid gap-4 sm:grid-cols-2">
          {items.map(({ icon: Icon, label, detail, status }) => (
            <section key={label} className="rounded-2xl border border-white/10 bg-white/[0.025] p-6">
              <div className="flex items-start justify-between gap-4">
                <span className="flex size-11 items-center justify-center rounded-xl bg-indigo-300/10 text-indigo-200"><Icon size={20} /></span>
                <span className="rounded-full bg-white/[0.06] px-2.5 py-1 text-[11px] text-slate-400">{status}</span>
              </div>
              <h2 className="mt-5 font-semibold">{label === "CV & profile" ? <Link href="/profile" className="transition hover:text-indigo-200">CV & profile →</Link> : label}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">{detail}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}