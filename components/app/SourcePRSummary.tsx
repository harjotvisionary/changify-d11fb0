import { Github, Link2 } from "lucide-react";
import type { ChangelogDraft } from "@/lib/client/changify-types";

export function SourcePRSummary({ draft }: { draft: ChangelogDraft }) {
  return (
    <section className="rounded-3xl border border-border/60 bg-card/90 p-6">
      <div className="flex items-center gap-2 text-sm uppercase tracking-[0.28em] text-primary"><Github className="size-4" /> Source summary</div>
      <div className="mt-5 grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-2xl border border-border/50 bg-background/70 p-4">
          <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">Repository</p>
          <a href={draft.repo_url ?? "https://github.com/changify-labs/portal"} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-2 text-sm text-foreground underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            <Link2 className="size-4 text-primary" /> {draft.repo_url ?? "https://github.com/changify-labs/portal"}
          </a>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">Audience: {draft.audience}</p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">Tone: {draft.tone ?? "Not set"}</p>
        </div>
        <div className="rounded-2xl border border-border/50 bg-secondary/30 p-4">
          <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">Merged PRs</p>
          <ul className="mt-3 space-y-2 text-sm text-foreground">
            {draft.source_pr_urls.map((url) => <li key={url} className="rounded-lg border border-border/50 bg-background/70 px-3 py-2">{url}</li>)}
          </ul>
        </div>
      </div>
      {draft.summary ? <p className="mt-5 rounded-2xl border border-primary/20 bg-primary/10 px-4 py-3 text-sm text-primary-foreground">{draft.summary}</p> : null}
    </section>
  );
}
