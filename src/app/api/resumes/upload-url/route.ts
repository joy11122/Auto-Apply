import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/db/mongodb";
import { getStorageClient, getStorageConfig } from "@/lib/storage/s3";
import { resumeUploadSchema } from "@/lib/validations/profile";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const body: unknown = await request.json();
    const parsed = resumeUploadSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid CV file", details: parsed.error.flatten() }, { status: 400 });
    await connectToDatabase();
    const config = getStorageConfig();
    const extension = parsed.data.contentType === "application/pdf" ? "pdf" : "docx";
    const objectKey = `private-cvs/${Buffer.from(session.user.id).toString("base64url")}/${randomUUID()}.${extension}`;
    const command = new PutObjectCommand({
      Bucket: config.bucket,
      Key: objectKey,
      ContentType: parsed.data.contentType,
      ContentLength: parsed.data.size,
      Metadata: { owner: Buffer.from(session.user.id).toString("base64url") },
    });
    const uploadUrl = await getSignedUrl(getStorageClient(), command, { expiresIn: 300 });
    return NextResponse.json({ uploadUrl, objectKey, expiresIn: 300 });
  } catch (error) {
    console.error("POST /api/resumes/upload-url failed", error);
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to prepare secure upload" }, { status: 503 });
  }
}
