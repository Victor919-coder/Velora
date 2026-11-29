import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <div className="container py-20">
      <h1 className="text-4xl font-bold">Terms of Service</h1>
      <div className="mt-8 max-w-2xl space-y-6 text-sm text-muted-foreground">
        <p>
          By using Velora you confirm you are at least 18 years old and that the information you
          provide is accurate. You agree to treat other members with respect.
        </p>
        <p>
          You retain ownership of the content you post, and you grant Velora a limited licence to
          display it within the service for the purpose of matching and messaging.
        </p>
        <p>
          We may update these terms as the product evolves. Material changes will be communicated
          in-app before they take effect.
        </p>
      </div>
    </div>
  );
}