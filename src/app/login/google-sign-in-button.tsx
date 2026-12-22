"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";

export function GoogleSignInButton() {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <button
      type="button"
      disabled={isLoading}
      onClick={async () => {
        setIsLoading(true);
        try {
          await signIn("google", { redirectTo: "/dashboard" });
        } finally {
          setIsLoading(false);
        }
      }}
      className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-indigo-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-indigo-300 disabled:cursor-not-allowed disabled:opacity-60"
    >
      <span aria-hidden="true" className="text-lg font-bold">G</span>
      {isLoading ? "Redirecting to Google…" : "Continue with Google"}
    </button>
  );
}