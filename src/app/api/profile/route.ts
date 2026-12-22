import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/db/mongodb";
import { userOwnershipFilter } from "@/lib/db/ownership";
import { UserProfile } from "@/models/UserProfile";
import { profileInputSchema } from "@/lib/validations/profile";

export const runtime = "nodejs";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    await connectToDatabase();
    const profile = await UserProfile.findOne(userOwnershipFilter(session.user.id)).lean();
    return NextResponse.json({ profile });
  } catch (error) {
    console.error("GET /api/profile failed", error);
    return NextResponse.json({ error: "Unable to load profile" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const body: unknown = await request.json();
    const parsed = profileInputSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid profile data", details: parsed.error.flatten() }, { status: 400 });
    await connectToDatabase();
    const profile = await UserProfile.findOneAndUpdate(
      userOwnershipFilter(session.user.id),
      { $set: parsed.data, $setOnInsert: { userId: session.user.id } },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true },
    ).lean();
    return NextResponse.json({ profile });
  } catch (error) {
    console.error("PUT /api/profile failed", error);
    return NextResponse.json({ error: "Unable to save profile" }, { status: 500 });
  }
}
