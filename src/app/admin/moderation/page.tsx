import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { IS_DEMO } from "@/lib/demo-mode";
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
  let reports: ReportRow[] = [];
  if (!IS_DEMO) {
    const supabase = await createClient();
    const { data } = await supabase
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

      {reports.length === 0 ? (
        <Card className="mt-6">
          <CardContent className="p-6 text-sm text-muted-foreground">
            {IS_DEMO ? "Demo mode: no reports to review." : "Queue is clear."}
          </CardContent>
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