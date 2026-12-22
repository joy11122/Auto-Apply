import { describe, expect, it } from "vitest";
import { profileInputSchema, resumeUploadSchema } from "./profile";

describe("profileInputSchema", () => {
  it("accepts valid profile fields and defaults optional fields", () => {
    const result = profileInputSchema.parse({ fullName: "Test User" });
    expect(result.location).toBe("Bangladesh");
    expect(result.skills).toEqual([]);
  });

  it("rejects oversized skill lists and unexpected ownership fields", () => {
    expect(profileInputSchema.safeParse({ userId: "attacker" }).success).toBe(false);
    expect(profileInputSchema.safeParse({ skills: Array.from({ length: 31 }, () => "skill") }).success).toBe(false);
  });
});

describe("resumeUploadSchema", () => {
  it("accepts supported CV files within the 5 MB limit", () => {
    expect(resumeUploadSchema.safeParse({ fileName: "resume.pdf", contentType: "application/pdf", size: 1024 }).success).toBe(true);
  });

  it("rejects unsupported files, oversized files and path traversal names", () => {
    expect(resumeUploadSchema.safeParse({ fileName: "malware.exe", contentType: "application/pdf", size: 100 }).success).toBe(false);
    expect(resumeUploadSchema.safeParse({ fileName: "resume.pdf", contentType: "application/pdf", size: 6 * 1024 * 1024 }).success).toBe(false);
    expect(resumeUploadSchema.safeParse({ fileName: "../resume.pdf", contentType: "application/pdf", size: 100 }).success).toBe(false);
  });
});
