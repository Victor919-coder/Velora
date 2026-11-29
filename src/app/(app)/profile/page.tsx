import type { Metadata } from "next";

export const metadata: Metadata = { title: "Profile" };

export default function ProfilePage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold">Your profile</h1>
      <p className="mt-2 max-w-lg text-muted-foreground">
        A thoughtful profile is the best introduction. Add photos, a short bio, and the
        interests that make you, you.
      </p>
    </div>
  );
}