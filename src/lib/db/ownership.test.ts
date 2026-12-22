import { describe, expect, it } from "vitest";
import {
  attachUserOwnership,
  userOwnershipFilter,
} from "./ownership";

describe("user data ownership", () => {
  it("creates a MongoDB filter for the authenticated user", () => {
    expect(userOwnershipFilter("google-user-123")).toEqual({
      userId: "google-user-123",
    });
  });

  it("trims whitespace from authenticated user IDs", () => {
    expect(userOwnershipFilter("  user-123  ")).toEqual({
      userId: "user-123",
    });
  });

  it("rejects missing user IDs", () => {
    expect(() => userOwnershipFilter("  ")).toThrow(
      "A valid authenticated user ID is required.",
    );
  });

  it("attaches the authenticated owner to new records", () => {
    expect(
      attachUserOwnership("owner-1", {
        title: "Frontend Developer",
        userId: "attacker-controlled-id",
      }),
    ).toEqual({
      title: "Frontend Developer",
      userId: "owner-1",
    });
  });
});
