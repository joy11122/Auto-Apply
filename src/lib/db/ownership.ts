/**
 * Shared ownership filters for every user-owned MongoDB collection.
 * Always apply this filter to reads, updates and deletes.
 */
export function userOwnershipFilter(userId: string) {
  const normalizedUserId = userId.trim();

  if (!normalizedUserId) {
    throw new Error("A valid authenticated user ID is required.");
  }

  return { userId: normalizedUserId } as const;
}

/**
 * Adds the authenticated owner to a new document.
 * Never accept userId from an untrusted request body.
 */
export function attachUserOwnership<T extends Record<string, unknown>>(
  userId: string,
  data: T,
) {
  const ownership = userOwnershipFilter(userId);

  return {
    ...data,
    userId: ownership.userId,
  };
}
