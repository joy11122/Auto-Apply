"use client";

import { useEffect, useState, type FormEvent } from "react";
import { FileText, LoaderCircle, UploadCloud } from "lucide-react";

type Profile = { fullName: string; phone: string; location: string; headline: string; skills: string[] };
type Resume = { _id?: string; id?: string; originalName: string; size: number; contentType: string; createdAt: string };

const emptyProfile: Profile = { fullName: "", phone: "", location: "Bangladesh", headline: "", skills: [] };
const allowedTypes = ["application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];

export function ProfileManager({ initialName }: { initialName: string }) {
  const [profile, setProfile] = useState<Profile>({ ...emptyProfile, fullName: initialName });
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [skillsText, setSkillsText] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch("/api/profile", { cache: "no-store" }).then(async r => { if (!r.ok) throw new Error("Profile load failed"); return r.json(); }),
      fetch("/api/resumes", { cache: "no-store" }).then(async r => { if (!r.ok) throw new Error("CV list load failed"); return r.json(); }),
    ]).then(([p, r]) => {
      if (!active) return;
      if (p.profile) setProfile({ ...emptyProfile, ...p.profile });
      if (p.profile?.skills) setSkillsText(p.profile.skills.join(", "));
      setResumes(r.resumes ?? []);
    }).catch(() => { if (active) setMessage("Could not load your saved profile. Please refresh."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true); setMessage("");
    try {
      const response = await fetch("/api/profile", {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...profile, skills: skillsText.split(",").map(s => s.trim()).filter(Boolean) }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Could not save profile");
      setProfile({ ...emptyProfile, ...data.profile });
      setSkillsText((data.profile.skills ?? []).join(", "));
      setMessage("Profile saved successfully.");
    } catch (error) { setMessage(error instanceof Error ? error.message : "Could not save profile"); }
    finally { setSaving(false); }
  }

  async function uploadResume(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const file = (form.elements.namedItem("resume") as HTMLInputElement).files?.[0];
    if (!file) return;
    if (!allowedTypes.includes(file.type) || file.size > 5 * 1024 * 1024) {
      setMessage("Choose a PDF or DOCX file up to 5 MB."); return;
    }
    setUploading(true); setMessage("");
    try {
      const init = await fetch("/api/resumes/upload-url", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fileName: file.name, contentType: file.type, size: file.size }),
      });
      const upload = await init.json();
      if (!init.ok) throw new Error(upload.error ?? "Secure storage is not configured");
      const stored = await fetch(upload.uploadUrl, { method: "PUT", headers: { "Content-Type": file.type }, body: file });
      if (!stored.ok) throw new Error("Private storage upload failed. Check storage CORS and credentials.");
      const confirm = await fetch("/api/resumes", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fileName: file.name, contentType: file.type, size: file.size, objectKey: upload.objectKey }),
      });
      const result = await confirm.json();
      if (!confirm.ok) throw new Error(result.error ?? "Could not save CV record");
      setResumes(current => [result.resume, ...current]);
      form.reset();
      setMessage("CV uploaded securely.");
    } catch (error) { setMessage(error instanceof Error ? error.message : "CV upload failed"); }
    finally { setUploading(false); }
  }

  return (
    <div className="mt-8 grid gap-6">
      <section className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 sm:p-7">
        <h2 className="text-lg font-semibold">Career details</h2>
        <p className="mt-1 text-sm text-slate-400">This information belongs to your signed-in account.</p>
        {loading ? <div className="mt-6 flex items-center gap-2 text-sm text-slate-400"><LoaderCircle className="animate-spin" size={16} /> Loading profile…</div> : (
          <form onSubmit={saveProfile} className="mt-6 grid gap-4 sm:grid-cols-2">
            {([
              ["fullName", "Full name", "Your name"],
              ["phone", "Phone", "+880…"],
              ["location", "Preferred location", "Dhaka / Khulna / Remote"],
              ["headline", "Professional headline", "e.g. Junior Frontend Developer"],
            ] as const).map(([key, label, placeholder]) => (
              <label key={key} className="grid gap-2 text-sm text-slate-300">{label}
                <input value={profile[key]} onChange={e => setProfile(current => ({ ...current, [key]: e.target.value }))} placeholder={placeholder} maxLength={key === "headline" ? 160 : 100} className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition focus:border-indigo-300/60" />
              </label>
            ))}
            <label className="grid gap-2 text-sm text-slate-300 sm:col-span-2">Skills (comma separated)
              <input value={skillsText} onChange={e => setSkillsText(e.target.value)} placeholder="JavaScript, React, Next.js" className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition focus:border-indigo-300/60" />
            </label>
            <div className="sm:col-span-2"><button disabled={saving} className="inline-flex items-center gap-2 rounded-xl bg-indigo-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-indigo-300 disabled:opacity-60">{saving && <LoaderCircle size={16} className="animate-spin" />} Save profile</button></div>
          </form>
        )}
      </section>
      <section className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 sm:p-7">
        <div className="flex items-center gap-3"><span className="flex size-10 items-center justify-center rounded-xl bg-indigo-300/10 text-indigo-200"><FileText size={19} /></span><div><h2 className="font-semibold">Your CVs</h2><p className="text-sm text-slate-400">Private PDF or DOCX storage · maximum 5 MB</p></div></div>
        <form onSubmit={uploadResume} className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <input name="resume" type="file" accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" required className="min-w-0 flex-1 text-sm text-slate-400 file:mr-3 file:rounded-lg file:border-0 file:bg-white/10 file:px-3 file:py-2 file:text-slate-200" />
          <button disabled={uploading} className="inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-300/30 bg-indigo-300/10 px-4 py-3 text-sm font-medium text-indigo-100 hover:bg-indigo-300/15 disabled:opacity-60">{uploading ? <LoaderCircle className="animate-spin" size={16} /> : <UploadCloud size={16} />} Upload CV</button>
        </form>
        {resumes.length > 0 ? <ul className="mt-5 divide-y divide-white/10">{resumes.map((resume, index) => <li key={resume.id ?? resume._id ?? index} className="flex items-center justify-between gap-3 py-3 text-sm"><span className="truncate text-slate-200">{resume.originalName}</span><span className="shrink-0 text-xs text-slate-500">{(resume.size / 1024).toFixed(0)} KB</span></li>)}</ul> : <p className="mt-5 text-sm text-slate-500">No CV uploaded yet.</p>}
      </section>
      {message && <p role="status" aria-live="polite" className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-slate-300">{message}</p>}
    </div>
  );
}
