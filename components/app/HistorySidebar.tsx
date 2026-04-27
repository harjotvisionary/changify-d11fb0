import { History, Clock3 } from "lucide-react";
import type { ChangelogDraftListItem } from "@/lib/client/changify-types";

export function HistorySidebar({ drafts }: { drafts: ChangelogDraftListItem[] }) {
  return (
    <aside className="rounded-3xl border border-border/60 bg-card/90 p-6">
      <div className="flex items-center gap-2 text-sm uppercase tracking-[0.28em] text-primary"><History className="size-4" /> History</div>
      <div className="mt-5 space-y-4">
        {drafts.map((draft) => (
          <div key={draft.id} className="rounded-2xl border border-border/50 bg-background/70 p-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-medium text-foreground">{draft.title}</h3>
              <span className="rounded-full border border-primary/20 bg-primary/10 px-2 py-1 text-[11px] uppercase tracking-[0.24em] text-primary-foreground">{draft.status}</span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{draft.summary}</p>
            <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground"><Clock3 className="size-3.5" /> {new Date(draft.created_at).toLocaleDateString()}</div>
          </div>
        ))}
      </div>
    </aside>
  );
}
