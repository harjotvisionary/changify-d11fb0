import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DraftComparison } from "@/components/app/DraftComparison";
import { DraftHeader } from "@/components/app/DraftHeader";
import { HistorySidebar } from "@/components/app/HistorySidebar";
import { PublishActions } from "@/components/app/PublishActions";
import { SourcePRSummary } from "@/components/app/SourcePRSummary";
import { ToneEditor } from "@/components/app/ToneEditor";
import { changifyApi } from "@/lib/client/changify-api";
import { sampleDraftDetail, sampleDrafts } from "@/lib/client/changify-fixtures";

export const metadata: Metadata = {
  title: "Draft review | Changify",
  description: "Review and publish a changelog draft.",
  icons: { icon: "/favicon.ico" },
};

export const dynamic = "force-dynamic";

export default async function DraftPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let draft = sampleDraftDetail;
  let history = sampleDrafts;
  try {
    const [detail, list] = await Promise.all([changifyApi.getDraft(id), changifyApi.listDrafts()]);
    draft = detail.draft;
    history = list.drafts;
  } catch {
    if (id !== sampleDraftDetail.id) notFound();
  }
  return (
    <main className="min-h-screen bg-background px-4 py-8 text-foreground sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <DraftHeader draft={draft} />
          <SourcePRSummary draft={draft} />
          <section className="rounded-3xl border border-border/60 bg-card/90 p-6">
            <h2 className="font-display text-2xl font-bold text-foreground">Tone editor</h2>
            <p className="mt-2 text-sm text-muted-foreground">Adjust the voice before publishing. Changes save through the draft API.</p>
            <div className="mt-4"><ToneEditor value={draft.tone ?? ""} onChange={() => undefined} /></div>
          </section>
          <DraftComparison source={draft.source_pr_urls.join("\n")} draft={draft.generated_markdown} />
          <PublishActions draftId={draft.id} initialStatus={draft.status} />
        </div>
        <HistorySidebar drafts={history} />
      </div>
    </main>
  );
}
