import { NextResponse } from "next/server";
import { HeadObjectCommand } from "@aws-sdk/client-s3";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/db/mongodb";
import { userOwnershipFilter } from "@/lib/db/ownership";
import { getStorageClient, getStorageConfig } from "@/lib/storage/s3";
import { Resume } from "@/models/Resume";
import { resumeUploadSchema } from "@/lib/validations/profile";

export const runtime = "nodejs";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    await connectToDatabase();
    const resumes = await Resume.find(userOwnershipFilter(session.user.id)).sort({ createdAt: -1 }).select("-objectKey").lean();
    return NextResponse.json({ resumes });
  } catch (error) {
    console.error("GET /api/resumes failed", error);
    return NextResponse.json({ error: "Unable to load CVs" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const body: unknown = await request.json();
    const parsed = resumeUploadSchema.extend({ objectKey: resumeUploadSchema.shape.fileName.transform(() => "") }).safeParse(body);
    if (!parsed.success || typeof (body as { objectKey?: unknown })?.objectKey !== "string") {
      return NextResponse.json({ error: "Invalid upload confirmation" }, { status: 400 });
    }
    const objectKey = (body as { objectKey: string }).objectKey;
    const ownerPrefix = `private-cvs/${Buffer.from(session.user.id).toString("base64url")}/`;
    if (!objectKey.startsWith(ownerPrefix) || objectKey.includes("..")) {
      return NextResponse.json({ error: "Invalid CV ownership" }, { status: 403 });
    }
    await connectToDatabase();
    const config = getStorageConfig();
    const stored = await getStorageClient().send(new HeadObjectCommand({ Bucket: config.bucket, Key: objectKey }));
    if (stored.ContentLength !== parsed.data.size || stored.ContentType !== parsed.data.contentType) {
      return NextResponse.json({ error: "Uploaded file does not match the requested metadata" }, { status: 400 });
    }
    const resume = await Resume.create({
      userId: session.user.id,
      originalName: parsed.data.fileName,
      objectKey,
      contentType: parsed.data.contentType,
      size: parsed.data.size,
    });
    return NextResponse.json({ resume: { id: resume.id, originalName: resume.originalName, size: resume.size, contentType: resume.contentType, createdAt: resume.createdAt } }, { status: 201 });
  } catch (error) {
    console.error("POST /api/resumes failed", error);
    return NextResponse.json({ error: "Unable to confirm CV upload" }, { status: 500 });
  }
}
