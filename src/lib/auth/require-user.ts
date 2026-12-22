import { auth, isAuthConfigured } from "@/auth";
import { redirect } from "next/navigation";

export async function requireUser() {
  if (!isAuthConfigured) {
    redirect("/login");
  }

  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  return {
    id: session.user.id,
    email: session.user.email ?? null,
    name: session.user.name ?? null,
    image: session.user.image ?? null,
  };
}