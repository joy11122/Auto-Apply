import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, FileSearch, ShieldCheck, Sparkles } from "lucide-react";

const features = [
  {
    icon: FileSearch,
    title: "Find relevant opportunities",
    description: "Discover roles using your CV, skills, and preferred job keywords.",
  },
  {
    icon: Sparkles,
    title: "Understand your fit",
    description: "Get clear, evidence-based match insights before you apply.",
  },
  {
    icon: ShieldCheck,
    title: "Stay in control",
    description: "Review activity and use application workflows only where permitted.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-6 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
          <span className="flex size-9 items-center justify-center rounded-xl bg-indigo-400/15 text-indigo-300">
            <BriefcaseBusiness size={19} />
          </span>
          <span className="text-lg">Auto-Apply<span className="text-indigo-300">.</span></span>
        </Link>
        <div className="flex items-center gap-3">
          <span className="hidden rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-400 sm:inline-flex">
            Built for job seekers in Bangladesh
          </span>
          <Link href="/login" className="rounded-xl border border-white/10 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/[0.06]">
            Sign in
          </Link>
        </div>
      </header>

      <section className="mx-auto grid min-h-[70vh] w-full max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-300/20 bg-indigo-300/[0.07] px-3.5 py-2 text-sm text-indigo-200">
            <Sparkles size={15} />
            A smarter way to manage your job search
          </div>
          <h1 className="max-w-3xl text-5xl leading-[1.08] font-semibold tracking-tight sm:text-6xl lg:text-7xl">
            Your next career move, <span className="text-indigo-300">made clearer.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
            Bring your CV and career goals. Find relevant opportunities, understand your match, and keep every application organized in one place.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/dashboard"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-indigo-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-indigo-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-300"
            >
              Explore dashboard <ArrowRight size={17} />
            </Link>
            <a
              href="#how-it-works"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/10 px-5 py-3 font-medium text-slate-200 transition hover:bg-white/[0.05]"
            >
              How it works
            </a>
          </div>
          <p className="mt-5 text-xs leading-6 text-slate-500">
            No job application is submitted without an authorized, supported workflow and verifiable confirmation.
          </p>
        </div>

        <div className="relative">
          <div className="absolute -inset-8 rounded-full bg-indigo-500/10 blur-3xl" />
          <div className="relative rounded-3xl border border-white/10 bg-slate-900/75 p-5 shadow-2xl shadow-indigo-950/30 sm:p-7">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div>
                <p className="text-sm font-medium text-white">Your job search</p>
                <p className="mt-1 text-xs text-slate-500">A simple view of your progress</p>
              </div>
              <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">Preview</span>
            </div>
            <div className="grid grid-cols-2 gap-3 py-6">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs text-slate-400">Matched roles</p>
                <p className="mt-3 text-3xl font-semibold">—</p>
                <p className="mt-1 text-xs text-slate-500">After your CV is added</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs text-slate-400">Applications</p>
                <p className="mt-3 text-3xl font-semibold">—</p>
                <p className="mt-1 text-xs text-slate-500">Verified activity only</p>
              </div>
            </div>
            <div className="rounded-2xl border border-dashed border-indigo-300/20 bg-indigo-300/[0.04] p-5">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-indigo-300/10 text-indigo-200"><FileSearch size={19} /></span>
                <div>
                  <p className="text-sm font-medium">Your career profile</p>
                  <p className="mt-1 text-xs text-slate-400">CV, skills, role and location preferences</p>
                </div>
              </div>
              <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-1/4 rounded-full bg-indigo-300/70" />
              </div>
              <p className="mt-2 text-right text-xs text-slate-500">Setup preview</p>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="mx-auto w-full max-w-7xl px-5 pb-24 sm:px-8">
        <div className="max-w-xl">
          <p className="text-sm font-medium text-indigo-300">Designed around your goals</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">A more organized job search.</h2>
          <p className="mt-4 leading-7 text-slate-400">Useful discovery and clear application tracking, without promising access to platforms that do not authorize automation.</p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <article key={title} className="rounded-2xl border border-white/10 bg-white/[0.025] p-6">
              <span className="flex size-11 items-center justify-center rounded-xl bg-indigo-300/10 text-indigo-200"><Icon size={20} /></span>
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-400">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/[0.08] px-5 py-7 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Auto-Apply. Built to support your next step.
      </footer>
    </main>
  );
}