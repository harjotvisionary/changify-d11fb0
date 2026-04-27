import Link from "next/link";
import { ArrowLeft, Clock3, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ChangelogDraft } from "@/lib/client/changify-types";

export function DraftHeader({ draft }: { draft: ChangelogDraft }) {
  return (
    <div className="flex flex-col gap-4 border-b border-border/40 pb-6 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <Button asChild variant="ghost" size="sm" className="mb-4 px-0 text-muted-foreground hover:text-foreground">
          <Link href="/app" className="inline-flex items-center gap-2"><ArrowLeft className="size-4" /> Back to dashboard</Link>
        </Button>
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs text-primary-foreground">{draft.status}</span>
          <span className="text-sm text-muted-foreground">{draft.audience}</span>
        </div>
        <h1 className="mt-4 font-display text-4xl font-bold text-foreground">{draft.title}</h1>
      </div>
      <div className="grid gap-3 text-sm text-muted-foreground sm:grid-cols-2">
        <div className="flex items-center gap-2 rounded-xl border border-border/60 bg-card/80 px-4 py-3"><FileText className="size-4 text-primary" /> {draft.source_pr_urls.length} source PRs</div>
        <div className="flex items-center gap-2 rounded-xl border border-border/60 bg-card/80 px-4 py-3"><Clock3 className="size-4 text-primary" /> Updated {new Date(draft.updated_at).toLocaleDateString()}</div>
      </div>
    </div>
  );
}
