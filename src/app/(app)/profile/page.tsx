import type { Metadata } from "next";
import { getMe } from "@/lib/data";
import { ProfileEditor } from "@/components/profile-editor";

export const metadata: Metadata = { title: "Profile" };

export default async function ProfilePage() {
  const profile = await getMe();
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="font-display text-2xl font-bold">Your profile</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Depth beats a highlight reel. Add prompts and interests.
      </p>
      <div className="mt-6">
        <ProfileEditor profile={profile} />
      </div>
    </div>
  );
}