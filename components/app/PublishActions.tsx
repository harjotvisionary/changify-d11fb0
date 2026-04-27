"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { changifyApi } from "@/lib/client/changify-api";

export function PublishActions({ draftId, initialStatus }: { draftId: string; initialStatus: string }) {
  const router = useRouter();
  const [status, setStatus] = React.useState(initialStatus);
  const [saving, setSaving] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function update(nextStatus: string) {
    setSaving(true);
    setError(null);
    try {
      const response = await changifyApi.updateDraft(draftId, { title: null, summary: null, audience: null, tone: null, generated_markdown: null, status: nextStatus, additional_context: null });
      setStatus(response.draft.status);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update draft.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="rounded-3xl border border-border/60 bg-card/90 p-6">
      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={() => update("published")} disabled={saving || status === "published"}>{status === "published" ? "Published" : saving ? "Publishing..." : "Publish now"}</Button>
        <Button variant="outline" onClick={() => update("draft")} disabled={saving || status === "draft"}>Keep as draft</Button>
      </div>
      {error ? <p className="mt-4 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive-foreground">{error}</p> : null}
    </div>
  );
}
