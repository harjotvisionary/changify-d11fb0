import Link from "next/link";
import { ArrowRight, GitPullRequest, Sparkles, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { sampleDraftDetail } from "@/lib/client/changify-fixtures";

export function HeroDashboardPreview() {
  return (
    <section className="relative overflow-hidden border-b border-border/40">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,hsla(var(--primary)/0.16),transparent_32%),radial-gradient(circle_at_80%_10%,hsla(var(--accent)/0.14),transparent_26%),linear-gradient(180deg,hsla(240,18%,8%,0.8),hsla(240,18%,8%,0.96))]" />
      <div className="absolute inset-0 opacity-[0.18] [background-image:radial-gradient(hsla(0,0%,100%,0.12)_1px,transparent_1px)] [background-size:18px_18px]" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm text-primary-foreground shadow-[0_0_40px_hsl(var(--primary)/0.08)]">
            <Sparkles className="size-4 text-primary" />
            AI release notes for GitHub PRs
          </div>
          <h1 className="font-display text-5xl font-bold leading-[0.95] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            Ship changelogs that sound editorial.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
            Paste merged PR URLs, shape the audience and tone, then publish a polished note in one pass. Changify turns rough bullets into release-ready copy before your team loses context.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="shadow-[0_0_40px_hsl(var(--primary)/0.18)]">
              <Link href="/app" className="inline-flex items-center gap-2">
                Open dashboard <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/sign-up">Start free trial</Link>
            </Button>
          </div>
          <div className="mt-8 flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-2"><GitPullRequest className="size-4 text-primary" /> real PR input</span>
            <span className="flex items-center gap-2"><Zap className="size-4 text-accent" /> publish in minutes</span>
          </div>
        </div>
        <div className="relative">
          <Card className="relative overflow-hidden border-border/60 bg-card/90 p-5 shadow-[0_24px_80px_-24px_hsl(var(--primary)/0.24)] backdrop-blur-xl">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-accent to-primary" />
            <div className="grid gap-4 lg:grid-cols-[1fr_1.15fr]">
              <div className="rounded-2xl border border-border/60 bg-background/70 p-4">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.24em] text-muted-foreground">
                  <span>Source PRs</span>
                  <span>{sampleDraftDetail.source_pr_urls.length} merged</span>
                </div>
                <ul className="mt-4 space-y-3 text-sm text-foreground">
                  {sampleDraftDetail.source_pr_urls.map((pr, index) => (
                    <li key={pr} className="rounded-xl border border-border/50 bg-secondary/40 px-3 py-2">
                      <span className="mr-2 text-primary">#{188 + index}</span>
                      {pr.split("/pull/")[1]}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-border/60 bg-[linear-gradient(180deg,hsla(240,16%,12%,0.98),hsla(240,18%,8%,0.92))] p-4">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-muted-foreground">
                  <span className="size-2 rounded-full bg-primary" /> Draft preview
                </div>
                <div className="mt-4 rounded-2xl border border-primary/20 bg-background/80 p-4 shadow-[inset_0_1px_0_hsl(var(--primary)/0.12)]">
                  <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">Published note</p>
                  <h2 className="mt-2 font-display text-2xl font-bold text-foreground">{sampleDraftDetail.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{sampleDraftDetail.summary}</p>
                  <div className="mt-4 space-y-2 text-sm text-foreground">
                    <p className="rounded-lg border border-border/50 bg-secondary/30 px-3 py-2">Sharper dashboard loading</p>
                    <p className="rounded-lg border border-border/50 bg-secondary/30 px-3 py-2">New workflow shortcuts</p>
                    <p className="rounded-lg border border-primary/20 bg-primary/10 px-3 py-2 text-primary-foreground">Cleaner release history views</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
