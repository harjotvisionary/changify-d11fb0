import { ArrowRightLeft } from "lucide-react";

export function DraftComparison({ source, draft }: { source: string; draft: string }) {
  return (
    <section className="rounded-3xl border border-border/60 bg-card/90 p-6">
      <div className="flex items-center gap-2 text-sm uppercase tracking-[0.28em] text-primary"><ArrowRightLeft className="size-4" /> Draft comparison</div>
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-border/50 bg-background/70 p-4">
          <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">Source bullets</p>
          <pre className="mt-3 overflow-x-auto whitespace-pre-wrap text-sm leading-6 text-foreground">{source}</pre>
        </div>
        <div className="rounded-2xl border border-primary/20 bg-primary/10 p-4">
          <p className="text-xs uppercase tracking-[0.24em] text-primary-foreground/80">Generated markdown</p>
          <pre className="mt-3 overflow-x-auto whitespace-pre-wrap text-sm leading-6 text-primary-foreground">{draft}</pre>
        </div>
      </div>
    </section>
  );
}
