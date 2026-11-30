import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/data";
import { createAdminClient } from "@/lib/supabase/admin";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = { title: "Moderation" };

interface ReportRow {
  id: string;
  category: string;
  subject_id: string;
  reporter_id: string;
  created_at: string;
}

export default async function ModerationPage() {
  const viewer = await getCurrentUser();
  if (!viewer) redirect("/login");
  if (!viewer.isAdmin) redirect("/discover");

  let reports: ReportRow[] = [];
  let missingKey = false;
  const admin = createAdminClient();
  if (!admin) {
    missingKey = true;
  } else {
    const { data } = await admin
      .from("reports")
      .select("id, category, subject_id, reporter_id, created_at")
      .order("created_at", { ascending: false })
      .limit(100);
    reports = (data ?? []) as ReportRow[];
  }

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-10">
      <h1 className="font-display text-3xl font-bold tracking-tight">Moderation queue</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Reports are private. Never expose reporter identity to a subject.
      </p>

      {missingKey ? (
        <Card className="mt-6">
          <CardContent className="p-6 text-sm text-muted-foreground">
            Set SUPABASE_SECRET_KEY (or SUPABASE_SERVICE_ROLE_KEY) to load reports.
          </CardContent>
        </Card>
      ) : reports.length === 0 ? (
        <Card className="mt-6">
          <CardContent className="p-6 text-sm text-muted-foreground">Queue is clear.</CardContent>
        </Card>
      ) : (
        <ul className="mt-6 space-y-3">
          {reports.map((report) => (
            <li key={report.id}>
              <Card>
                <CardContent className="flex flex-wrap items-center justify-between gap-3 p-4">
                  <div>
                    <Badge variant="destructive">{report.category}</Badge>
                    <p className="mt-2 text-sm">
                      Subject <code>{report.subject_id.slice(0, 8)}</code> · Reporter{" "}
                      <code>{report.reporter_id.slice(0, 8)}</code>
                    </p>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {new Date(report.created_at).toLocaleString()}
                  </p>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}