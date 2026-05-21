import { auth, currentUser } from "@clerk/nextjs/server";

export async function requireUserId(): Promise<string> {
  const session = await auth();
  if (!session.userId) {
    throw new Error("Authentication required");
  }
  return session.userId;
}

export async function getSignedInUserEmail(): Promise<string | null> {
  const user = await currentUser();
  return user?.emailAddresses[0]?.emailAddress ?? null;
}
